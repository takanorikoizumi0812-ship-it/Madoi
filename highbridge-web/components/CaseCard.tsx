"use client";
import { motion } from "framer-motion";

export const CaseCard = ({ id, title, client, description }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="group bg-white border border-neutral-200 p-8 flex flex-col justify-between hover:border-hb-green transition-all duration-500 h-full"
  >
    <div>
      <span className="text-neutral-200 font-mono text-4xl block mb-6">{id}</span>
      <h3 className="text-xl font-bold mb-2 group-hover:text-hb-green transition-colors">{title}</h3>
      <p className="text-sm text-hb-green font-medium mb-4">{client}</p>
      <p className="text-sm text-neutral-500 leading-relaxed">{description}</p>
    </div>
    <div className="mt-8 pt-6 border-t border-neutral-100 opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="text-xs font-bold tracking-widest">VIEW ANALYSIS →</span>
    </div>
  </motion.div>
);