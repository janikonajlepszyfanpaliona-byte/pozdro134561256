'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useOnScreen } from '@/components/useOnScreen';
import { useLanguage } from '@/context/LanguageContext';

interface VideoItem {
  id: number;
  title: string;
  videoId: string;
  creator: string;
  creatorAvatar: string;
  label: string;
  extraLabel?: string;
  subscribers?: string;
  views?: string;
}

const portfolioData: { videos: VideoItem[]; shorts: VideoItem[]; animations: VideoItem[] } = {
  videos: [
    { id: 11, title: '100 WIDZÓW vs 3 PRO BUDOWNICZYCH - Kto Wybuduje Lepsze KRÓLESTWO?', videoId: '-0EwuWwuxK8', creator: 'Napierak', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '265 tys.', views: '215 tys.' },
    { id: 1, title: 'EarthSmp: Miecz Łowcy', videoId: 'ppezf46mLO0', creator: 'EkipaRapy', creatorAvatar: 'https://yt3.googleusercontent.com/Wt6C9J0YOaBHc4sp9WSyOo0PVPSM6d8QaiGXJsVIuzntg1dVxdi105lrRyrN7E8Z_KrRqfM7qg=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '120 tys.', views: '300 tys.' },
    { id: 2, title: 'EarthSmp: PentaKill', videoId: 'undo7xjhy0g', creator: 'EkipaRapy', creatorAvatar: 'https://yt3.googleusercontent.com/Wt6C9J0YOaBHc4sp9WSyOo0PVPSM6d8QaiGXJsVIuzntg1dVxdi105lrRyrN7E8Z_KrRqfM7qg=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '120 tys.', views: '280 tys.' },
    { id: 4, title: 'Minecraft, ale musisz zebrać 1.000.000 BLOKÓW...', videoId: 'g45GnYcsSMk', creator: 'Kubir', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_mv6CpkNEQTdHHApBEnvWIRhpDED7eHLznLbq29y1m7uAw=s88-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '150 tys.', views: '320 tys.' },
    { id: 5, title: 'UKRADŁEM Najlepszego Brainrota w STEAL A BRAINROT ROBLOX w Minecraft...', videoId: 'VI70ICxQBSw', creator: 'Kubir', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_mv6CpkNEQTdHHApBEnvWIRhpDED7eHLznLbq29y1m7uAw=s88-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '150 tys.', views: '250 tys.' },
    { id: 6, title: 'Co Się Nie Zgadza w Tej STRUKTURZE? - REWANŻ', videoId: '5TQ0K1jZPa4', creator: 'Napierak', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '265 tys.', views: '180 tys.' },
    { id: 7, title: 'Co Się Nie Zgadza w Tej STRUKTURZE? - FINAŁ', videoId: '69prsQEV4k0', creator: 'Napierak', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '265 tys.', views: '210 tys.' },
    { id: 8, title: 'NAPIERAK vs EKIPA RAPY - FINAL (minecraft block shuffle)', videoId: 'KNtqrDeXvS0', creator: 'Napierak', creatorAvatar: 'https://yt3.googleusercontent.com/ytc/AIdro_m6Azbdy1x7mjZsh5uQnrKHhF2fTabVe9GvKqIWkb47LNQ=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Filmu', subscribers: '265 tys.', views: '163 tys.' },
  ],
  shorts: [
    { id: 101, title: 'Short #1', videoId: 'uXlVQnsOzz8', creator: 'Meksiak', creatorAvatar: 'https://yt3.googleusercontent.com/YsYhbpJ8j-NLcsl_siLCXHY4fTs86CgCwPF6DTj9RyuHxxMtAEArA_y_gJkc57ILrGhVvOLmGQ=s176-c-k-c0x00ffffff-no-rj-mo', label: 'Montaż Shorts', subscribers: '75 tys.', views: '500 tys.' },
    { id: 102, title: 'Short #2', videoId: 'QVMBBrX5QeY', creator: 'Macmarr', creatorAvatar: 'https://minecraftfaces.com/wp-content/bigfaces/big-steve-face.png', label: 'Montaż Shorts', subscribers: '10 tys.', views: '45 tys.' },
    { id: 103, title: 'MAM JUŻ TEGO DOŚĆ!', videoId: 'NuuVx-oox-g', creator: 'PykMc', creatorAvatar: 'https://yt3.googleusercontent.com/r6puujOcQLh58EPyTGBpLfNTehj9InnM-Q8P-DFSsWGSt6j-lN2Bl6xSf6zfFMSQ_wqVOj05=s900-c-k-c0x00ffffff-no-rj', label: 'Montaż Shorts', subscribers: '7 tys.', views: '110 tys.' },
    { id: 104, title: 'PONAD 10 000 SMOCZYCH ODŁMAKÓW DO ZGARNIĘCIA!', videoId: 'sXqn9AwW1-Y', creator: 'MineStar', creatorAvatar: 'https://minestar.pl/_next/image?url=%2Fimages%2Flogo_main.png&w=3840&q=100', label: 'Montaż Shorts', subscribers: '5 tys.', views: '20 tys.' },
    { id: 105, title: 'Dlaczego większość wysp na skyblocku nadal wygląda tak...', videoId: 'rFxwEZzzSn4', creator: 'Pykmc', creatorAvatar: 'https://yt3.googleusercontent.com/r6puujOcQLh58EPyTGBpLfNTehj9InnM-Q8P-DFSsWGSt6j-lN2Bl6xSf6zfFMSQ_wqVOj05=s160-c-k-c0x00ffffff-no-rj', label: 'Montaż Shorts', subscribers: '6 tys.', views: '37 tys.' },
  ],
  animations: [
    { id: 201, title: 'Animacja Prezentująca Stronę Wikak.eu', videoId: 'gaLwC2PzabU', creator: 'WIKAK', creatorAvatar: 'https://minecraftfaces.com/wp-content/bigfaces/big-steve-face.png', label: '2D Motion', subscribers: '10 tys.', views: '5 tys.' },
  ],
};

type CategoryFilter = 'Videos' | 'Shorts' | '2D Motion';
const categories: CategoryFilter[] = ['Videos', 'Shorts', '2D Motion'];

const cardVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.55, delay: i * 0.07 },
  }),
};

