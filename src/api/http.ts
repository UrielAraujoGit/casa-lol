import { CapacitorHttp } from "@capacitor/core";

// `npm run dev:web` (vite --mode web) usa fetch; el resto usa CapacitorHttp.
const IS_WEB = import.meta.env.MODE === "web";

// En web se pasa por el proxy "/device" de vite.config.ts para evitar CORS.
const BASE_URL = IS_WEB ? "/device" : "http://192.168.1.33";

export const httpGet = async (path: string): Promise<{ status: number }> => {
  const url = `${BASE_URL}${path}`;

  if (IS_WEB) return await fetch(url);

  return await CapacitorHttp.get({
    url,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
