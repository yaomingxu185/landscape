export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export type MountainStatusKey =
  | "wantToGo"
  | "visited"
  | "summited"
  | "favorite";

export type MountainStatus = Record<MountainStatusKey, boolean>;

export type MountainStatusStore = Record<string, Partial<MountainStatus>>;

export type ProvinceRecord = {
  slug: string;
  name: string;
  shortName: string;
  region: string;
  centroid: {
    lat: number;
    lng: number;
  };
  size: {
    w: number;
    h: number;
  };
  variant: "ridge" | "cliff" | "terrace" | "summit";
  summary: string;
  mist: string;
};

export type MountainRecord = {
  id: string;
  slug: string;
  name: string;
  provinceSlug: string;
  provinceName: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  elevationM: number;
  difficulty: DifficultyLevel;
  heat: number;
  bestSeasons: string[];
  tags: string[];
  coverImage: string;
  palette: [string, string, string];
  summary: string;
  description: string;
  route: string;
  systems: string[];
};
