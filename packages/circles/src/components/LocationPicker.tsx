'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin, X, Search, Loader2, LocateFixed } from 'lucide-react';
import { cn } from '@platform/ui';
import { useLocationSearch } from '../hooks/use-location-search';
import type { LocationPickerOption } from '../hooks/use-location-search';

const TYPE_LABELS: Record<string, string> = {
  country: 'Country',
  state: 'State',
  district: 'District',
  subdistrict: 'Block/Taluka',
  gram_panchayat: 'Gram Panchayat',
  village: 'Village',
  municipal_corp: 'Municipal Corp',
  zone: 'Zone',
  ward: 'Ward',
  locality: 'Locality',
  city: 'City',
  town: 'Town',
};

interface LocationPickerProps {
  value?: LocationPickerOption | null;
  onSelect: (location: LocationPickerOption | null) => void;
  placeholder?: string;
  className?: string;
}

type GeoStatus = 'idle' | 'locating' | 'resolving' | 'error';

export function LocationPicker({
  value,
  onSelect,
  placeholder = 'Search by city name or 6-digit pincode…',
  className,
}: LocationPickerProps) {
  const [inputValue, setInputValue] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [geoError, setGeoError] = useState<string | null>(null);
  const [geoAvailable, setGeoAvailable] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const geoErrorTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setGeoAvailable('geolocation' in navigator);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(inputValue.trim()), 300);
    return () => clearTimeout(t);
  }, [inputValue]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Auto-clear geo error after 4 s
  function showGeoError(msg: string) {
    setGeoError(msg);
    setGeoStatus('error');
    if (geoErrorTimer.current) clearTimeout(geoErrorTimer.current);
    geoErrorTimer.current = setTimeout(() => {
      setGeoError(null);
      setGeoStatus('idle');
    }, 4000);
  }

  const handleGeolocate = useCallback(async () => {
    if (!geoAvailable || geoStatus !== 'idle') return;

    setGeoStatus('locating');
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setGeoStatus('resolving');
        try {
          const res = await fetch(
            `/api/reverse-geocode?lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`,
          );
          if (!res.ok) throw new Error('API error');
          const json = await res.json();
          if (json.resolved) {
            onSelect(json.resolved as LocationPickerOption);
            setGeoStatus('idle');
          } else if (json.reason === 'outside_india') {
            showGeoError('Location is outside India.');
          } else {

            showGeoError('Your location isn\'t in our database yet.');
          }
        } catch {
          showGeoError('Could not resolve your location.');
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          showGeoError('Location access denied. Please allow it in browser settings.');
        } else {
          showGeoError('Could not get your location.');
        }
      },
      { timeout: 10000, maximumAge: 60000 },
    );
  }, [geoAvailable, geoStatus, onSelect]);

  const { data, isLoading } = useLocationSearch(debouncedQuery);
  const results = data?.results ?? [];
  const pincodeInfo = data?.pincodeInfo;
  const isPincode = /^\d{6}$/.test(debouncedQuery);
  const isGeoLoading = geoStatus === 'locating' || geoStatus === 'resolving';

  function handleSelect(loc: LocationPickerOption) {
    onSelect(loc);
    setInputValue('');
    setDebouncedQuery('');
    setIsOpen(false);
  }

  if (value) {
    return (
      <div
        className={cn(
          'flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/30 bg-primary/5',
          className,
        )}
      >
        <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <span className="text-sm font-medium text-foreground">{value.name}</span>
          {value.parentName && (
            <span className="text-xs text-muted-foreground ml-1.5">· {value.parentName}</span>
          )}
          <span className="ml-1.5 text-xs text-primary/70 bg-primary/10 px-1.5 py-0.5 rounded-full">
            {TYPE_LABELS[value.type] ?? value.type}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Clear location"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn('space-y-1', className)}>
      <div className="flex gap-2">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (e.target.value.trim().length >= 2) setIsOpen(true);
            }}
            onFocus={() => {
              if (inputValue.trim().length >= 2) setIsOpen(true);
            }}
            placeholder={placeholder}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {isLoading && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin pointer-events-none" />
          )}
        </div>

        {/* Use my location button */}
        {geoAvailable && (
          <button
            type="button"
            onClick={handleGeolocate}
            disabled={isGeoLoading}
            title={
              geoStatus === 'locating'
                ? 'Getting your position…'
                : geoStatus === 'resolving'
                  ? 'Resolving location…'
                  : 'Use my current location'
            }
            className={cn(
              'flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl border transition-colors',
              isGeoLoading
                ? 'border-primary/30 bg-primary/5 cursor-wait'
                : geoStatus === 'error'
                  ? 'border-destructive/30 bg-destructive/5'
                  : 'border-border bg-card hover:bg-accent hover:border-primary/30',
            )}
            aria-label="Use my current location"
          >
            {isGeoLoading ? (
              <Loader2 className="h-4 w-4 text-primary animate-spin" />
            ) : (
              <LocateFixed
                className={cn(
                  'h-4 w-4',
                  geoStatus === 'error' ? 'text-destructive' : 'text-muted-foreground',
                )}
              />
            )}
          </button>
        )}
      </div>

      {/* Geo error message */}
      {geoError && (
        <p className="text-xs text-destructive px-1">{geoError}</p>
      )}

      {/* Search dropdown */}
      {isOpen && debouncedQuery.length >= 2 && (
        <div className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-xl shadow-lg overflow-hidden">
          {isPincode && pincodeInfo && (
            <div className="px-3 py-2 bg-muted/50 border-b border-border text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{debouncedQuery}</span>
              {' · '}
              {pincodeInfo.offices[0] && <>{pincodeInfo.offices[0]}, </>}
              {pincodeInfo.district}, {pincodeInfo.state}
            </div>
          )}

          {isLoading ? (
            <div className="px-4 py-3 text-sm text-muted-foreground">Searching…</div>
          ) : results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-muted-foreground">
              {isPincode
                ? 'Pincode not found or district not yet in database.'
                : 'No locations found. Try a different name.'}
            </div>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(r)}
                    className="w-full text-left px-4 py-2.5 hover:bg-accent flex items-center gap-3 text-sm transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="flex-1 min-w-0 truncate">
                      {r.name}
                      {r.parentName && (
                        <span className="text-muted-foreground text-xs ml-1.5">
                          · {r.parentName}
                        </span>
                      )}
                    </span>
                    <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full flex-shrink-0">
                      {TYPE_LABELS[r.type] ?? r.type}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
