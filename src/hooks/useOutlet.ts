import { useState } from 'react';
import { Outlet } from '../types';

const OUTLET_STORAGE_KEY = 'jasdor_selected_outlet';

const DEFAULT_OUTLET: Outlet = {
  id: '1157',
  name: 'Singosari Malang',
  address: 'Singosari Malang, Jl. Raya Singosari No.141, Pangetan, Pagentan, Kec. Singosari, Kabupaten Malang, Jawa Timur 65153',
  distance: '',
  is_open: true,
  hours: '07:00 - 23:00 WIB',
  is_drive_thru: false,
  phone: '08128888400',
  maps_url: 'https://www.google.com/maps/search/?api=1&query=Singosari%20Malang'
};

function isValidOutlet(obj: unknown): obj is Outlet {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof (obj as Outlet).id === 'string' &&
    typeof (obj as Outlet).name === 'string' &&
    (obj as Outlet).name.trim().length > 0
  );
}

export function useOutlet() {
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(() => {
    try {
      const stored = localStorage.getItem(OUTLET_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (isValidOutlet(parsed)) {
          return parsed;
        }
        localStorage.removeItem(OUTLET_STORAGE_KEY);
      }
    } catch (e) {
      console.warn('[useOutlet] Failed to read outlet from storage, using default:', e);
    }
    return DEFAULT_OUTLET;
  });

  const selectOutlet = (outlet: Outlet) => {
    setSelectedOutlet(outlet);
    try {
      localStorage.setItem(OUTLET_STORAGE_KEY, JSON.stringify(outlet));
      localStorage.setItem('selected_kopken_outlet_id', outlet.id);
      localStorage.setItem('selected_outlet_id', outlet.id);
    } catch (e) {
      console.warn('[useOutlet] Failed to persist outlet to storage:', e);
    }
  };

  const clearOutlet = () => {
    setSelectedOutlet(null);
    try {
      localStorage.removeItem(OUTLET_STORAGE_KEY);
    } catch (e) {
      console.warn('[useOutlet] Failed to clear outlet from storage:', e);
    }
  };

  return {
    selectedOutlet,
    selectOutlet,
    clearOutlet
  };
}
