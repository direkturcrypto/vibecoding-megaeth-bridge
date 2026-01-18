"use client";

import { useEffect, useState } from "react";

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  status: "pending" | "success" | "error";
  txHash?: string;
  errorMessage?: string;
}

export function TransactionModal({
  isOpen,
  onClose,
  status,
  txHash,
  errorMessage,
}: TransactionModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-mega-night-sky/80 backdrop-blur-md"
        onClick={status !== "pending" ? onClose : undefined}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-md transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="relative overflow-hidden rounded-3xl bg-mega-night-sky border border-mega-full-moon/10 shadow-2xl">
          {/* Gradient border glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-mega-cyan/20 via-mega-pink/20 to-mega-peach/20 blur-xl opacity-50" />

          <div className="relative p-8">
            {/* Pending State */}
            {status === "pending" && (
              <div className="text-center animate-fade-in">
                {/* Animated spinner */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-mega-full-moon/10" />
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-mega-cyan animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-mega-pink animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
                  <div className="absolute inset-4 rounded-full bg-mega-night-sky flex items-center justify-center">
                    <svg className="w-6 h-6 text-mega-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-mega-moon-white mb-2">
                  Transaction Pending
                </h3>
                <p className="text-mega-full-moon">
                  Please confirm the transaction in your wallet...
                </p>

                {/* Animated dots */}
                <div className="flex justify-center gap-1 mt-4">
                  <div className="w-2 h-2 rounded-full bg-mega-cyan animate-bounce" style={{ animationDelay: "0s" }} />
                  <div className="w-2 h-2 rounded-full bg-mega-pink animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <div className="w-2 h-2 rounded-full bg-mega-peach animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            )}

            {/* Success State */}
            {status === "success" && (
              <div className="text-center animate-fade-in">
                {/* Success icon with animation */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-mega-mint/20 animate-ping" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-mega-mint to-mega-teal flex items-center justify-center shadow-lg shadow-mega-mint/30">
                    <svg className="w-10 h-10 text-mega-night-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                        className="animate-checkmark"
                      />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-mega-moon-white mb-2">
                  Transaction Submitted!
                </h3>
                <p className="text-mega-full-moon mb-4">
                  Your ETH will arrive on MegaETH within
                </p>

                {/* Time estimate badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mega-mint/10 border border-mega-mint/30 mb-6">
                  <svg className="w-4 h-4 text-mega-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-mega-mint font-semibold">10-30 minutes</span>
                </div>

                {/* Transaction link */}
                {txHash && (
                  <a
                    href={`https://etherscan.io/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-mega-cyan hover:text-mega-pink transition-colors group"
                  >
                    <span className="font-mono text-sm">
                      {txHash.slice(0, 10)}...{txHash.slice(-8)}
                    </span>
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}

                <button
                  onClick={onClose}
                  className="w-full mt-6 py-3 rounded-xl font-semibold text-mega-night-sky bg-gradient-to-r from-mega-mint to-mega-teal hover:shadow-lg hover:shadow-mega-mint/30 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Done
                </button>
              </div>
            )}

            {/* Error State */}
            {status === "error" && (
              <div className="text-center animate-fade-in">
                {/* Error icon */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-mega-coral/20 animate-pulse" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-mega-coral to-mega-pink flex items-center justify-center shadow-lg shadow-mega-coral/30">
                    <svg className="w-10 h-10 text-mega-night-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-mega-moon-white mb-2">
                  Transaction Failed
                </h3>
                <p className="text-mega-full-moon mb-4">
                  {errorMessage || "An error occurred while processing your transaction."}
                </p>

                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-xl font-semibold text-mega-moon-white bg-mega-full-moon/10 border border-mega-full-moon/20 hover:bg-mega-full-moon/20 transition-all duration-300"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
