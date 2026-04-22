'use client';

import { useState, useEffect } from 'react';
import type { LocationPickerOption } from '@platform/circles';

export interface GuestIntentSector {
  id: string;
  slug: string;
  label: string;
  color: string | null;
  icon: string | null;
}

export interface GuestIntentCause {
  id: string;
  slug: string;
  label: string;
  color: string | null;
}

const COOKIE_SECTOR   = 'sp_intent_sector';
const COOKIE_CAUSE    = 'sp_intent_cause';
const COOKIE_LOCATION = 'sp_intent_location';
const TTL_DAYS        = 90;

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

function writeCookie(name: string, value: string) {
  const exp = new Date(Date.now() + TTL_DAYS * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${exp}; path=/; SameSite=Lax`;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export function useGuestIntent() {
  const [sector,   setSectorState]   = useState<GuestIntentSector | null>(null);
  const [cause,    setCauseState]    = useState<GuestIntentCause | null>(null);
  const [location, setLocationState] = useState<LocationPickerOption | null>(null);
  const [hydrated, setHydrated]      = useState(false);

  useEffect(() => {
    try {
      const raw = readCookie(COOKIE_SECTOR);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.id) setSectorState(parsed as GuestIntentSector);
      }
    } catch { deleteCookie(COOKIE_SECTOR); }

    try {
      const raw = readCookie(COOKIE_CAUSE);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Old format had 'value' field; new format has 'id'
        if (parsed?.id) setCauseState(parsed as GuestIntentCause);
        else            deleteCookie(COOKIE_CAUSE);
      }
    } catch { deleteCookie(COOKIE_CAUSE); }

    try {
      const raw = readCookie(COOKIE_LOCATION);
      if (raw) setLocationState(JSON.parse(raw));
    } catch { deleteCookie(COOKIE_LOCATION); }

    setHydrated(true);
  }, []);

  function setSector(s: GuestIntentSector | null) {
    setSectorState(s);
    setCauseState(null);
    deleteCookie(COOKIE_CAUSE);
    if (s) writeCookie(COOKIE_SECTOR, JSON.stringify(s));
    else   deleteCookie(COOKIE_SECTOR);
  }

  function setCause(c: GuestIntentCause | null) {
    setCauseState(c);
    if (c) writeCookie(COOKIE_CAUSE, JSON.stringify(c));
    else   deleteCookie(COOKIE_CAUSE);
  }

  function setLocation(loc: LocationPickerOption | null) {
    setLocationState(loc);
    if (loc) writeCookie(COOKIE_LOCATION, JSON.stringify(loc));
    else     deleteCookie(COOKIE_LOCATION);
  }

  function clearIntent() {
    setSector(null);
    setLocation(null);
  }

  const activeCategoryId = cause?.id ?? sector?.id;

  return { sector, cause, location, setSector, setCause, setLocation, clearIntent, hydrated, activeCategoryId };
}
