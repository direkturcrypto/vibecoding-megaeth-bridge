export const BRIDGE_CONTRACT_ADDRESS =
  "0x7f82f57F0Dd546519324392e408b01fcC7D709e8" as const;

export const BRIDGE_ABI = [
  {
    inputs: [
      { internalType: "address", name: "_to", type: "address" },
      { internalType: "uint256", name: "_value", type: "uint256" },
      { internalType: "uint64", name: "_gasLimit", type: "uint64" },
      { internalType: "bool", name: "_isCreation", type: "bool" },
      { internalType: "bytes", name: "_data", type: "bytes" },
    ],
    name: "depositTransaction",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
] as const;

export const DEFAULT_GAS_LIMIT = 200000n;
