"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";
import { ethereum, megaETH } from "./chains";

export const config = getDefaultConfig({
  appName: "MegaETH Bridge",
  projectId: "mega-bridge-local",
  chains: [ethereum, megaETH],
  transports: {
    [ethereum.id]: http("https://ethereum-rpc.publicnode.com"),
    [megaETH.id]: http("https://mainnet.megaeth.com/rpc"),
  },
  ssr: true,
});
