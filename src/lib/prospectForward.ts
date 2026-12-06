/**
 * 홈페이지 상담신청 → 학원관리시스템 '상담 문의' 전달 (2026-10 변경)
 *
 * 홈페이지 상담신청은 지금처럼 이 홈페이지의 Firestore(applications)에 접수번호와 함께 저장하고,
 * 같은 내용을 학원관리시스템(academy-admin)의 '상담 문의'에도 보냅니다.
 * - 받는 곳: 학원관리시스템 Firestore의 inquiryInbox (로그인 없이 '생성'만 허용하는 공개 받은 편지함)
 *   관리자 화면이 열려 있을 때 자동으로 상담 문의에 합쳐지고, 같은 연락처면 기존 기록에 이어 붙습니다.
 * - 예비: 받은 편지함 전송이 실패하면(예: Firestore 규칙을 아직 게시하지 않음) 예전처럼
 *   국비 시스템(class-apply)의 예비 수강생 상담으로 보냅니다. 학원관리시스템으로 이전이 끝나면 이 예비 경로는 지웁니다.
 * - 전달 실패는 방문자 화면에 오류로 보이지 않습니다(홈페이지 저장이 성공했다면 접수는 정상).
 *   단, 홈페이지 저장이 실패했을 때는 이 전달이 성공하면 접수된 것으로 안내합니다.
 * - 학원관리시스템 API 키는 Vercel 환경변수 VITE_ACADEMY_ADMIN_API_KEY 에 넣습니다(코드에 적지 않음).
 * - 주소를 바꾸려면 Vercel 환경변수 VITE_INQUIRY_INBOX_URL / VITE_PROSPECT_INQUIRY_URL 을 넣습니다.
 */
import type { ConsultationForm } from '../types';
import { initializeApp, getApps } from 'firebase/app';
import { initializeAppCheck, getToken, ReCaptchaEnterpriseProvider, type AppCheck } from 'firebase/app-check';

/**
 * 학원관리시스템 App Check 표 (2026-12-06)
 * 학원관리시스템 Firestore에 「App Check 강제」를 켜면 표가 없는 요청은 막힙니다. 그래서 받은 편지함에 보낼 때
 * 학원관리시스템 프로젝트의 App Check 표(reCAPTCHA Enterprise, 학원앱과 같은 공개 키 — jahrd.co.kr 도메인 등록됨)를
 * 받아 X-Firebase-AppCheck 머리글로 함께 보냅니다. 표를 못 받으면(4초 안에) 표 없이 보내고, 강제 전에는 그대로 접수됩니다.
 */
const ACADEMY_ADMIN_APPCHECK_KEY = '6Lcy3xMuAAAAALi975cBeYqCY0rWWL4JUQcBfgi_';
let adminAppCheck: AppCheck | null = null;
function academyAdminAppCheck(): AppCheck | null {
  if (adminAppCheck) return adminAppCheck;
  if (!ACADEMY_ADMIN_API_KEY || typeof window === 'undefined') return null;
  try {
    const name = 'academy-admin-inbox';
    const app = getApps().find((a) => a.name === name) || initializeApp({
      apiKey: ACADEMY_ADMIN_API_KEY,
      authDomain: 'academy-admin-3676f.firebaseapp.com',
      projectId: 'academy-admin-3676f',
      appId: '1:946084282750:web:264b1ed8a7e7c8fede332f',
    }, name);
    adminAppCheck = initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(ACADEMY_ADMIN_APPCHECK_KEY), isTokenAutoRefreshEnabled: false });
  } catch (err) {
    console.warn('[상담 전달] App Check 준비 실패 (표 없이 보냅니다):', err);
    adminAppCheck = null;
  }
  return adminAppCheck;
}
/** 학원관리시스템 App Check 표. 못 받으면 빈 문자열 (예외를 던지지 않음). */
export async function academyAdminAppCheckToken(ms = 4000): Promise<string> {
  const ac = academyAdminAppCheck();
  if (!ac) return '';
  try {
    const res = await Promise.race([
      getToken(ac, false),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), ms)),
    ]);
    return (res && (res as { token?: string }).token) || '';
  } catch (err) {
    console.warn('[상담 전달] App Check 표를 받지 못했습니다 (표 없이 보냅니다):', err);
    return '';
  }
}
/** 상담 화면이 열릴 때 미리 준비해 두면 제출할 때 기다리지 않습니다. */
export function warmUpInboxAppCheck(): void { void academyAdminAppCheckToken(); }

