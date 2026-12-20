'use client';

import { useEffect, useRef, useState } from 'react';

// 네이버 지도 (NAVER Cloud Platform Maps · Web Dynamic Map)
// 네이버 클라우드 콘솔에 등록된 Web 서비스 URL에서만 지도가 보입니다.
const NAVER_MAP_KEY = '0l6uumjcbq';
// 센터 위치 — 플러스 코드 MV2F+FJ (고양시 덕양구 원흥동 SIB 타워)
const CENTER = { lat: 37.6511875, lng: 126.8740625 };

const MARKER_HTML = `
  <div style="width:170px;display:flex;flex-direction:column;align-items:center">
    <div style="background:#BC4F3B;color:#fff;font-family:'Gowun Dodum',sans-serif;font-size:14px;font-weight:700;
      padding:8px 14px;border-radius:999px;box-shadow:0 6px 18px rgba(47,74,68,.25);white-space:nowrap">
      알로하 아동발달센터
    </div>
    <div style="width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;
      border-top:10px solid #BC4F3B;margin-top:-1px"></div>
  </div>`;

export default function NaverMap({ placeUrl }) {
  const boxRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    window.navermap_authFailure = () => setFailed(true);

    const draw = () => {
      if (cancelled || !boxRef.current || !window.naver?.maps) return;
      const { maps } = window.naver;
      const position = new maps.LatLng(CENTER.lat, CENTER.lng);
      const map = new maps.Map(boxRef.current, {
        center: position,
        zoom: 17,
        scrollWheel: false,
        zoomControl: true,
        zoomControlOptions: { position: maps.Position.TOP_RIGHT, style: maps.ZoomControlStyle.SMALL },
      });
      new maps.Marker({
        position,
        map,
        icon: { content: MARKER_HTML, anchor: new maps.Point(85, 46) },
      });
    };

    if (window.naver?.maps) {
      draw();
    } else {
      let script = document.getElementById('naver-map-sdk');
      if (!script) {
        script = document.createElement('script');
        script.id = 'naver-map-sdk';
        script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${NAVER_MAP_KEY}`;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', draw);
      script.addEventListener('error', () => setFailed(true));
    }
    return () => { cancelled = true; };
  }, []);

  if (failed) {
    return (
      <a className="map-fallback" href={placeUrl} target="_blank" rel="noopener noreferrer">
        <strong>네이버 지도에서 위치 보기</strong>
        <span>3호선 원흥역 6번 출구 앞 SIB 타워 4층</span>
      </a>
    );
  }
  return <div ref={boxRef} className="naver-map" role="region" aria-label="알로하 아동발달센터 위치 지도 (네이버 지도)" />;
}
