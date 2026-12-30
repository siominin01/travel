import { useRef, useState } from 'react';
import PlaceCard from './PlaceCard';

// 지역을 고르면 그 지역의 관광지가 가로로 나열되고, 마우스로 드래그해서 넘길 수 있어요.
export default function RegionCarousel({ places, onAdd }) {
  const regions = [...new Set(places.map((p) => p.area))];
  const [region, setRegion] = useState(regions[0]);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);
  const dragStart = useRef({ x: 0, scroll: 0 });

  const shown = places.filter((p) => p.area === region);

  function selectRegion(name) {
    setRegion(name);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }

  // 마우스: 누른 채 움직이면 가로 스크롤. 터치는 브라우저의 기본 스와이프를 그대로 씁니다.
  function handlePointerDown(e) {
    if (e.pointerType !== 'mouse') return;
    dragStart.current = { x: e.clientX, scroll: trackRef.current.scrollLeft };
    setDragging(true);
  }

  function handlePointerMove(e) {
    if (!dragging) return;
    trackRef.current.scrollLeft = dragStart.current.scroll - (e.clientX - dragStart.current.x);
  }

  function stopDrag() {
    setDragging(false);
  }

  return (
    <section className="carousel-section">
      <h2 className="section-title">지역별 추천</h2>
      <div className="filters">
        {regions.map((name) => (
          <button
            key={name}
            className={`chip ${name === region ? 'active' : ''}`}
            onClick={() => selectRegion(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div
        ref={trackRef}
        className={`carousel-track ${dragging ? 'dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        onPointerCancel={stopDrag}
      >
        {shown.map((place) => (
          <div className="slide" key={place.id}>
            <PlaceCard place={place} onAdd={onAdd} />
          </div>
        ))}
      </div>
      <p className="carousel-hint">마우스로 드래그하거나 손가락으로 밀어서 넘겨 보세요.</p>
    </section>
  );
}
