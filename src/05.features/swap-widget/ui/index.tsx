"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import type { TokenAsset } from "@/06.entities/token";

const defaultAssets: TokenAsset[] = [
  { id: 1, symbol: "USDT", name: "Tether", assetImage: "🪙" },
  { id: 2, symbol: "BTC", name: "Bitcoin", assetImage: "₿" },
  { id: 3, symbol: "ETH", name: "Ethereum", assetImage: "Ξ" },
];

const SwapWidget = () => {
  const [fromAsset, setFromAsset] = useState<TokenAsset>(defaultAssets[0]);
  const [toAsset, setToAsset] = useState<TokenAsset>(defaultAssets[1]);
  const [fromAmount, setFromAmount] = useState("1");
  const [toAmount, setToAmount] = useState("0.00003");

  const rate = useMemo(() => {
    const base = fromAsset.symbol === "USDT" ? 1 : 0.00003;
    const target = toAsset.symbol === "BTC" ? 0.00003 : 1;
    return Number(base) * Number(target) || 1;
  }, [fromAsset, toAsset]);

  const handleFromChange = (value: string) => {
    setFromAmount(value);
    const nextValue = (Number(value) * rate).toFixed(6);
    setToAmount(Number.isFinite(Number(nextValue)) ? nextValue : "0");
  };

  const handleToChange = (value: string) => {
    setToAmount(value);
    const nextValue = (Number(value) / rate).toFixed(6);
    setFromAmount(Number.isFinite(Number(nextValue)) ? nextValue : "0");
  };

  const handleSwap = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.10)] backdrop-blur"
    >
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Swap widget</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Fast crypto exchange</h2>
          <p className="mt-2 text-slate-600">A compact preview of the swap flow with animated cards and live rate feedback.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-slate-500">You send</span>
            <div className="flex items-center gap-3">
              <select
                value={fromAsset.id}
                onChange={(event) => {
                  const next = defaultAssets.find((asset) => asset.id === Number(event.target.value));
                  if (next) setFromAsset(next);
                }}
                className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
              >
                {defaultAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>{asset.symbol} — {asset.name}</option>
                ))}
              </select>
              <input
                type="number"
                value={fromAmount}
                onChange={(event) => handleFromChange(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-right text-slate-950"
              />
            </div>
          </label>

          <button
            type="button"
            onClick={handleSwap}
            className="rounded-full border border-sky-200 bg-sky-50 px-4 py-3 text-sky-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-100"
          >
            ⇄ Swap
          </button>

          <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <span className="mb-2 block text-xs uppercase tracking-[0.24em] text-slate-500">You receive</span>
            <div className="flex items-center gap-3">
              <select
                value={toAsset.id}
                onChange={(event) => {
                  const next = defaultAssets.find((asset) => asset.id === Number(event.target.value));
                  if (next) setToAsset(next);
                }}
                className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-slate-900"
              >
                {defaultAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>{asset.symbol} — {asset.name}</option>
                ))}
              </select>
              <input
                type="number"
                value={toAmount}
                onChange={(event) => handleToChange(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-right text-slate-950"
              />
            </div>
          </label>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          Estimated rate: 1 {fromAsset.symbol} ≈ {rate.toFixed(6)} {toAsset.symbol}
        </motion.div>

        <button
          type="button"
          className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Confirm swap
        </button>
      </div>
    </motion.section>
  );
};

export default SwapWidget;
