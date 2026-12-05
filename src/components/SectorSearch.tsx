import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';

type Suggestion = { name: string; detail: string };

// Límites aproximados de República Dominicana (oeste, sur, este, norte)
const DR_BBOX = '-72.1,17.4,-68.2,20.1';
const PLACE_VALUES = new Set(['suburb', 'neighbourhood', 'quarter', 'village', 'hamlet', 'locality', 'isolated_dwelling', 'town', 'city_block', 'residential', 'allotments']);
const PLACE_KEYS = new Set(['place', 'landuse', 'boundary']);
// Nombres mal registrados en OpenStreetMap: [nombre en el mapa, provincia donde aplica, nombre correcto]
const NAME_FIXES: [string, string, string][] = [
['Ensanche Simón Bolívar', 'santiago', 'Ensanche Bolívar']];

const norm = (t: string) => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/**
 * Campo de sector/barrio con sugerencias de OpenStreetMap (servicio Photon).
 * Si el servicio no responde, el campo funciona como texto normal.
 */
export function SectorSearch({
  value,
  onChange,
  municipio,
  provincia,
  inputClass,
  inputStyle





}: {value: string;onChange: (v: string) => void;municipio: string;provincia: string;inputClass: string;inputStyle: React.CSSProperties;}) {
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(-1);
  const typed = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!typed.current) return;
    const q = value.trim();
    if (q.length < 2) {
      setItems([]);
      return;
    }
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      setLoading(true);
      try {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=25&bbox=${DR_BBOX}`;
        const res = await fetch(url, { signal: ctrl.signal });
        const data = await res.json();
        const seen = new Set<string>();
        const list: (Suggestion & { score: number })[] = [];
        const m = norm(municipio);
        const pr = norm(provincia);
        for (const f of data.features || []) {
          const p = f.properties || {};
          if (p.countrycode && p.countrycode !== 'DO') continue;
          if (!p.name) continue;
          if (['highway', 'amenity', 'shop', 'building', 'office', 'tourism'].includes(p.osm_key)) continue;
          const okPlace = PLACE_KEYS.has(p.osm_key) && (p.osm_key !== 'landuse' || p.osm_value === 'residential');
          const okType = ['district', 'locality'].includes(p.type) && p.osm_key !== 'highway' && p.osm_key !== 'amenity' && p.osm_key !== 'shop';
          if (!okPlace && !okType && !PLACE_VALUES.has(p.osm_value)) continue;
          for (const [wrong, where, right] of NAME_FIXES) {
            if (norm(p.name) === norm(wrong) && norm([p.city, p.county, p.state].join(' ')).includes(where)) p.name = right;
          }
          const detail = [p.city || p.district || p.locality, p.county || p.state].filter((x: string) => x && x !== p.name).join(', ');
          const key = `${norm(p.name)}|${norm(detail)}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const where = norm([p.city, p.district, p.county, p.state].join(' '));
          const score = (m && where.includes(m) ? 2 : 0) + (pr && where.includes(pr) ? 1 : 0);
          list.push({ name: p.name, detail, score });
        }
        list.sort((x, y) => y.score - x.score);
        // con provincia elegida, solo lugares de esa provincia (si hay alguno)
        if (pr && list.some((x) => x.score > 0)) list.splice(0, list.length, ...list.filter((x) => x.score > 0));
        setItems(list.slice(0, 6));
        setOpen(true);
        setActive(-1);
      } catch {
        if (!ctrl.signal.aborted) setItems([]);
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 350);
    return () => {
      ctrl.abort();
      window.clearTimeout(t);
    };
  }, [value, municipio, provincia]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const pick = (s: Suggestion) => {
    typed.current = false;
    onChange(s.name);
    setOpen(false);
    setItems([]);
  };

  const showList = open && value.trim().length >= 2 && !loading;

  return (
    <div className="relative" ref={boxRef}>
      <input
        type="text"
        id="sector"
        role="combobox"
        aria-expanded={showList && items.length > 0}
        aria-autocomplete="list"
        autoComplete="off"
        value={value}
        required
        onChange={(e) => {
          typed.current = true;
          onChange(e.target.value);
        }}
        onFocus={() => items.length && setOpen(true)}
        onKeyDown={(e) => {
          if (!showList || !items.length) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((a) => Math.min(items.length - 1, a + 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => Math.max(0, a - 1));
          } else if (e.key === 'Enter' && active >= 0) {
            e.preventDefault();
            pick(items[active]);
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
        className={inputClass + ' pr-10'}
        style={inputStyle}
        placeholder={municipio ? `Escribe tu sector en ${municipio}` : 'Ej.: Los Jardines'} />

      <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }}>
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <MapPin className="w-4 h-4" />}
      </span>

      {showList &&
      <ul
        role="listbox"
        className="absolute z-30 left-0 right-0 mt-1 rounded-sm border shadow-lift overflow-hidden"
        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color-strong)' }}>

          {items.length ?
        items.map((s, i) =>
        <li
          key={s.name + s.detail}
          role="option"
          aria-selected={i === active}
          onMouseDown={(e) => {
            e.preventDefault();
            pick(s);
          }}
          onMouseEnter={() => setActive(i)}
          className="px-4 py-3 cursor-pointer flex items-start gap-3 border-b last:border-b-0"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: i === active ? 'rgba(251,144,13,0.12)' : 'transparent'
          }}>

                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#EA580C' }} />
                <span className="min-w-0">
                  <span className="block font-semibold" style={{ color: 'var(--text-primary)' }}>{s.name}</span>
                  {s.detail && <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>{s.detail}</span>}
                </span>
              </li>
        ) :

        <li className="px-4 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>
              No encontramos ese sector. Puedes escribirlo tal cual y continuar.
            </li>
        }
        </ul>
      }
    </div>);

}
