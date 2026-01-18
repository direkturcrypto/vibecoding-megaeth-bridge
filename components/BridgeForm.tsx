"use client";

import { useState, useEffect } from "react";
import { useAccount, useBalance, useSwitchChain, useGasPrice, useEstimateGas } from "wagmi";
import { formatEther, formatGwei, parseEther } from "viem";
import { ethereum } from "@/config/chains";
import { useBridge } from "@/hooks/useBridge";
import { TransactionModal } from "./TransactionModal";
import { BRIDGE_CONTRACT_ADDRESS, BRIDGE_ABI, DEFAULT_GAS_LIMIT } from "@/lib/constants";

export function BridgeForm() {
  const [amount, setAmount] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<"pending" | "success" | "error">("pending");
  const [isFocused, setIsFocused] = useState(false);

  const { address, chainId } = useAccount();
  const { switchChain } = useSwitchChain();

  const { data: balance } = useBalance({
    address,
    chainId: ethereum.id,
    query: {
      refetchInterval: 60000,
    },
  });

  // Fetch current gas price
  const { data: gasPrice } = useGasPrice({
    chainId: ethereum.id,
    query: {
      refetchInterval: 30000, // Refresh every 30 seconds
    },
  });

  const { bridge, hash, isPending, isSuccess, error, reset } = useBridge();

  const availableBalance = balance?.value
    ? parseFloat(formatEther(balance.value))
    : 0;

  // Calculate estimated gas cost
  const estimatedGasLimit = 150000n; // Approximate gas for depositTransaction
  const estimatedGasCost = gasPrice ? gasPrice * estimatedGasLimit : 0n;
  const gasCostEth = estimatedGasCost ? parseFloat(formatEther(estimatedGasCost)) : 0;

  const isValidAmount =
    amount !== "" &&
    !isNaN(parseFloat(amount)) &&
    parseFloat(amount) > 0 &&
    parseFloat(amount) <= availableBalance - gasCostEth;

  const needsNetworkSwitch = chainId !== ethereum.id;

  useEffect(() => {
    if (isPending) {
      setModalOpen(true);
      setModalStatus("pending");
    }
  }, [isPending]);

  useEffect(() => {
    if (isSuccess) {
      setModalStatus("success");
      setAmount("");
    }
  }, [isSuccess]);

  useEffect(() => {
    if (error) {
      setModalStatus("error");
      setModalOpen(true);
    }
  }, [error]);

  const handleBridge = async () => {
    if (!address || !isValidAmount) return;

    try {
      await bridge(address, amount);
    } catch (e) {
      console.error("Bridge error:", e);
    }
  };

  const handleMax = () => {
    if (balance?.value && balance.value > 0n && estimatedGasCost >= 0n) {
      // Add 20% buffer to gas cost for safety
      const gasBuffer = (estimatedGasCost * 120n) / 100n;
      const maxWei = balance.value > gasBuffer ? balance.value - gasBuffer : 0n;
      if (maxWei > 0n) {
        const maxEth = formatEther(maxWei);
        const formatted = parseFloat(maxEth).toFixed(6);
        setAmount(formatted);
      }
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    reset();
  };

  const handleSwitchNetwork = () => {
    switchChain({ chainId: ethereum.id });
  };

  return (
    <>
      {/* Input Card */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-mega-night-sky/60 backdrop-blur-xl border transition-all duration-300 p-5 ${
          isFocused
            ? "border-mega-cyan/50 shadow-lg shadow-mega-cyan/10"
            : "border-mega-full-moon/10"
        }`}
      >
        {/* Animated border gradient when focused */}
        {isFocused && (
          <div className="absolute inset-0 rounded-2xl opacity-20">
            <div className="absolute inset-0 bg-gradient-to-r from-mega-cyan via-mega-pink to-mega-peach animate-shimmer" />
          </div>
        )}

        <div className="relative">
          <label className="block text-sm text-mega-full-moon mb-3 font-medium">
            Amount to Bridge
          </label>

          <div className="flex gap-3">
            <div className="flex-1 relative group">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="0.0"
                step="0.001"
                min="0"
                className="w-full bg-mega-night-sky/80 border border-mega-full-moon/20 rounded-xl px-4 py-4 text-xl font-mono text-mega-moon-white placeholder-mega-full-moon/30 input-glow transition-all duration-300 focus:border-mega-cyan/50"
              />
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-mega-cyan/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            <button
              onClick={handleMax}
              className="px-5 py-2 bg-mega-night-sky/80 border border-mega-full-moon/20 rounded-xl text-sm font-semibold text-mega-cyan hover:bg-mega-cyan/10 hover:border-mega-cyan/30 transition-all duration-300 active:scale-95"
            >
              MAX
            </button>
          </div>

          {/* Available balance & Gas info */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-sm text-mega-full-moon/70">
                Available on Ethereum
              </span>
              <span className="text-sm font-mono text-mega-moon-white">
                {availableBalance.toFixed(4)} ETH
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-mega-full-moon/50">
                Est. Gas Fee
              </span>
              <span className="text-xs font-mono text-mega-full-moon/70">
                ~{gasCostEth.toFixed(5)} ETH
                {gasPrice && (
                  <span className="text-mega-full-moon/40 ml-1">
                    ({formatGwei(gasPrice)} Gwei)
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bridge Direction Indicator */}
      <div className="flex items-center justify-center my-4">
        <div className="flex items-center gap-3 px-4 py-2 bg-mega-night-sky/40 rounded-full border border-mega-full-moon/10">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-mega-sky to-mega-cyan flex items-center justify-center">
            <svg className="w-3 h-3 text-mega-night-sky" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-mega-cyan animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-mega-pink to-mega-magenta flex items-center justify-center animate-pulse-glow">
            <span className="text-mega-night-sky font-bold text-xs">M</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      {needsNetworkSwitch ? (
        <button
          onClick={handleSwitchNetwork}
          className="w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 bg-gradient-to-r from-mega-peach to-mega-coral text-mega-night-sky hover:shadow-lg hover:shadow-mega-peach/30 hover:-translate-y-0.5 active:translate-y-0"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Switch to Ethereum
          </span>
        </button>
      ) : (
        <button
          onClick={handleBridge}
          disabled={!isValidAmount || isPending}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
            !isValidAmount || isPending
              ? "bg-mega-full-moon/10 text-mega-full-moon/40 cursor-not-allowed"
              : "btn-gradient text-mega-night-sky hover:shadow-lg hover:shadow-mega-cyan/30"
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            {isPending ? (
              <>
                <div className="w-5 h-5 mega-spinner border-mega-night-sky/30 border-t-mega-night-sky" />
                Processing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                Bridge to MegaETH
              </>
            )}
          </span>
        </button>
      )}

      {/* Error message */}
      {amount && !isValidAmount && parseFloat(amount) > 0 && (
        <div className="flex items-center justify-center gap-2 mt-3 text-mega-coral text-sm animate-fade-in">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Insufficient balance for amount + gas
        </div>
      )}

      <TransactionModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        status={modalStatus}
        txHash={hash}
        errorMessage={error}
      />
    </>
  );
}
