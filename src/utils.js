// 여러 곳에서 쓰는 작은 도우미 함수 모음

// 항목 구분용 고유 id 만들기
export function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// 숫자를 "21,000원" 형태로 바꾸기
export function formatWon(value) {
  return `${Number(value).toLocaleString('ko-KR')}원`;
}

// 오늘 날짜를 "YYYY-MM-DD" 형태로 얻기 (로컬 시간 기준)
export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// 시작일로부터 offset 일 뒤의 날짜를 "1. 1.(목)" 형태로 얻기
export function getDateLabel(startDate, offset) {
  const [y, m, d] = startDate.split('-').map(Number);
  const date = new Date(y, m - 1, d + offset);
  return date.toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric', weekday: 'short' });
}

// 일정 항목들의 경비 합계
export function sumCost(items) {
  return items.reduce((sum, item) => sum + Number(item.cost || 0), 0);
}