export default function PortfolioPage() {
  const { t } = useLanguage();
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Videos');
  const [ref, isVisible] = useOnScreen(0.05);

  const items = activeCategory === 'Videos'
    ? portfolioData.videos
    : activeCategory === 'Shorts'
      ? portfolioData.shorts
      : portfolioData.animations;

  return (
    <main className="min-h-screen bg-black pt-28 pb-20 relative overflow-hidden">
      <section className="max-w-7xl mx-auto px-4" ref={ref}>
        {/* Back Button */}
        <motion.div className="mb-14" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black bg-white transition-all duration-300"
            style={{ boxShadow: '0 0 20px rgba(255,255,255,0.1)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
          >
            ← {t('footer.home')}
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div className="mb-16 text-center" initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8 }}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}>
            {t('portfolio.label')}
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-5 tracking-tight text-white leading-tight">
            {t('portfolio.pageTitle')}
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div className="flex justify-center gap-2 mb-16 flex-wrap"
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSelectedVideoId(null); }}
                className="px-7 py-2.5 rounded-full font-bold text-sm transition-all duration-300"
                style={{
                  background: active ? '#fff' : 'rgba(255,255,255,0.05)',
                  border: active ? '1px solid #fff' : '1px solid rgba(255,255,255,0.1)',
                  color: active ? '#000' : 'rgba(255,255,255,0.6)',
                  boxShadow: active ? '0 0 30px rgba(255,255,255,0.15)' : 'none',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {items.map((item, index) => {
              const isPlaying = selectedVideoId === item.videoId;
              return (
                <motion.div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl bg-black"
                  style={{
                    border: isPlaying ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
                    boxShadow: isPlaying ? '0 20px 60px rgba(255,255,255,0.1)' : 'none',
                  }}
                  variants={cardVariants}
                  initial="hidden"
                  animate={isVisible ? 'visible' : 'hidden'}
                  custom={index}
                  whileHover={!isPlaying ? { y: -8, borderColor: 'rgba(255,255,255,0.4)', boxShadow: '0 20px 60px rgba(255,255,255,0.1)' } : {}}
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
                          whileHover={{ scale: 1.08 }}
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
                        <img src={item.creatorAvatar} alt={item.creator} className="w-10 h-10 rounded-full object-cover" draggable={false} />
                        <div className="flex flex-col items-start">
                          <span className="text-white font-bold text-sm leading-tight">{item.creator}</span>
                          <div className="flex items-center gap-1.5 mt-0.5 text-[#AAAAAA] text-xs font-medium">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            {item.subscribers || '100 tys.'} subskrybentów
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#AAAAAA] text-xs font-medium self-end mb-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {item.views || '50 tys.'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}
