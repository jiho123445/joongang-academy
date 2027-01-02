import React from 'react';
import { SelfPayByType } from '../types';

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

// 카드 유형별 예상 자부담금 표 (강좌 카드·상세 창 공용)
export const SelfPayTable: React.FC<{ tuition: string; selfPay: SelfPayByType }> = ({ tuition, selfPay }) => {
  const rows: [string, string, number][] = [
    ['일반', '내일배움카드', selfPay.general],
    ['국취 1유형', '', selfPay.type1],
    ['국취 2유형', '특정계층', selfPay.type2Special],
    ['국취 2유형', '청년·중장년', selfPay.type2Youth],
  ];
  return (
    <div className="p-3.5 rounded-2xl bg-white/80 border border-white/80 shadow-sm">
      <div className="flex items-baseline justify-between pb-2 border-b border-slate-200">
        <span className="text-xs font-bold text-slate-700">예상 자부담금</span>
        <span className="text-xs text-slate-500">훈련비 {won(Number(tuition))}</span>
      </div>
      <dl className="mt-1.5">
        {rows.map(([label, sub, amount]) => (
          <div key={label + sub} className="flex items-center justify-between py-1">
            <dt className="text-xs text-slate-700">
              <span className="font-bold">{label}</span>
              {sub && <span className="ml-1 text-slate-500">{sub}</span>}
            </dt>
            <dd className={`text-sm font-extrabold tabular-nums ${amount === 0 ? 'text-emerald-700' : 'text-blue-700'}`}>
              {won(amount)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export const SELF_PAY_NOTE =
  '자부담금은 2026년 기준 예상 금액이며, 카드 유형과 고용센터 확인 결과에 따라 달라질 수 있습니다. 국취는 국민취업지원제도의 줄임말입니다.';
