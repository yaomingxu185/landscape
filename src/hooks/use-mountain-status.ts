"use client";

import { useEffect, useState } from "react";

import { MountainStatusKey, MountainStatusStore } from "@/lib/types";
import {
  STORAGE_KEY,
  emptyStatus,
  normalizeStatusStore,
  toggleMountainStatus,
} from "@/lib/status";

export function useMountainStatuses() {
  const [store, setStore] = useState<MountainStatusStore>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      setStore(normalizeStatusStore(raw ? JSON.parse(raw) : {}));
    } catch {
      setStore({});
    } finally {
      setHydrated(true);
    }
  }, []);

  function updateStatus(mountainId: string, key: MountainStatusKey) {
    setStore((currentStore) => {
      const nextStore = toggleMountainStatus(currentStore, mountainId, key);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore));
      return nextStore;
    });
  }

  function getStatus(mountainId: string) {
    return {
      ...emptyStatus,
      ...store[mountainId],
    };
  }

  return {
    store,
    hydrated,
    getStatus,
    updateStatus,
  };
}
