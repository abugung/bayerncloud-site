import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * get Object Key by Value
 */
export const getKeyByValue = (object: Record<string, unknown>, value: unknown): string | undefined => {
  return Object.keys(object).find((key) => object[key] === value);
};

/**
 * get Maximum out of Array of Objects
 */
export const getRechartsMax = (data: Record<string, number>[]): number => {
  return Math.max(...data.map((item) => Math.max(...Object.values(item).filter((v): v is number => typeof v === "number"))));
};

const API_BASE_URL = "https://data.bayerncloud.digital/api/v4";
const BROWSER_API_BASE_URL = "/api/bct";

export const apiUrl = (path: string): string => `${API_BASE_URL}/${path}`;

export const epUrl = (endpoint: string, facet: string | false): string => {
  const baseUrl = import.meta.env.SSR ? API_BASE_URL : BROWSER_API_BASE_URL;
  const route = `${baseUrl}/endpoints/`;

  return facet ? `${route}${endpoint}/facets/${facet}` : `${route}${endpoint}`;
};

export const ctUrl = (concept: string): string => {
  const baseUrl = import.meta.env.SSR ? API_BASE_URL : BROWSER_API_BASE_URL;
  const route = `${baseUrl}/concept_schemes/`;

  return `${route}${concept}/concepts`;
};

export const contentScoreAllColors = (type: "bigger" | "smaller" | "between"): string | undefined => {
  switch (type) {
    case "bigger":
      return "bg-bayern-accent-dunkelgruen";
    case "smaller":
      return "bg-bayern-accent-hellrot";
    case "between":
      return "bg-[orange]";
  }
};

/**
 * used in TotalaAndOpenData.jsx
 */
export const contentClassifications = {
  "POI": "5dea998a-43f6-4162-b51e-63bf2bb30d67",
  "Tour": "33f99496-c754-465c-bcb5-1dc771b9212c",
  "Unterkunft": "27d5e943-13de-47d2-9d63-b94d891607b4",
  "Gastronomischer Betrieb": "23df5773-22fc-4db2-92d8-305f1ba4fca1",
  "Ladestation": "25b28e22-9408-4b5b-84cf-9665540bd615",
  "Veranstaltung": "bbcc764d-4381-4224-bb28-ce463283699b",
  "Parkauslastung": "5d864bd1-e441-4a1d-9951-317ed0771ae0",
  "Personenzähler": "8d7b5405-fafb-4bd6-a42a-9ceab3307e60",
};

export const totalOpenDataContentTypesWhiteList = {
  "Gastronomischer Betrieb": "23df5773-22fc-4db2-92d8-305f1ba4fca1",
  "Bild": "d720a96d-11f8-4159-a173-96d17899f79c",
  "POI": "5dea998a-43f6-4162-b51e-63bf2bb30d67",
  "Tour": "33f99496-c754-465c-bcb5-1dc771b9212c",
  "Unterkunft": "27d5e943-13de-47d2-9d63-b94d891607b4",
  "Veranstaltung": "bbcc764d-4381-4224-bb28-ce463283699b",
};

export const monthNames: Record<number, string> = {
  1: 'Jan',
  2: 'Feb',
  3: 'Mär',
  4: 'Apr',
  5: 'Mai',
  6: 'Jun',
  7: 'Jul',
  8: 'Aug',
  9: 'Sep',
  10: 'Okt',
  11: 'Nov',
  12: 'Dez'
};
