import type { PopupNoticeConfig } from '../components/NoticePopupModal';

/**
 * 수강문의 「지금 모집 중인 과정」 목록 만들기
 *
 * 관리자 화면에서 이미 관리하는 두 곳(첫 화면 모집 일정 · 개강 안내 팝업 일정)을 합쳐서 씁니다.
 * 그래서 관리자가 그 둘을 고치면 수강문의 목록도 저절로 바뀝니다. (따로 입력하지 않음)
 */
export interface RecruitingCourse {
  title: string;
  label: string;
}

interface PopularLike {
  title?: string;
  badge?: string;
  startDate?: string;
}

/** 괄호 안 설명·띄어쓰기·문장부호 차이를 무시하고 같은 과정인지 비교 */
const courseKey = (title: string): string =>
  title.replace(/\([^)]*\)/g, '').replace(/[^0-9A-Za-z가-힣]/g, '').toLowerCase();

const toLabel = (title: string, badge?: string, startDate?: string): string => {
  const date = (startDate || '').trim();
  const start = !date ? '' : date.includes('개강') || date.includes('문의') ? date : `${date} 개강`;
  const tag = (badge || '').trim();
  return `${tag ? `[${tag}] ` : ''}${title}${start && !tag.includes(start) ? ` · ${start}` : ''}`;
};

export const buildRecruitingCourses = (
  popular: PopularLike[],
  popup: PopupNoticeConfig | null
): RecruitingCourse[] => {
  const seen = new Set<string>();
  const result: RecruitingCourse[] = [];
  const add = (title?: string, badge?: string, startDate?: string) => {
    const name = (title || '').trim();
    const key = courseKey(name);
    if (!key || seen.has(key)) return;
    seen.add(key);
    result.push({ title: name, label: toLabel(name, badge, startDate) });
  };

  popular.forEach((c) => add(c.title, c.badge, c.startDate));
  // 개강일이 없는 줄은 과정이 아니라 안내 문구라서 뺍니다.
  if (popup?.enabled) {
    (popup.schedules || []).forEach((s) => {
      if ((s.startDate || '').trim()) add(s.courseName, s.label, s.startDate);
    });
  }
  return result;
};
