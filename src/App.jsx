import { useEffect, useState } from 'react';
import { PLACES } from './data/places';
import { loadPlan, savePlan, createDefaultPlan } from './storage';
import { createId } from './utils';
import PlaceCard from './components/PlaceCard';
import DayPlan from './components/DayPlan';
import RegionCarousel from './components/RegionCarousel';
import SettingsMenu from './components/SettingsMenu';
import BottomNav from './components/BottomNav';
import { useTheme } from './theme';
import './styles.css';

const CATEGORIES = ['전체', ...new Set(PLACES.map((p) => p.category))];

export default function App() {
  const [plan, setPlan] = useState(loadPlan);
  const [activeDay, setActiveDay] = useState(0);
  const [category, setCategory] = useState('전체');
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState('home');
  const [query, setQuery] = useState('');
  const [themeMode, setThemeMode] = useTheme();

  // 일정이 바뀔 때마다 LocalStorage 에 저장
  useEffect(() => {
    savePlan(plan);
  }, [plan]);

  const shownPlaces = category === '전체' ? PLACES : PLACES.filter((p) => p.category === category);

  // 검색어가 이름, 지역, 분류 중 하나에 들어 있는 관광지만 보여줍니다.
  const keyword = query.trim();
  const searchResults = keyword
    ? PLACES.filter((p) => [p.name, p.area, p.category].some((text) => text.includes(keyword)))
    : [];

  // 선택한 날짜에 관광지 담기
  function addPlace(place) {
    setPlan((prev) => ({
      ...prev,
      days: prev.days.map((items, i) =>
        i === activeDay
          ? [...items, { id: createId(), placeId: place.id, name: place.name, cost: place.cost }]
          : items
      ),
    }));
  }

  function changeCost(dayIndex, itemId, cost) {
    setPlan((prev) => ({
      ...prev,
      days: prev.days.map((items, i) =>
        i === dayIndex ? items.map((item) => (item.id === itemId ? { ...item, cost } : item)) : items
      ),
    }));
  }

  function removeItem(dayIndex, itemId) {
    setPlan((prev) => ({
      ...prev,
      days: prev.days.map((items, i) => (i === dayIndex ? items.filter((item) => item.id !== itemId) : items)),
    }));
  }

  function addDay() {
    setPlan((prev) => ({ ...prev, days: [...prev.days, []] }));
    setActiveDay(plan.days.length); // 새로 추가된 날을 선택
  }

  function removeDay(dayIndex) {
    if (plan.days.length === 1) {
      alert('최소 1일은 있어야 해요.');
      return;
    }
    if (!window.confirm(`${dayIndex + 1}일차 일정을 삭제할까요?`)) return;
    setPlan((prev) => ({ ...prev, days: prev.days.filter((_, i) => i !== dayIndex) }));
    setActiveDay(0);
  }

  function changeStartDate(startDate) {
    if (!startDate) return;
    setPlan((prev) => ({ ...prev, startDate }));
  }

  function resetPlan() {
    if (!window.confirm('모든 일정과 경비를 지울까요?')) return;
    setPlan(createDefaultPlan());
    setActiveDay(0);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-top">
          <h1 className="brand">
            <img className="brand-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" aria-hidden="true" />
            여행 플래너
          </h1>
          <div className="menu-wrap">
            <button
              className="menu-btn"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              ☰
            </button>
            {menuOpen && <SettingsMenu mode={themeMode} onChange={setThemeMode} />}
          </div>
        </div>
        <p>관광지를 골라 날짜별 일정과 예상 경비를 짜보세요.</p>
      </header>

      <main className="layout">
        {tab === 'home' && (
          <section className="places">
            <RegionCarousel places={PLACES} onAdd={addPlace} />

            <h2 className="section-title">전체 관광지</h2>
            <div className="filters">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`chip ${c === category ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="hint">
              지금 <strong>{activeDay + 1}일차</strong>에 담겨요.
            </p>
            <div className="card-grid">
              {shownPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} onAdd={addPlace} />
              ))}
            </div>
          </section>
        )}

        {tab === 'search' && (
          <section className="places">
            <h2 className="section-title">관광지 검색</h2>
            <input
              className="search-input"
              type="search"
              placeholder="이름, 지역, 분류로 검색 (예: 제주, 자연)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {!keyword && <p className="empty">검색어를 입력하면 관광지가 나와요.</p>}
            {keyword && searchResults.length === 0 && (
              <p className="empty">“{keyword}”에 맞는 관광지가 없어요.</p>
            )}
            <div className="card-grid">
              {searchResults.map((place) => (
                <PlaceCard key={place.id} place={place} onAdd={addPlace} />
              ))}
            </div>
          </section>
        )}

        {tab === 'trip' && (
          <DayPlan
            plan={plan}
            activeDay={Math.min(activeDay, plan.days.length - 1)}
            onSelectDay={setActiveDay}
            onAddDay={addDay}
            onRemoveDay={removeDay}
            onChangeCost={changeCost}
            onRemoveItem={removeItem}
            onChangeStartDate={changeStartDate}
            onReset={resetPlan}
          />
        )}

        {tab === 'settings' && (
          <section className="settings-page">
            <h2 className="section-title">설정</h2>
            <SettingsMenu mode={themeMode} onChange={setThemeMode} />
          </section>
        )}
      </main>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
