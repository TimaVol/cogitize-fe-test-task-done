import SwapWidgetCard from "@/04.widgets/swap-widget";

const SwapView = () => {
  return (
    <section className="min-h-dvh bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_36%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="max-w-3xl space-y-3">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-700">Task 1</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Swap widget</h1>
          <p className="text-lg text-slate-600">A polished interface for the exchange flow, ready to grow into the full API-backed version.</p>
        </header>
        <SwapWidgetCard />
      </div>
    </section>
  );
};

export default SwapView;
