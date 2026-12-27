import { useState } from "react";
import "./App.css";
import FloorsView from "./components/floors/floors-view";
import GlitterBg from "./components/glitter-bg";
import GradientBackgroundComponent from "./components/gradient";
import HeaderComponent from "./components/header";
import LightingView from "./components/lighting/lighting-view";
import NavBar from "./components/nav-bar";
import TabContext, { type TabOptionType } from "./providers/tab.context";
import FloorContext from "./providers/floor.context";
import PoolPartyContext from "./providers/pool-party.context";
import LightingContext from "./providers/lighting.context";
import { HOUSE_ROOMS } from "./components/constants/house-rooms";
import type { RoomType } from "./components/lighting/room";

function App() {
  const [tab, setTab] = useState<TabOptionType>("lighting");
  const [rooms, setRooms] = useState<RoomType[]>(HOUSE_ROOMS);
  const [floor, setFloor] = useState(0);
  const [poolParty, setPoolparty] = useState(false);
  const [poolPartyRandomColors, setPoolPartyRandomColors] = useState(false);

  return (
    <TabContext.Provider value={{ tab, setTab }}>
      <LightingContext.Provider value={{ rooms, setRooms }}>
        <FloorContext.Provider value={{ floor, setFloor }}>
          <PoolPartyContext.Provider
            value={{
              poolParty: poolParty,
              setPoolParty: setPoolparty,
              poolPartyRandomColors,
              setPoolPartyRandomColors,
            }}
          >
            <GradientBackgroundComponent>
              <div className="h-screen flex flex-col shrink-0 p-4 min-w-full font-fredoka">
                <div className="relative top-0 left-0">
                  <HeaderComponent />
                </div>
                {/* switch view ligting / floors */}
                <div className="w-full items-center flex-1 min-h-0 overflow-y-auto ">
                  {tab === "lighting" ? <LightingView /> : <FloorsView />}
                </div>
                <div className="shrink-0">
                  <NavBar />
                </div>
                <GlitterBg />
              </div>
            </GradientBackgroundComponent>
          </PoolPartyContext.Provider>
        </FloorContext.Provider>
      </LightingContext.Provider>
    </TabContext.Provider>
  );
}

export default App;
