import { createContext } from "react";
import type { RoomType } from "../components/lighting/room";

const LightingContext = createContext({
  rooms: [] as RoomType[],
  setRooms: (value: RoomType[] | ((value: RoomType[]) => void)) => {
    console.log("rooms change", value);
  },
});

export default LightingContext;
