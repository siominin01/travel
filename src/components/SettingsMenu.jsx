const OPTIONS = [
  { value: 'dark', label: '다크 모드', icon: '🌙' },
  { value: 'light', label: '밝은 모드', icon: '☀️' },
  { value: 'auto', label: '자동 모드', icon: '🌗' },
];

export default function SettingsMenu({ mode, onChange }) {
  return (
    <div className="settings-menu" role="menu" aria-label="설정">
      <p className="settings-title">설정</p>
      <p className="settings-sub">화면 테마</p>
      {OPTIONS.map((option) => {
        const selected = mode === option.value;
        return (
          <button
            key={option.value}
            role="menuitemradio"
            aria-checked={selected}
            className={`settings-item ${selected ? 'active' : ''}`}
            onClick={() => onChange(option.value)}
          >
            <span>{option.icon} {option.label}</span>
            {selected && <span aria-hidden="true">✓</span>}
          </button>
        );
      })}
    </div>
  );
}
