import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Navigation,
} from 'lucide-react';
import { ATLAS_ERAS } from '../data/atlasData';
import { AtlasPoint, MistakeItem } from '../types/kpss';

interface InteractiveAtlasProps {
  exploredPoints: string[];
  onExplorePoint: (pointId: string) => void;
  onBookmarkToMistakes: (
    mistake: Omit<
      MistakeItem,
      'wrongCount' | 'correctStreak' | 'mastered' | 'lastSeenAt'
    >
  ) => void;
}

const CATEGORY_META: Record<
  AtlasPoint['category'],
  { label: string; color: string; badgeClass: string }
> = {
  taarruz: {
    label: 'Taarruz Cephesi',
    color: '#B91C1C',
    badgeClass: 'bg-red-100 text-red-800',
  },
  savunma: {
    label: 'Savunma Cephesi',
    color: '#047857',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  yardim: {
    label: 'Yardım Cephesi',
    color: '#4F46E5',
    badgeClass: 'bg-indigo-100 text-indigo-800',
  },
  kongre: {
    label: 'Kongre / Genelge',
    color: '#C89B3C',
    badgeClass: 'bg-amber-100 text-amber-900',
  },
  antlasma: {
    label: 'Kritik Antlaşma',
    color: '#0F172A',
    badgeClass: 'bg-slate-200 text-slate-900',
  },
  cephe: {
    label: 'Kurtuluş Cephesi',
    color: '#9A3412',
    badgeClass: 'bg-orange-100 text-orange-900',
  },
};

export const InteractiveAtlas: React.FC<InteractiveAtlasProps> = ({
  exploredPoints,
  onExplorePoint,
  onBookmarkToMistakes,
}) => {
  const [eraIndex, setEraIndex] = useState(2); // Start on Kongreler Rotası or Trablusgarp
  const currentEra = ATLAS_ERAS[eraIndex];

  const [selectedPoint, setSelectedPoint] = useState<AtlasPoint>(
    currentEra.points[0]
  );
  const [showPolygons, setShowPolygons] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [bookmarkedNotice, setBookmarkedNotice] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // When era changes, select first point of that era
  useEffect(() => {
    setSelectedPoint(currentEra.points[0]);
    setBookmarkedNotice(false);
  }, [currentEra]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: currentEra.center,
      zoom: currentEra.zoom,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 12,
      minZoom: 4,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render layers when era, toggles, or selectedPoint changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    map.flyTo(currentEra.center, currentEra.zoom, { duration: 0.7 });

    // 1. Border Shift Polygons
    if (showPolygons) {
      currentEra.polygons.forEach((poly) => {
        const polygonLayer = L.polygon(poly.coordinates, {
          color: poly.color,
          fillColor: poly.fillColor,
          fillOpacity: poly.fillOpacity,
          weight: 2,
          dashArray: '5, 5',
        });
        polygonLayer.bindTooltip(
          `<strong>${poly.label}</strong><br/>${poly.description}`,
          { sticky: true, className: 'atlas-tooltip' }
        );
        polygonLayer.addTo(layerGroup);
      });
    }

    // 2. Routes & Front Movements
    if (showRoutes) {
      currentEra.routes.forEach((route) => {
        const polyline = L.polyline(route.points, {
          color: route.color,
          weight: 3.5,
          opacity: 0.9,
          dashArray: route.dashed ? '8, 8' : undefined,
        });
        polyline.bindTooltip(route.label, {
          sticky: true,
          className: 'atlas-tooltip',
        });
        polyline.addTo(layerGroup);
      });
    }

    // 3. Clickable Points
    currentEra.points.forEach((pt) => {
      const meta = CATEGORY_META[pt.category];
      const isSelected = selectedPoint?.id === pt.id;
      const pinContent = pt.orderNumber ? String(pt.orderNumber) : '★';

      const icon = L.divIcon({
        className: 'custom-atlas-marker',
        html: `<div class="atlas-pin ${isSelected ? 'active' : ''}" style="background-color:${meta.color};">${pinContent}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker(pt.coords, { icon });
      marker.bindTooltip(`${pt.title} (${pt.date})`, {
        direction: 'top',
        offset: [0, -16],
        className: 'atlas-tooltip',
      });
      marker.on('click', () => {
        setSelectedPoint(pt);
        setBookmarkedNotice(false);
        onExplorePoint(pt.id);
      });
      marker.addTo(layerGroup);
    });
  }, [currentEra, showPolygons, showRoutes, selectedPoint, onExplorePoint]);

  const handleBookmark = () => {
    if (!selectedPoint) return;
    onBookmarkToMistakes({
      id: `mistake-atlas-${selectedPoint.id}`,
      source: 'Dijital Atlas',
      topic: currentEra.shortTitle,
      prompt: `${selectedPoint.title} (${selectedPoint.date}) — KPSS’de mutlaka bilinmesi gereken temel bilgi nedir?`,
      correctAnswer: selectedPoint.kpssSummary[0],
      osymTip: selectedPoint.osymWarning,
    });
    setBookmarkedNotice(true);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-100 text-gold-600 mb-2">
            <Compass className="w-3.5 h-3.5" /> İnteraktif Dijital Tarih Atlası
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900">
            Yıllara Göre Sınırlar, Cepheler ve Kongre Rotaları
          </h2>
          <p className="text-sm text-ink-700 mt-1">
            Harita üzerindeki herhangi bir noktaya tıklayarak o olayın KPSS & YKS’de çıkabilecek 3 maddelik özetini açın.
          </p>
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-2 self-start shrink-0">
          <button
            onClick={() => setShowPolygons((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition ${
              showPolygons
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-white text-ink-700 border-parchment-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" /> Sınırlar
          </button>
          <button
            onClick={() => setShowRoutes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition ${
              showRoutes
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-white text-ink-700 border-parchment-300'
            }`}
          >
            <Navigation className="w-3.5 h-3.5 shrink-0" /> Rotalar & Cepheler
          </button>
        </div>
      </div>

      {/* Era Timeline Switcher */}
      <div className="bg-white border border-parchment-300 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {ATLAS_ERAS.map((era, idx) => {
            const active = idx === eraIndex;
            return (
              <button
                key={era.id}
                onClick={() => setEraIndex(idx)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  active
                    ? 'bg-ink-900 text-white border-ink-900 shadow-md'
                    : 'bg-parchment-50 text-ink-900 border-parchment-200 hover:border-gold-500'
                }`}
              >
                <div
                  className={`text-[11px] font-bold ${
                    active ? 'text-gold-500' : 'text-gold-600'
                  }`}
                >
                  {era.yearRange}
                </div>
                <div className="text-sm font-bold mt-0.5">{era.shortTitle}</div>
              </button>
            );
          })}
        </div>

        {/* Era Border Shift Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-parchment-200 text-xs text-ink-700">
          <span>
            <strong className="text-ink-900">Sınır & Cephe Özeti:</strong>{' '}
            {currentEra.borderShiftNote}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-ink-700">Dönem:</span>
            <input
              type="range"
              min={0}
              max={ATLAS_ERAS.length - 1}
              value={eraIndex}
              onChange={(e) => setEraIndex(Number(e.target.value))}
              className="w-28 accent-amber-600 cursor-pointer"
              aria-label="Tarih dönemi kaydırıcısı"
            />
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Map + 3-Bullet KPSS Summary Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Map Column */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white border border-parchment-300 rounded-2xl p-3 shadow-sm">
          <div
            ref={mapContainerRef}
            className="w-full h-[460px] md:h-[520px] rounded-xl z-0"
          />

          {/* Quick Point Pills Below Map */}
          <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-parchment-200">
            {currentEra.points.map((pt) => {
              const isSelected = selectedPoint?.id === pt.id;
              const isExplored = exploredPoints.includes(pt.id);
              return (
                <button
                  key={pt.id}
                  onClick={() => {
                    setSelectedPoint(pt);
                    setBookmarkedNotice(false);
                    onExplorePoint(pt.id);
                    mapInstanceRef.current?.flyTo(pt.coords, Math.max(currentEra.zoom, 6), {
                      duration: 0.5,
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    isSelected
                      ? 'bg-ink-900 text-white border-ink-900'
                      : 'bg-parchment-50 text-ink-700 border-parchment-200 hover:border-gold-500'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-gold-500" />
                  {pt.title}
                  {isExplored && !isSelected && (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Bullet KPSS Summary Card */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white border border-parchment-300 rounded-2xl p-5 shadow-sm space-y-4">
          {selectedPoint && (
            <>
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                    CATEGORY_META[selectedPoint.category].badgeClass
                  }`}
                >
                  {CATEGORY_META[selectedPoint.category].label}
                </span>
                <span className="text-xs font-bold text-ink-700 bg-parchment-100 px-2.5 py-1 rounded-md">
                  {selectedPoint.date}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-ink-900 leading-snug">
                  {selectedPoint.title}
                </h3>
                <p className="text-xs text-ink-700 mt-1">
                  KPSS & YKS’de çıkabilecek en kritik 3 madde:
                </p>
              </div>

              <ol className="space-y-3">
                {selectedPoint.kpssSummary.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-parchment-50 border border-parchment-200 text-sm text-ink-900 leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-ink-900 text-gold-100 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ol>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold mb-0.5">ÖSYM Dikkat Notu</div>
                  {selectedPoint.osymWarning}
                </div>
              </div>

              <button
                onClick={handleBookmark}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  bookmarkedNotice
                    ? 'bg-emerald-600 text-white'
                    : 'bg-ink-900 text-white hover:bg-ink-800'
                }`}
              >
                {bookmarkedNotice ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Hata / Tekrar Defterine Eklendi
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="w-4 h-4 text-gold-500" /> Bunu Tekrar Defterime Ekle
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
