import {
  MountainStatus,
  MountainStatusKey,
  MountainStatusStore,
} from "@/lib/types";

export const STORAGE_KEY = "shanchuanzhi-status";

export const emptyStatus: MountainStatus = {
  wantToGo: false,
  visited: false,
  summited: false,
  favorite: false,
};

export const statusLabels: Record<MountainStatusKey, string> = {
  wantToGo: "想去",
  visited: "去过",
  summited: "已登顶",
  favorite: "收藏",
};

export function normalizeStatusStore(
  store: MountainStatusStore | null | undefined,
): MountainStatusStore {
  if (!store) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(store).map(([mountainId, value]) => [
      mountainId,
      {
        ...emptyStatus,
        ...value,
      },
    ]),
  );
}

export function getStatusCount(
  store: MountainStatusStore,
  key: MountainStatusKey,
) {
  return Object.values(normalizeStatusStore(store)).filter(
    (status) => status[key],
  ).length;
}

export function getVisitedCount(store: MountainStatusStore) {
  return Object.values(normalizeStatusStore(store)).filter(
    (status) => status.visited || status.summited,
  ).length;
}

export function toggleMountainStatus(
  store: MountainStatusStore,
  mountainId: string,
  key: MountainStatusKey,
) {
  const normalized = normalizeStatusStore(store);
  const current = {
    ...emptyStatus,
    ...normalized[mountainId],
  };

  const nextValue = !current[key];
  const nextStatus = {
    ...current,
    [key]: nextValue,
  };

  if (key === "summited" && nextValue) {
    nextStatus.visited = true;
  }

  if (key === "visited" && !nextValue) {
    nextStatus.summited = false;
  }

  return {
    ...normalized,
    [mountainId]: nextStatus,
  };
}
