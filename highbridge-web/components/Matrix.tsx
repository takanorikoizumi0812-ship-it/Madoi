"use client";
import { motion } from "framer-motion";

export const StrategyMatrix = () => {
  return (
    <div className="grid grid-cols-2 gap-2 bg-neutral-200 border border-neutral-200 p-2 rounded-lg shadow-2xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="aspect-square bg-white p-6 flex flex-col justify-center border-2 border-hb-green relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-2 bg-hb-green text-hb-black text-[10px] font-bold">FOCUS</div>
        <p className="text-xs font-bold text-hb-green mb-2">QUADRANT II</p>
        <h4 className="text-lg font-bold leading-tight">重要だが<br />緊急ではない</h4>
        <p className="text-[10px] mt-4 text-neutral-400">Strategic Opportunity Area</p>
      </motion.div>
      <div className="aspect-square bg-neutral-50/50 p-6 flex items-center justify-center opacity-30">
        <p className="text-sm font-medium">重要かつ緊急</p>
      </div>
      <div className="aspect-square bg-neutral-50/50 p-6 flex items-center justify-center opacity-30">
        <p className="text-sm font-medium">緊急だが重要ではない</p>
      </div>
      <div className="aspect-square bg-neutral-50/50 p-6 flex items-center justify-center opacity-30">
        <p className="text-sm font-medium">重要でも緊急でもない</p>
      </div>
    </div>
  );
};