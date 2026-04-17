import nationJson from "cn-atlas/nation.json";
import provincesJson from "cn-atlas/provinces.json";

import { provinceMap } from "@/data/provinces";

type GeoFeature = {
  type: "Feature";
  properties: {
    id: string;
    name: string;
    地名: string;
  };
  geometry: unknown;
};

type GeoFeatureCollection = {
  type: "FeatureCollection";
  features: GeoFeature[];
};

export const chinaNation = nationJson as GeoFeatureCollection;
export const chinaProvinces = provincesJson as GeoFeatureCollection;

export const geoNameToProvinceSlug: Record<string, string> = {
  Beijing: "beijing",
  Tianjin: "tianjin",
  Hebei: "hebei",
  Shanxi: "shanxi",
  Neimenggu: "neimenggu",
  Liaoning: "liaoning",
  Jilin: "jilin",
  Heilongjiang: "heilongjiang",
  Shanghai: "shanghai",
  Jiangsu: "jiangsu",
  Zhejiang: "zhejiang",
  Anhui: "anhui",
  Fujian: "fujian",
  Jiangxi: "jiangxi",
  Shandong: "shandong",
  Henan: "henan",
  Hubei: "hubei",
  Hunan: "hunan",
  Guangdong: "guangdong",
  Guangxi: "guangxi",
  Hainan: "hainan",
  Chongqing: "chongqing",
  Sichuan: "sichuan",
  Guizhou: "guizhou",
  Yunnan: "yunnan",
  Xizang: "xizang",
  Shaanxi: "shaanxi",
  Gansu: "gansu",
  Qinghai: "qinghai",
  Ningxia: "ningxia",
  Xinjiang: "xinjiang",
  Taiwan: "taiwan",
  HongKong: "hongkong",
  Aomen: "macau",
};

export const provinceSlugToGeoName = Object.fromEntries(
  Object.entries(geoNameToProvinceSlug).map(([geoName, slug]) => [slug, geoName]),
) as Record<string, string>;

export function getProvinceSlugFromGeoName(geoName: string) {
  return geoNameToProvinceSlug[geoName];
}

export function getProvinceDisplayNameFromGeoName(geoName: string) {
  const slug = getProvinceSlugFromGeoName(geoName);
  return slug ? provinceMap.get(slug)?.name ?? geoName : geoName;
}

export function getProvinceFeatureBySlug(slug: string) {
  const geoName = provinceSlugToGeoName[slug];
  return chinaProvinces.features.find(
    (feature) => feature.properties.name === geoName,
  );
}
