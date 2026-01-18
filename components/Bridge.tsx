"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { BalanceDisplay } from "@/components/BalanceDisplay";
import { BridgeForm } from "@/components/BridgeForm";
import { Particles } from "@/components/Particles";

export function Bridge() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">
      {/* Animated particles background */}
      <Particles />

      {/* Gradient orbs */}
      <div className="fixed top-1/4 -left-32 w-64 h-64 bg-mega-cyan/20 rounded-full blur-[100px] animate-pulse" />
      <div className="fixed bottom-1/4 -right-32 w-64 h-64 bg-mega-pink/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-mega-magenta/10 rounded-full blur-[120px]" />

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mega-pink to-mega-magenta flex items-center justify-center shadow-lg shadow-mega-pink/30 animate-float">
                <span className="text-mega-night-sky font-bold text-lg">M</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-mega-mint border-2 border-mega-night-sky" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-mega-moon-white">MegaETH</h1>
              <p className="text-xs text-mega-full-moon/70">Bridge</p>
            </div>
          </div>

          {/* Connect Button / Account */}
          <ConnectButton.Custom>
            {({
              account,
              chain,
              openAccountModal,
              openChainModal,
              openConnectModal,
              mounted,
            }) => {
              const ready = mounted;
              const connected = ready && account && chain;

              return (
                <div
                  {...(!ready && {
                    "aria-hidden": true,
                    style: {
                      opacity: 0,
                      pointerEvents: "none",
                      userSelect: "none",
                    },
                  })}
                >
                  {(() => {
                    if (!connected) {
                      return (
                        <button
                          onClick={openConnectModal}
                          className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold text-mega-night-sky transition-all duration-300"
                        >
                          <span>Connect Wallet</span>
                        </button>
                      );
                    }

                    return (
                      <div className="flex gap-2">
                        <button
                          onClick={openChainModal}
                          className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-sm text-mega-moon-white hover:border-mega-cyan/30 transition-all duration-300"
                        >
                          {chain.hasIcon && chain.iconUrl && (
                            <img
                              src={chain.iconUrl}
                              alt={chain.name}
                              className="w-5 h-5 rounded-full"
                            />
                          )}
                          <span className="hidden sm:inline">{chain.name}</span>
                          <svg className="w-4 h-4 text-mega-full-moon/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={openAccountModal}
                          className="flex items-center gap-2 px-4 py-2.5 glass-card rounded-xl text-sm text-mega-moon-white hover:border-mega-pink/30 transition-all duration-300"
                        >
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-mega-cyan to-mega-pink" />
                          <span>{account.displayName}</span>
                          <svg className="w-4 h-4 text-mega-full-moon/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    );
                  })()}
                </div>
              );
            }}
          </ConnectButton.Custom>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 pt-20 pb-8">
        <div className="w-full max-w-lg animate-fade-in">
          {/* Main Card - Full Width */}
          <div className="gradient-border animate-pulse-glow">
            <div className="glass-card rounded-[22px] p-6 sm:p-8">
              {/* Content */}
              {isConnected ? (
                <div className="stagger-children">
                  {/* Title */}
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-mega-moon-white mb-1">Bridge ETH</h2>
                    <p className="text-mega-full-moon/70 text-sm">Transfer ETH from Ethereum to MegaETH</p>
                  </div>
                  <BalanceDisplay />
                  <BridgeForm />
                </div>
              ) : (
                <div className="text-center py-12 animate-fade-in">
                  {/* Illustration */}
                  <div className="relative w-28 h-28 mx-auto mb-8">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-mega-cyan/20 to-mega-pink/20 animate-pulse" />
                    <div className="absolute inset-3 rounded-full bg-mega-night-sky/80 flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-mega-cyan"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
                        />
                      </svg>
                    </div>
                    {/* Orbiting dots */}
                    <div className="absolute w-3 h-3 rounded-full bg-mega-pink animate-orbit" style={{ top: "50%", left: "50%" }} />
                    <div className="absolute w-2 h-2 rounded-full bg-mega-cyan animate-orbit-reverse" style={{ top: "50%", left: "50%" }} />
                  </div>

                  <h2 className="text-2xl font-bold text-mega-moon-white mb-3">
                    Welcome to MegaETH Bridge
                  </h2>
                  <p className="text-mega-full-moon/70 mb-8 max-w-sm mx-auto">
                    Connect your wallet to bridge ETH from Ethereum Mainnet to MegaETH
                  </p>

                  <ConnectButton.Custom>
                    {({ openConnectModal, mounted }) => (
                      <button
                        onClick={openConnectModal}
                        disabled={!mounted}
                        className="btn-gradient px-10 py-4 rounded-xl text-lg font-semibold text-mega-night-sky transition-all duration-300 hover:shadow-lg hover:shadow-mega-cyan/30"
                      >
                        <span className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                          Connect Wallet
                        </span>
                      </button>
                    )}
                  </ConnectButton.Custom>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-mega-full-moon/50 text-sm">
              Vibes Coding by{" "}
              <span className="text-mega-cyan font-medium">direkturcrypto</span>
            </p>
          </div>
        </div>
      </main>

    </div>
  );
}
