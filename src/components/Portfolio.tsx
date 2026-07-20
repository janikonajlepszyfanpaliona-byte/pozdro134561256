'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useOnScreen } from './useOnScreen';
import { useLanguage } from '@/context/LanguageContext';
import { avatarUrl } from '@/lib/avatarUrl';

const portfolioItems = [
  {
    id: 1,
    title: '100 Widzów vs 3 Pro Budowniczych - Kto Wybuduje Lepsze Królestwo?',
    category: 'Videos',
    videoId: '-0EwuWwuxK8',
    creator: 'Napierak',
    creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s900-c-k-c0x00ffffff-no-rj',
    label: 'Montaż Filmu',
    subscribers: '265 tys.',
    views: '215 tys.',
  },
  {
    id: 2,
    title: 'W pośrednim filmie na kanale Kubir',
    category: 'Videos',
    videoId: 'VI70ICxQBSw',
    creator: 'Kubir',
    creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_mv6CpkNEQTdHHApBEnvWIRhpDED7eHLznLbq29y1m7uAw=s88-c-k-c0x00ffffff-no-rj',
    label: 'Montaż Filmu',
    subscribers: '150 tys.',
    views: '320 tys.',
  },
  {
    id: 103,
    title: 'MAM JUŻ TEGO DOŚĆ!',
    category: 'Shorts',
    videoId: 'NuuVx-oox-g',
    creator: 'PykMc',
    creatorAvatar: 'https://yt3.googleusercontent.com/r6puujOcQLh58EPyTGBpLfNTehj9InnM-Q8P-DFSsWGSt6j-lN2Bl6xSf6zfFMSQ_wqVOj05=s900-c-k-c0x00ffffff-no-rj',
    label: 'Montaż Shorts',
    subscribers: '89 tys.',
    views: '110 tys.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.1 },
  }),
};

export default function Portfolio() {
  const { t } = useLanguage();
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [ref, isVisible] = useOnScreen(0.1);

  return (
    <section
      id="portfolio"
      className="py-16 md:py-24 px-4 bg-black relative overflow-hidden"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} custom={0}>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-3 tracking-tight text-white leading-tight" dangerouslySetInnerHTML={{ __html: t('portfolio.title') }}></h2>
            <p className="text-gray-500 text-sm md:text-base max-w-md">
              {t('portfolio.subtitle')}
            </p>
          </motion.div>

        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {portfolioItems.map((item, index) => {
            const isPlaying = selectedVideoId === item.videoId;
            return (
              <motion.div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl bg-black"
                style={{
                  border: isPlaying ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isPlaying ? '0 20px 60px rgba(255,255,255,0.1)' : 'none',
                }}
                variants={itemVariants}
                custom={index}
                whileHover={!isPlaying ? { y: -10, borderColor: 'rgba(255,255,255,0.4)', boxShadow: '0 20px 60px rgba(255,255,255,0.1)' } : {}}
              >
                {/* Thumbnail / Inline Player */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                  {isPlaying ? (
                    <>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1&controls=1`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ border: 'none' }}
                      />
                      <button
                        onClick={() => setSelectedVideoId(null)}
                        className="absolute top-2 right-2 z-20 w-7 h-7 rounded-full flex items-center justify-center text-white"
                        style={{ background: 'rgba(0,0,0,0.75)', border: '1px solid rgba(255,255,255,0.2)' }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <button className="absolute inset-0 w-full h-full" onClick={() => setSelectedVideoId(item.videoId)}>
                      <motion.img
                        src={`https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.6 }}
                        loading="lazy"
                        draggable={false}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-16 h-11 bg-[#FF0000] rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                          style={{ boxShadow: '0 4px 15px rgba(255, 0, 0, 0.4)' }}
                        >
                          <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                      </div>
                    </button>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 pt-5 pb-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={avatarUrl(item.creatorAvatar)} alt={item.creator} className="w-10 h-10 rounded-full object-cover" draggable={false} />
                      <div className="flex flex-col items-start">
                        <span className="text-white font-bold text-sm leading-tight">{item.creator}</span>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[#AAAAAA] text-xs font-medium">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                          {item.subscribers} subskrybentów
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#AAAAAA] text-xs font-medium self-end mb-0.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {item.views}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Button */}
        <motion.div 
          className="mt-16 flex justify-center"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} custom={0} whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/portfolio"
              className="px-10 py-4 rounded-full font-bold text-base text-black bg-white inline-flex items-center justify-center gap-3 transition-transform"
              style={{ boxShadow: '0 0 30px rgba(255,255,255,0.15)' }}
            >
              {t('portfolio.btnAll')}
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
