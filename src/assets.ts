export const BASE_URL = "/Portfolio/";

export const assetUrl = (path: string) =>
  `${BASE_URL}${path.replace(/^\/+/, "")}`;
