import React, { useState } from 'react';
import { ExternalLink, Phone } from 'lucide-react';
import { ITQ_EXAMS, ItqExam } from '../data/itqSchedule';
import { ACADEMY_INFO } from '../data/coursesData';
import { TODAY_KST } from '../lib/siteDates';

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const toDate = (s: string) => new Date(`${s}T00:00:00Z`);
const md = (s: string) => `${Number(s.slice(5, 7))}월 ${Number(s.slice(8))}일(${DAYS[toDate(s).getUTCDay()]})`;
const daysUntil = (s: string) => Math.round((toDate(s).getTime() - toDate(TODAY_KST).getTime()) / 86400000);

type Status = { label: string; note: string; cls: string };
const statusOf = (e: ItqExam): Status => {
  if (TODAY_KST < e.applyStart) {
    return { label: '접수 예정', note: `${daysUntil(e.applyStart)}일 뒤 접수 시작`, cls: 'bg-blue-100 text-blue-800 border-blue-200' };
  }
  if (TODAY_KST <= e.applyEnd) {
    const d = daysUntil(e.applyEnd);
    return { label: '접수 중', note: d === 0 ? '오늘 마감' : `마감 ${d}일 전`, cls: 'bg-emerald-600 text-white border-emerald-600' };
  }
  const d = daysUntil(e.exam);
  return { label: '접수 마감', note: d === 0 ? '오늘 시험' : `시험 ${d}일 전`, cls: 'bg-slate-100 text-slate-700 border-slate-200' };
};

// 오늘 날짜 기준으로 지난 시험은 숨기고, 접수 상태를 자동으로 표시합니다.
export const ExamSchedule: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const upcoming = ITQ_EXAMS.filter((e) => e.exam >= TODAY_KST);
  if (upcoming.length === 0) return null;
  const visible = showAll ? upcoming : upcoming.slice(0, 4);

  return (
    <div className="mb-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-white/60 shadow-xl p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
        <div>
          <h3 className="text-xl font-black text-slate-900">ITQ 시험일정</h3>
          <p className="text-sm text-slate-600 mt-1">접수 상태는 오늘 날짜에 맞춰 자동으로 바뀝니다.</p>
        </div>
        <a
          href="https://license.kpc.or.kr/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
        >
          한국생산성본부에서 접수하기 <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <ul className="divide-y divide-slate-200 border-y border-slate-200">
        {visible.map((e) => {
          const s = statusOf(e);
          return (
            <li key={e.round} className="py-4 grid grid-cols-2 md:grid-cols-[150px_1.1fr_1.5fr_1fr_140px] gap-x-4 gap-y-2 items-center">
              <p className="text-sm font-bold text-slate-900">
                {e.round} <span className={e.kind === '특별' ? 'text-violet-700' : 'text-slate-600'}>{e.kind}시험</span>
              </p>
              <p className="order-first md:order-none col-span-2 md:col-span-1">
                <span className="block text-xs text-slate-500">시험일</span>
                <span className="text-lg font-black text-slate-900">{md(e.exam)}</span>
              </p>
              <p className="col-span-2 md:col-span-1">
                <span className="block text-xs text-slate-500">인터넷 접수</span>
                <span className="text-sm font-bold text-slate-800">{md(e.applyStart)} ~ {md(e.applyEnd)}</span>
              </p>
              <p>
                <span className="block text-xs text-slate-500">합격자 발표</span>
                <span className="text-sm text-slate-800">{md(e.result)}</span>
              </p>
              <p className="text-right row-start-2 col-start-2 md:row-start-auto md:col-start-auto">
                <span className={`inline-block px-3 py-1 rounded-full border text-xs font-extrabold ${s.cls}`}>{s.label}</span>
                <span className="block text-xs text-slate-600 mt-1">{s.note}</span>
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {upcoming.length > 4 ? (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="px-5 py-2.5 rounded-full bg-white border border-slate-300 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            {showAll ? '가까운 일정만 보기' : `올해 남은 일정 모두 보기 (${upcoming.length}회)`}
          </button>
        ) : <span />}
        <a href={`tel:${ACADEMY_INFO.phoneClean}`} className="inline-flex items-center gap-1.5 text-sm text-slate-700">
          <Phone className="w-4 h-4 text-blue-600" /> 접수가 어려우면 {ACADEMY_INFO.phone}
        </a>
      </div>
      <p className="mt-3 text-xs text-slate-500">시험 일정은 주관기관 사정에 따라 바뀔 수 있습니다. 접수 전에 누리집에서 확인해 주세요.</p>
    </div>
  );
};
