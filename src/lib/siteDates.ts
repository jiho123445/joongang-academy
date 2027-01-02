// 해마다 손으로 고치지 않도록, 연도와 학원 역사 햇수를 한국 시간 기준으로 계산합니다.
const todayKst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date()); // YYYY-MM-DD

export const CURRENT_YEAR = Number(todayKst.slice(0, 4));

// 개업일 1999-04-05 기준 만 햇수 (4월 5일이 지나면 1년 늘어남)
export const ACADEMY_YEARS = CURRENT_YEAR - 1999 - (todayKst.slice(5) < '04-05' ? 1 : 0);

export const TODAY_KST = todayKst;
