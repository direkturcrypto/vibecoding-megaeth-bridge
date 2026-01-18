"use client";

import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { BRIDGE_CONTRACT_ADDRESS, BRIDGE_ABI, DEFAULT_GAS_LIMIT } from "@/lib/constants";
import { ethereum } from "@/config/chains";

export function useBridge() {
  const {
    writeContract,
    data: hash,
    isPending: isWritePending,
    error: writeError,
    reset,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess,
    error: confirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const bridge = async (to: `0x${string}`, amount: string) => {
    const amountWei = parseEther(amount);

    writeContract({
      address: BRIDGE_CONTRACT_ADDRESS,
      abi: BRIDGE_ABI,
      functionName: "depositTransaction",
      args: [to, amountWei, DEFAULT_GAS_LIMIT, false, "0x"],
      value: amountWei,
      chainId: ethereum.id,
    });
  };

  const error = writeError || confirmError;
  const errorMessage = error?.message
    ? error.message.split("\n")[0]
    : undefined;

  return {
    bridge,
    hash,
    isPending: isWritePending || isConfirming,
    isSuccess,
    error: errorMessage,
    reset,
  };
}
