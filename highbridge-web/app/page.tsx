"use client";
import { motion } from "framer-motion";
import { CaseCard } from "../components/CaseCard";
import { StrategyMatrix } from "../components/Matrix";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-hb-black selection:bg-hb-green/30">
      <main>
        {/* HERO */}
        <section className="h-screen flex items-center bg-hb-black text-white px-6">
          <div className="max-w-6xl mx-auto w-full">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter"
            >
              地域課題に、<br />
              <span className="text-hb-green italic">若い問いを。</span>
            </motion.h1>
          </div>
        </section>

        {/* STRATEGY */}
        <section className="py-32 bg-hb-gray bg-grid-pattern bg-[size:30px_30px]">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-hb-green font-bold tracking-[0.2em] text-sm">STRATEGY</span>
              <h2 className="text-4xl font-bold mt-4 mb-8">「第2領域」への徹底介入</h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                経営陣が重要性を認識しながらも、緊急性の波に押され後回しにされている空白地帯。<br />
                HighBridgeはここに高校生の「問い」を翻訳して投げ込みます。
              </p>
            </div>
            <StrategyMatrix />
          </div>
        </section>

        {/* WORKS */}
        <section className="py-32">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-16">Case Studies</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <CaseCard 
                id="01"
                title="廃棄小型家電の市場ポテンシャル算出"
                client="有限会社金村商店 様"
                description="フェルミ推定を用いた市場規模の定量化により、新規事業参入の論理的根拠を提示。"
              />
              <div className="border border-dashed border-neutral-300 rounded-sm flex items-center justify-center text-neutral-400 min-h-[300px]">
                Under Project...
              </div>
              <div className="border border-dashed border-neutral-300 rounded-sm flex items-center justify-center text-neutral-400 min-h-[300px]">
                Under Project...
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}