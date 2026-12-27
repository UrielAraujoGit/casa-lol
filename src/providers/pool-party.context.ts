import { createContext } from "react";

const PoolPartyContext = createContext({
  poolParty: false,
  setPoolParty: (value: boolean) => {
    console.log("pool party " + value);
  },
  poolPartyRandomColors: false,
  setPoolPartyRandomColors:(value: boolean) => {
    console.log("pool party random colors " + value)
  }
});

export default PoolPartyContext;
