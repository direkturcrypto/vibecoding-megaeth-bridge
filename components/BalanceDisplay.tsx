"use client";

import { useAccount, useBalance } from "wagmi";
import { ethereum, megaETH } from "@/config/chains";
import { formatEther } from "viem";

export function BalanceDisplay() {
  const { address } = useAccount();

  const { data: ethBalance, isLoading: ethLoading } = useBalance({
    address,
    chainId: ethereum.id,
    query: {
      refetchInterval: 60000,
    },
  });

  const { data: megaBalance, isLoading: megaLoading } = useBalance({
    address,
    chainId: megaETH.id,
    query: {
      refetchInterval: 60000,
    },
  });

  const formatBalance = (value: bigint | undefined) => {
    if (value === undefined) return "0.0000";
    return parseFloat(formatEther(value)).toFixed(4);
  };

  return (
    <div className="grid grid-cols-2 gap-4 mb-6 stagger-children">
      {/* Ethereum Balance Card */}
      <div className="group relative overflow-hidden rounded-2xl bg-mega-night-sky/60 backdrop-blur-xl border border-mega-full-moon/10 p-5 transition-all duration-300 hover:border-mega-cyan/30 hover:shadow-lg hover:shadow-mega-cyan/10">
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 animate-shimmer" />
        </div>

        {/* Chain icon */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-mega-sky to-mega-cyan flex items-center justify-center shadow-lg shadow-mega-cyan/20">
            <svg className="w-4 h-4 text-mega-night-sky" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
            </svg>
          </div>
          <span className="text-sm font-medium text-mega-full-moon">Ethereum</span>
        </div>

        {/* Balance */}
        <div className="relative">
          {ethLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 mega-spinner" />
              <span className="text-mega-full-moon/50 text-sm">Loading...</span>
            </div>
          ) : (
            <div className="animate-count">
              <span className="text-2xl font-bold text-mega-moon-white font-mono tracking-tight">
                {formatBalance(ethBalance?.value)}
              </span>
              <span className="text-mega-cyan ml-2 text-lg font-medium">ETH</span>
            </div>
          )}
        </div>

        {/* Decorative gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-mega-cyan/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* MegaETH Balance Card */}
      <div className="group relative overflow-hidden rounded-2xl bg-mega-night-sky/60 backdrop-blur-xl border border-mega-full-moon/10 p-5 transition-all duration-300 hover:border-mega-pink/30 hover:shadow-lg hover:shadow-mega-pink/10">
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 animate-shimmer" />
        </div>

        {/* Chain icon */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-mega-pink to-mega-magenta flex items-center justify-center shadow-lg shadow-mega-pink/20 animate-pulse-glow">
            <span className="text-mega-night-sky font-bold text-sm">M</span>
          </div>
          <span className="text-sm font-medium text-mega-full-moon">MegaETH</span>
        </div>

        {/* Balance */}
        <div className="relative">
          {megaLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 mega-spinner" />
              <span className="text-mega-full-moon/50 text-sm">Loading...</span>
            </div>
          ) : (
            <div className="animate-count">
              <span className="text-2xl font-bold text-mega-moon-white font-mono tracking-tight">
                {formatBalance(megaBalance?.value)}
              </span>
              <span className="text-mega-pink ml-2 text-lg font-medium">ETH</span>
            </div>
          )}
        </div>

        {/* Decorative gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-mega-pink/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );
}
