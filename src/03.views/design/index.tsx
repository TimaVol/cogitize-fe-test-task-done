"use client";

import { motion } from "framer-motion";

const DesignView = () => {
  return (
    <section className="min-h-dvh bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.12),_transparent_30%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="max-w-3xl space-y-3">
          <p className="text-sm uppercase tracking-[0.32em] text-violet-700">Task 2</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Animated design showcase</h1>
          <p className="text-lg text-slate-600">A lightweight, motion-driven landing section with polished cards and gentle transitions.</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Section 1", text: "Soft gradients, layered shadows, and entry animations make the page feel alive." },
            { title: "Section 2", text: "Cards slide in with staggered timing to guide the user’s attention through the layout." },
            { title: "Section 3", text: "The accent panel highlights the most important CTA while staying visually balanced." },
          ].map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.10)] backdrop-blur"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-violet-700">{item.title}</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-3 text-slate-600">{item.text}</p>
            </motion.article>
          ))}
        </div>

        <motion.aside
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.18 }}
          className="rounded-[32px] border border-sky-200 bg-slate-950 p-6 text-slate-100 shadow-[0_24px_80px_rgba(15,23,42,0.18)]"
        >
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300">Accent block</p>
          <h2 className="mt-3 text-2xl font-semibold">Motion-first layout</h2>
          <p className="mt-3 max-w-2xl text-slate-300">This highlighted panel demonstrates a stronger visual hierarchy and keeps the design aligned with the animated reference in the assignment.</p>
        </motion.aside>
      </div>
    </section>
  );
};

export default DesignView;