/**
 * 학원관리시스템(academy-admin-3676f) 웹 API 키 — 코드에 직접 적지 않고 Vercel 환경변수
 * VITE_ACADEMY_ADMIN_API_KEY 에서 읽습니다. (GitHub 비밀 검사 경고 대응, 2026-10)
 * 키가 없으면 받은 편지함 전송을 건너뛰고 바로 예비 경로(국비 시스템)로 보냅니다.
 */
const ACADEMY_ADMIN_API_KEY: string = (import.meta as any).env?.VITE_ACADEMY_ADMIN_API_KEY || '';
export const INQUIRY_INBOX_URL: string =
  (import.meta as any).env?.VITE_INQUIRY_INBOX_URL ||
  (ACADEMY_ADMIN_API_KEY
    ? `https://firestore.googleapis.com/v1/projects/academy-admin-3676f/databases/(default)/documents/inquiryInbox?key=${ACADEMY_ADMIN_API_KEY}`
    : '');

export const PROSPECT_INQUIRY_URL: string =
  (import.meta as any).env?.VITE_PROSPECT_INQUIRY_URL || 'https://class-apply.vercel.app/api/prospect-inquiry';

export interface ProspectInquiryPayload {
  name: string;
  phone: string;
  course: string;
  message: string;
  preferredTime: string;
  hasNaeilCard: string;
  userCategory: string;
  receiptNumber: string;
  consent: true;
  /** 스팸 방지용 숨김 칸 — 항상 빈 값 (자동 등록 프로그램은 홈페이지에서 먼저 걸러집니다) */
  website: '';
}

export function buildProspectInquiryPayload(form: ConsultationForm, receiptNumber?: string): ProspectInquiryPayload {
  return {
    name: form.name.trim(),
    phone: form.phone.trim(),
    course: (form.courseInterest || '상담 후 결정').trim(),
    message: (form.message || '').trim(),
    preferredTime: form.preferredTime || '',
    hasNaeilCard: form.hasNaeilCard || '',
    userCategory: form.userCategory || '',
    receiptNumber: receiptNumber || '',
    consent: true,
    website: '',
  };
}

/** 01012345678 → 010-1234-5678 (학원관리시스템 규칙의 전화번호 형식에 맞춤) */
export function formatPhoneForInbox(v: string): string {
  const d = String(v || '').replace(/\D/g, '');
  if (d.length === 11) return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  if (d.length === 10) return d.startsWith('02') ? `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}` : `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  if (d.length === 9 && d.startsWith('02')) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
  return String(v || '').trim();
}

const clip = (v: string, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);

/** 학원관리시스템 inquiryInbox 문서 (Firestore REST 형식). 키·길이는 academy-admin firestore.rules 의 isValidInquiry와 같아야 합니다. */
export function buildInboxDocument(form: ConsultationForm, receiptNumber?: string, now = new Date()) {
  const p = buildProspectInquiryPayload(form, receiptNumber);
  const values: Record<string, string> = {
    name: clip(p.name, 50),
    phone: formatPhoneForInbox(p.phone),
    course: clip(p.course, 80),
    message: clip(p.message, 1000),
    preferredTime: clip(p.preferredTime, 60),
    userCategory: clip(p.userCategory, 60),
    hasNaeilCard: clip(p.hasNaeilCard, 40),
    receiptNumber: clip(p.receiptNumber, 40),
    submittedAt: now.toISOString(),
    source: '홈페이지',
  };
  const fields: Record<string, { stringValue: string }> = {};
  Object.keys(values).forEach((k) => { fields[k] = { stringValue: values[k] }; });
  return { fields };
}

async function postJson(url: string, body: unknown, ms = 6000, extraHeaders: Record<string, string> = {}): Promise<boolean> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...extraHeaders },
      body: JSON.stringify(body),
      // 방문자가 바로 다른 페이지로 이동해도 전송이 끝까지 가도록 합니다.
      keepalive: true,
      credentials: 'omit',
      signal: controller?.signal,
    });
    if (!res.ok) console.warn('[상담 전달] 거절됨:', url.split('?')[0], res.status);
    return res.ok;
  } catch (err) {
    console.warn('[상담 전달] 실패:', url.split('?')[0], err);
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** 성공하면 true. 학원관리시스템 → (실패 시) 국비 시스템 순서로 보냅니다. 예외를 던지지 않습니다. */
export async function forwardInquiryToConsultApp(form: ConsultationForm, receiptNumber?: string): Promise<boolean> {
  if (INQUIRY_INBOX_URL) {
    const token = await academyAdminAppCheckToken();
    if (await postJson(INQUIRY_INBOX_URL, buildInboxDocument(form, receiptNumber), 6000, token ? { 'X-Firebase-AppCheck': token } : {})) return true;
  }
  return postJson(PROSPECT_INQUIRY_URL, buildProspectInquiryPayload(form, receiptNumber));
}
