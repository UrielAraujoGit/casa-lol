import { createContext } from "react";
import type { RoomType } from "../components/lighting/room";

const LightingContext = createContext<{
  rooms: RoomType[],
  setRooms: React.Dispatch<React.SetStateAction<RoomType[]>>
}>({
  rooms: [] as RoomType[],
  setRooms: (value: any) => {
    console.log("rooms change", value);
  },
});

export default LightingContext;
