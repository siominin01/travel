// 화면 테마(다크/밝은/자동)를 관리하고 LocalStorage 에 기억하는 곳
import { useEffect, useState } from 'react';

const KEY = 'travel-planner-theme';
const MODES = ['dark', 'light', 'auto'];
const DARK_QUERY = '(prefers-color-scheme: dark)';

export function useTheme() {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return MODES.includes(saved) ? saved : 'auto';
  });

  useEffect(() => {
    localStorage.setItem(KEY, mode);

    // <html data-theme="dark|light"> 로 바꾸면 styles.css 의 색 변수가 바뀝니다.
    const apply = () => {
      const systemIsDark = window.matchMedia(DARK_QUERY).matches;
      const resolved = mode === 'auto' ? (systemIsDark ? 'dark' : 'light') : mode;
      document.documentElement.dataset.theme = resolved;
    };
    apply();

    // 자동 모드일 때만 기기 설정이 바뀌는 것을 따라갑니다.
    if (mode !== 'auto') return;
    const media = window.matchMedia(DARK_QUERY);
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [mode]);

  return [mode, setMode];
}
