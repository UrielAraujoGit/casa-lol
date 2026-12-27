import { httpGet } from "./http";

export const setApiRoom = async (floor: number, room: string, on: boolean) =>
  httpGet(
    `/luz?piso=${floor}&habitacion=${room}&estado=${on ? "on" : "off"}`,
  );

export const setApiFloor = async (floor: number) =>
  httpGet(`/ascensor?piso=${floor}`);

export const setApiRgb = async (on: boolean, random?: boolean) =>
  httpGet(
    `/rgb?estado=${on ? "on" : "off"}&modo=${random ? "random" : "fijo"}`,
  );
