'use client';

import { motion, useMotionValue, useAnimationFrame, useTransform, wrap } from 'framer-motion';
import { useRef } from 'react';
import { useOnScreen } from './useOnScreen';
import { useLanguage } from '@/context/LanguageContext';
import { avatarUrl } from '@/lib/avatarUrl';

const creators = [
  { id: 1, name: 'Kubir', avatar: 'https://yt3.googleusercontent.com/ytc/AIdro_mv6CpkNEQTdHHApBEnvWIRhpDED7eHLznLbq29y1m7uAw=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@Kubirek' },
  { id: 2, name: 'Tobiasz', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsh4Aa3CTGDGhtOMVLgK4aHF4Glz82ArKOA&s', url: 'https://www.youtube.com/@TobiaszGaming' },

  { id: 4, name: 'Zenciak', avatar: 'https://yt3.googleusercontent.com/X1ofEazlVw-rkBo9oq6FcWCkWyNdNOxes1500cxtAO_s-eeRD-bRS3MWFY2Plll_9iTHCgw8=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@ZenciaK' },
  { id: 5, name: 'Krzysimir', avatar: 'https://yt3.googleusercontent.com/ytc/AIdro_mSfUbXl3yYSnFhJxWvS7lim5dBilK8OrbEz4Qx5Kd4sSw=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@krzysimir92' },
  { id: 6, name: 'Kabylekl', avatar: 'https://yt3.ggpht.com/4LLzkuHeDHEI3YEvZKNHQ-dQ1bOG-xz3qRhxY9ifpXqzFk3D74I2A3LHXqMgjJKyVaXP6_1YRpD6xx4=s168-c-fcrop64=1,09310000f6ceffff-nd-v1', url: 'https://www.youtube.com/@A5B1SS' },
  { id: 7, name: 'Wytoh', avatar: 'https://yt3.googleusercontent.com/C25it1uQvot_VTYJuKWPd7uK5d-FlVs2pampQz3I-fHXAuIlxBR1N_cbZ_ntjAghgY87Kg9REQ=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@wytoh1' },
  { id: 8, name: 'Froxy', avatar: 'https://yt3.googleusercontent.com/_967C0R1kfdSKvGnlvoslKDGtdQ2gHZicr7XbEvb4GY5ZGhEwk4nS0zd_Y83GzMhq64clN0Gfw=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@FroxyPL' },
  { id: 9, name: 'e__s', avatar: 'https://yt3.googleusercontent.com/N0NFM8LCmHccsvk5D5NCv5viS3mvcNuJ0o9bqSeJ5jtZ8pFCVUnH32Dxrg7l79Z69t5N5ezvNHw=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@e__s0' },
  { id: 10, name: 'Raxenik', avatar: 'https://yt3.googleusercontent.com/QONFseLeWs9YCMl6fAm90dIRytKJYHFK_zMjI8wpWE3RU9iNNYPxsM4bipp1DVxsvqXR9tdkUJ8=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@xRaxenikk' },
  { id: 11, name: 'Trombapowietrzna', avatar: 'https://yt3.googleusercontent.com/dDrE3oaIv5n351MOhypLD1CUK1uaDc7NHnDgMSZYxmxF0TuRE2Ybeye9IfGZZN1HTxJB37sWhw=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@TrombaPowietrzna' },
  { id: 12, name: 'Meksiak', avatar: 'https://yt3.googleusercontent.com/YsYhbpJ8j-NLcsl_siLCXHY4fTs86CgCwPF6DTj9RyuHxxMtAEArA_y_gJkc57ILrGhVvOLmGQ=s176-c-k-c0x00ffffff-no-rj-mo', url: 'https://www.youtube.com/@Meksiak_' },
  { id: 13, name: 'RapyGG', avatar: 'https://yt3.googleusercontent.com/Wt6C9J0YOaBHc4sp9WSyOo0PVPSM6d8QaiGXJsVIuzntg1dVxdi105lrRyrN7E8Z_KrRqfM7qg=s900-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@RAPY_PL' },
  { id: 14, name: 'Belmondo257', avatar: 'https://yt3.googleusercontent.com/GTEqOGnlCbjmWtUTHXS9imHd9IRhWJ0iMnUc7zX2fcdWGj-h-YYZj6FHTy81zcUdd_0AscS4Dw=s160-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@belmondo25777' },
  { id: 15, name: 'Czarek Sanchez', avatar: 'https://yt3.googleusercontent.com/8CcsGeMfW26hwhGdRSTI-q6KdAGqEYGV7xJg_sJs9e3w2jrdi4Qb5NJ9gfn9J5NYqy_cDAgn=s160-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@czareksanchez' },
  { id: 16, name: 'Dranhis', avatar: 'https://yt3.googleusercontent.com/ytc/AIdro_lQx5r-VkrZSKKajkiIH6WIYLhilULYr6VEi0xfd5FB5b0=s160-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@Dranhis' },
  { id: 17, name: 'e__s', avatar: 'https://yt3.googleusercontent.com/g0XFfZ7YJuVvEtD7Mn6hFpEmEjnFwKiB3gpQaPiwoPfTHsKiOa6IsvmqSaKV_qEkIp7i6ZSF=s160-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@e__sPLUS' },
  {
    id: 18, name: 'Napierak', avatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s160-c-k-c0x00ffffff-no-rj', url: 'https://www.youtube.com/@Napierak'
  },
];

const rowBase = [...creators];
const row1 = [...rowBase, ...rowBase, ...rowBase];

function CreatorCard({ creator }: { creator: typeof creators[0] }) {
  return (
    <a
      href={creator.url}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="group flex flex-col items-center justify-center gap-4 flex-shrink-0 transition-transform duration-300 select-none"
      style={{
        width: '140px', // Exact fixed width
      }}
    >
      <div className="relative flex-shrink-0">
        <img
          src={avatarUrl(creator.avatar)}
          alt={creator.name}
          loading="lazy"
          draggable={false}
          className="w-24 h-24 rounded-3xl object-cover transition-transform duration-300 group-hover:-translate-y-2"
          style={{ 
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            background: '#1a1a1a' 
          }}
        />
      </div>
      <span className="text-[#888888] text-xs font-black tracking-widest uppercase group-hover:text-[#3EA6FF] transition-colors duration-300 text-center truncate w-full px-2">
        {creator.name}
      </span>
    </a>
  );
}

function MarqueeRow({ items, direction = 'left', duration = 40 }: { items: typeof creators; direction?: 'left' | 'right'; duration?: number }) {
  const baseX = useMotionValue(0);
  const CARD_WIDTH = 172; // 140px width + 32px gap (gap-8)
  const segmentWidth = (items.length / 3) * CARD_WIDTH;

  const isDraggingRef = useRef(false);

  // Velocity configuration
  const baseVelocity = direction === 'left' ? -1 : 1;
  const speedMultiplier = 100 / duration;

  useAnimationFrame((t, delta) => {
    if (isDraggingRef.current) return;
    const moveBy = baseVelocity * speedMultiplier * (delta / 16);
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-segmentWidth, 0, v)}px`);

  return (
    <div
      className="overflow-hidden py-1.5 touch-pan-y"
      onClickCapture={(e) => {
        if (isDraggingRef.current) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      <motion.div
        className="flex gap-8 w-max will-change-transform cursor-grab active:cursor-grabbing"
        style={{ x }}
        onPanStart={() => { isDraggingRef.current = true; }}
        onPan={(e, info) => {
          baseX.set(baseX.get() + info.delta.x);
        }}
        onPanEnd={() => {
          // Delay resetting dragging state to allow onClickCapture to intercept
          setTimeout(() => { isDraggingRef.current = false; }, 50);
        }}
      >
        {items.map((c, i) => (
          <div key={`${c.id}-${i}`} className="pointer-events-auto">
            <CreatorCard creator={c} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function CreatorsCarousel() {
  const { t } = useLanguage();
  const [ref, isVisible] = useOnScreen(0.1);

  return (
    <section
      id="creators-carousel"
      className="relative py-16 md:py-24 bg-black border-t overflow-hidden"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      ref={ref}
    >


      {/* Header */}
      <motion.div
        className="text-center mb-14 px-4"
        initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
        animate={isVisible ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#ffffff' }}
        >
          Współprace
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
          {t('carousel.title')}
        </h2>
      </motion.div>

      {/* Rows with edge fades */}
      <motion.div
        className="relative pt-6 pb-2"
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : {}}
        transition={{ delay: 0.25, duration: 0.8 }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, black, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, black, transparent)' }} />
        <MarqueeRow items={row1} direction="left" duration={90} />
      </motion.div>
    </section>
  );
}
