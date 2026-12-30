// 화면 아래에 고정되는 하단 메뉴 (4개 탭)
export const TABS = [
  { value: 'home', label: '홈', icon: '🏠' },
  { value: 'search', label: '검색', icon: '🔍' },
  { value: 'trip', label: '내 여행', icon: '🧳' },
  { value: 'settings', label: '설정', icon: '⚙️' },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="하단 메뉴">
      {TABS.map((tab) => {
        const selected = active === tab.value;
        return (
          <button
            key={tab.value}
            className={`nav-item ${selected ? 'active' : ''}`}
            aria-current={selected ? 'page' : undefined}
            onClick={() => onChange(tab.value)}
          >
            <span className="nav-icon" aria-hidden="true">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
