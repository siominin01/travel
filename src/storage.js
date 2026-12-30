// LocalStorage 에 여행 일정을 저장하고 불러오는 곳
import { todayISO } from './utils';

const KEY = 'travel-planner-v1';

export function createDefaultPlan() {
  return { startDate: todayISO(), days: [[]] };
}

export function loadPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.days) && saved.days.length > 0) {
      return saved;
    }
  } catch (error) {
    // 저장된 값이 깨졌다면 아래에서 새 일정으로 시작해요.
  }
  return createDefaultPlan();
}

export function savePlan(plan) {
  localStorage.setItem(KEY, JSON.stringify(plan));
}
