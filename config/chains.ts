import { defineChain } from "viem";
import { mainnet } from "wagmi/chains";

export const megaETH = defineChain({
  id: 4326,
  name: "MegaETH",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://mainnet.megaeth.com/rpc"],
    },
  },
  blockExplorers: {
    default: {
      name: "MegaETH Explorer",
      url: "https://megaeth.blockscout.com",
    },
  },
});

export const ethereum = mainnet;

export const supportedChains = [ethereum, megaETH] as const;
