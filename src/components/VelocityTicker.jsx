import React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue
} from 'motion/react';

export default function VelocityTicker({ items, baseVelocity = 2 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  useAnimationFrame((t, delta) => {
    let moveBy = baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) {
      moveBy += vf * moveBy;
    } else {
      moveBy += vf * moveBy;
    }
    let current = baseX.get() - moveBy;
    if (current <= -50) {
      current = 0;
    }
    baseX.set(current);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-[#C79A7E]/30 bg-[#1B070B] py-3 text-[#F5EFE8] select-none">
      <motion.div style={{ x }} className="flex gap-8 items-center font-mono text-xs uppercase tracking-[0.25em] text-[#CEBBB1]">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <span key={idx} className="flex items-center gap-6">
            <span className="text-[#C79A7E]">✦</span>
            <span className="hover:text-[#F5EFE8] transition-colors">{item}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
