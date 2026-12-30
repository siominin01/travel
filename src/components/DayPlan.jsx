import { formatWon, getDateLabel, sumCost } from '../utils';

export default function DayPlan({
  plan,
  activeDay,
  onSelectDay,
  onAddDay,
  onRemoveDay,
  onChangeCost,
  onRemoveItem,
  onChangeStartDate,
  onReset,
}) {
  const items = plan.days[activeDay] ?? [];
  const dayTotal = sumCost(items);
  const tripTotal = plan.days.reduce((sum, day) => sum + sumCost(day), 0);

  return (
    <aside className="plan">
      <label className="field">
        여행 시작일
        <input
          type="date"
          value={plan.startDate}
          onChange={(e) => onChangeStartDate(e.target.value)}
        />
      </label>

      <div className="day-tabs">
        {plan.days.map((_, i) => (
          <button
            key={i}
            className={`day-tab ${i === activeDay ? 'active' : ''}`}
            onClick={() => onSelectDay(i)}
          >
            <span>{i + 1}일차</span>
            <small>{getDateLabel(plan.startDate, i)}</small>
          </button>
        ))}
        <button className="day-tab add" onClick={onAddDay}>+ 하루 추가</button>
      </div>

      <h2>{activeDay + 1}일차 일정</h2>

      {items.length === 0 ? (
        <p className="empty">아직 담긴 관광지가 없어요. 왼쪽에서 골라 보세요.</p>
      ) : (
        <ul className="items">
          {items.map((item) => (
            <li key={item.id} className="item">
              <span className="item-name">{item.name}</span>
              <input
                type="number"
                min="0"
                step="500"
                className="cost-input"
                value={item.cost}
                aria-label={`${item.name} 경비`}
                onChange={(e) => onChangeCost(activeDay, item.id, Math.max(0, Number(e.target.value) || 0))}
              />
              <button className="icon-btn" aria-label="삭제" onClick={() => onRemoveItem(activeDay, item.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="totals">
        <p>{activeDay + 1}일차 경비 <strong>{formatWon(dayTotal)}</strong></p>
        <p>전체 예상 경비 <strong>{formatWon(tripTotal)}</strong></p>
      </div>

      <div className="plan-actions">
        <button className="btn ghost" onClick={() => onRemoveDay(activeDay)}>이 날 삭제</button>
        <button className="btn ghost danger" onClick={onReset}>전체 초기화</button>
      </div>
      <p className="save-note">일정과 경비는 이 브라우저(LocalStorage)에 자동 저장됩니다.</p>
    </aside>
  );
}
