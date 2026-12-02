import { useEffect, useRef, useState } from 'react';
import {
    Camera,
    ChevronLeft,
    ChevronRight,
    Layers,
    Maximize2,
    Palette,
    Pause,
    Play,
    Sparkles,
    X,
} from 'lucide-react';
import ChapterBanner from '../components/ChapterBanner';
import ToolBadge from '../components/ToolBadge';

const AUTO_SWAP_MS = 4000;

/* ------------------------------------------------------------------
   EDIT YOUR IMAGE FILENAMES HERE (place files inside /public/images/)
   ------------------------------------------------------------------ */
const MEDIA_ITEMS = [
    {
        id: 'poster-01',
        category: 'Posters',
        code: 'MEDIA // 01',
        title: 'UTeM Taekwondo Tournament Poster',
        subtitle: 'Blank-Canvas Athletic Typography',
        year: '2026',
        src: '/images/poster-1.jpg',
        caption:
            'Crafted from scratch in Canva with bold contrast and 3-second mobile scannability for tournament announcements.',
        tools: ['Canva', 'Typography', 'Print & Social'],
    },
    {
        id: 'poster-02',
        category: 'Posters',
        code: 'MEDIA // 02',
        title: 'Club Recruitment & Event Flyer',
        subtitle: 'High-Contrast Social & Print Layout',
        year: '2026',
        src: '/images/poster-2.jpg',
        caption:
            'Structured visual hierarchy keeping dates, venues, and registration actions clear on both Instagram feeds and print boards.',
        tools: ['Canva', 'Visual Hierarchy', 'Print & Social'],
    },
    {
        id: 'medal-2d',
        category: '3D Concepts',
        code: 'MEDIA // 03',
        title: 'Championship Medal — 2D Vector Base',
        subtitle: 'Manual Layout Draft in Canva',
        year: '2026',
        src: '/images/medal-canva-draft.jpg',
        caption:
            'Exact emblem geometry, typography spacing, and border proportions drafted manually before 3D visualization.',
        tools: ['Canva', 'Visual Hierarchy'],
    },
    {
        id: 'medal-3d',
        category: '3D Concepts',
        code: 'MEDIA // 04',
        title: 'Championship Medal — 3D Bas-Relief Render',
        subtitle: 'Human-AI Co-Creation (Canva + Gemini AI)',
        year: '2026',
        src: '/images/medal-ai-3d.jpg',
        caption:
            'Metallic 3D bas-relief concept generated from the 2D draft to help club committees preview physical finishes before production.',
        tools: ['Canva', 'Gemini AI', 'HAI Workflow'],
    },
    {
        id: 'dslr-01',
        category: 'Photography',
        code: 'MEDIA // 05',
        title: 'Matside Action & Event Coverage',
        subtitle: 'Nikon DSLR Photography',
        year: '2026',
        src: '/images/dslr-1.jpg',
        caption:
            'Candid tournament and club moments captured on a Nikon DSLR for event recaps and promotional layouts.',
        tools: ['Nikon DSLR', 'Visual Hierarchy'],
    },
];

/* Paired sets for the auto-swapping showcase cards below */
const SERIES_CARDS = [
    {
        id: 'series-posters',
        badge: 'AUTO-SWAP • POSTERS',
        icon: Palette,
        title: 'UTeM Taekwondo Club Posters',
        desc: 'Original event flyers and recruitment posters built from a blank canvas for crisp legibility on mobile screens.',
        tools: ['Canva', 'Typography'],
        slides: [
            {
                src: '/images/poster-1.jpg',
                label: 'Poster 01',
                caption: 'Blank-canvas promotional poster structured for instant mobile legibility.',
            },
            {
                src: '/images/poster-2.jpg',
                label: 'Poster 02',
                caption: 'High-contrast tournament flyer exported for print and Instagram.',
            },
        ],
    },
    {
        id: 'series-medals',
        badge: 'AUTO-SWAP • 2D → 3D',
        icon: Layers,
        title: '2D Draft to 3D Medal Lab',
        desc: 'Watch the workflow swap between the flat Canva vector draft and the final metallic 3D bas-relief render.',
        tools: ['Canva', 'Gemini AI'],
        slides: [
            {
                src: '/images/medal-canva-draft.jpg',
                label: '2D Canva Draft',
                caption: 'Manual 2D medal layout drafted in Canva prior to 3D rendering.',
            },
            {
                src: '/images/medal-ai-3d.jpg',
                label: '3D Metallic Render',
                caption: 'Metallic 3D bas-relief visualization generated from the 2D base.',
            },
        ],
    },
    {
        id: 'series-photo',
        badge: 'CLUB ARCHIVE • DSLR',
        icon: Camera,
        title: 'Apparel & Matside Captures',
        desc: 'Club jerseys, windbreaker concepts, and Nikon DSLR photography supporting UTeM Taekwondo and KTJ events.',
        tools: ['Nikon DSLR', 'Canva'],
        slides: [
            {
                src: '/images/dslr-1.jpg',
                label: 'Matside Shot',
                caption: 'Candid Nikon DSLR action photography captured at club tournaments.',
            },
            {
                src: '/images/dslr-2.jpg',
                label: 'Event Feature',
                caption: 'Promotional graphic paired with club photography.',
            },
        ],
    },
];

const CATEGORIES = ['All', 'Posters', '3D Concepts', 'Photography'];

function AutoSwapSeriesCard({ series, missingImages, onMarkMissing, onOpenLightbox }) {
    const [slideIdx, setSlideIdx] = useState(0);
    const Icon = series.icon;

    // Keeps swapping continuously (never pauses on hover)
    useEffect(() => {
        if (series.slides.length <= 1) return;
        const timer = setInterval(() => {
            setSlideIdx((prev) => (prev + 1) % series.slides.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [series.slides.length]);

    const current = series.slides[slideIdx] || series.slides[0];

    const openSeriesLightbox = () => {
        const formattedSlides = series.slides.map((s) => ({
            src: s.src,
            title: `${series.title} — ${s.label}`,
            caption: s.caption || series.desc,
        }));
        onOpenLightbox(formattedSlides, slideIdx);
    };

    return (
        <article className="group rounded-2xl bg-white border-2 border-[#00A19C]/25 hover:border-[#00A19C] overflow-hidden shadow-[0_12px_30px_-16px_rgba(0,107,104,0.22)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
            {/* Auto-Swapping Image Frame */}
            <div
                onClick={openSeriesLightbox}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openSeriesLightbox();
                    }
                }}
                className="relative aspect-[4/3] w-full bg-[#E8F7F6] overflow-hidden cursor-pointer border-b border-[#00A19C]/20"
            >
                {series.slides.map((slide, idx) => {
                    const isVisible = idx === slideIdx;
                    if (missingImages[slide.src]) return null;
                    return (
                        <img
                            key={slide.src}
                            src={slide.src}
                            alt={`${series.title} — ${slide.label}`}
                            onError={() => onMarkMissing(slide.src)}
                            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${isVisible
                                ? 'opacity-100 scale-100'
                                : 'opacity-0 scale-105 pointer-events-none'
                                }`}
                        />
                    );
                })}

                {missingImages[current.src] && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#006B68]">
                        <Icon size={28} className="text-[#00A19C] mb-2" />
                        <span className="text-xs font-bold">{current.label}</span>
                        <span className="text-[11px] opacity-75 mt-1">{current.src}</span>
                    </div>
                )}

                {/* Top-Left Live Label Pill */}
                <span className="absolute top-3 left-3 rounded-full bg-white/95 text-[#004F4D] border border-[#00A19C]/40 px-3 py-1 text-[10px] font-bold shadow-xs">
                    {current.label}
                </span>

                {/* Top-Right Expand Cue */}
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#00A19C] border border-[#00A19C]/30 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={13} />
                </span>

                {/* Bottom Slide Dots */}
                {series.slides.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 border border-[#00A19C]/25">
                        {series.slides.map((slide, idx) => (
                            <button
                                key={slide.label}
                                type="button"
                                aria-label={`Show ${slide.label}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSlideIdx(idx);
                                }}
                                className={`h-2 rounded-full transition-all cursor-pointer ${idx === slideIdx
                                    ? 'w-5 bg-[#00A19C]'
                                    : 'w-2 bg-[#00A19C]/30 hover:bg-[#00A19C]/60'
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00A19C]">
                        <Icon size={12} />
                        <span>{series.badge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#004F4D] leading-snug">
                        {series.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#006B68] leading-relaxed">
                        {series.desc}
                    </p>
                </div>

                <div className="pt-3 border-t border-[#00A19C]/15 flex flex-wrap gap-1.5">
                    {series.tools.map((tool) => (
                        <ToolBadge key={tool} label={tool} variant="light" />
                    ))}
                </div>
            </div>
        </article>
    );
}

export default function Media() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [missingImages, setMissingImages] = useState({});
    // lightbox: { items: [{ src, title, caption }], index: number } | null
    const [lightbox, setLightbox] = useState(null);
    const dragStartX = useRef(null);

    const filteredItems =
        activeCategory === 'All'
            ? MEDIA_ITEMS
            : MEDIA_ITEMS.filter((item) => item.category === activeCategory);

    const safeIndex = activeIndex < filteredItems.length ? activeIndex : 0;
    const activeItem = filteredItems[safeIndex] || MEDIA_ITEMS[0];

    // Auto-swap main showcase continuously (never pauses on hover)
    useEffect(() => {
        if (!isPlaying || lightbox || filteredItems.length <= 1) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % filteredItems.length);
        }, AUTO_SWAP_MS);
        return () => clearInterval(timer);
    }, [isPlaying, lightbox, filteredItems.length]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setActiveIndex(0);
    };

    const stepSlide = (dir) => {
        setActiveIndex(
            (prev) => (prev + dir + filteredItems.length) % filteredItems.length
        );
    };

    const openHeroLightbox = () => {
        const items = filteredItems.map((item) => ({
            src: item.src,
            title: item.title,
            caption: item.caption,
        }));
        setLightbox({ items, index: safeIndex });
    };

    const stepLightbox = (dir) => {
        setLightbox((prev) => {
            if (!prev || prev.items.length <= 1) return prev;
            return {
                ...prev,
                index: (prev.index + dir + prev.items.length) % prev.items.length,
            };
        });
    };

    // Manual swipe / drag handlers for lightbox
    const handlePointerStart = (clientX) => {
        dragStartX.current = clientX;
    };

    const handlePointerEnd = (clientX) => {
        if (dragStartX.current === null) return;
        const delta = clientX - dragStartX.current;
        dragStartX.current = null;
        if (Math.abs(delta) > 45) {
            stepLightbox(delta < 0 ? 1 : -1);
        }
    };

    const markMissing = (src) => {
        setMissingImages((prev) => ({ ...prev, [src]: true }));
    };

    // Keyboard controls inside fullscreen lightbox
    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setLightbox(null);
            if (e.key === 'ArrowRight') stepLightbox(1);
            if (e.key === 'ArrowLeft') stepLightbox(-1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightbox]);

    const currentLightboxItem = lightbox ? lightbox.items[lightbox.index] : null;

    return (
        <div className="w-full bg-white text-[#004F4D]">
            {/* ================================================================
          SECTOR 05 EDITORIAL BANNER
      ================================================================ */}
            <ChapterBanner
                sectorNumber="05"
                sectorTag="Visual archive"
                title={
                    <>
                        Posters, 3D medals
                        <br />
                        &amp; club{' '}
                        <span className="font-serif-editorial text-snow font-normal pr-1">
                            visuals.
                        </span>
                    </>
                }
                description="A curated gallery of UTeM Taekwondo Club posters, 2D-to-3D medal concepts, and Nikon DSLR photography—auto-playing in a clean studio showcase."
                topRight={
                    <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#006B68] border border-[#00A19C]">
                        <Sparkles size={13} className="text-[#00A19C]" />
                        <span>{MEDIA_ITEMS.length} Curated Pieces</span>
                    </div>
                }
                pills={CATEGORIES.map((cat, idx) => ({
                    num: `5.${idx + 1}`,
                    label: cat,
                    active: activeCategory === cat,
                    onClick: () => handleCategoryChange(cat),
                }))}
            />

            {/* ================================================================
          BAND 01: AUTO-SWAPPING FEATURED STUDIO SHOWCASE
      ================================================================ */}
            <section className="layer-carbon py-14 sm:py-16">
                <div className="max-w-6xl mx-auto px-6 space-y-8">
                    {/* Header & Playback Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div className="space-y-1">
                            <div className="section-label">01 / Live Auto-Showcase</div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-[#004F4D]">
                                Featured <span className="text-[#00A19C]">Visual Reel</span>
                            </h2>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setIsPlaying((prev) => !prev)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7F6] border border-[#00A19C]/40 px-4 py-2 text-xs font-bold text-[#006B68] hover:bg-[#00A19C] hover:text-white transition-colors cursor-pointer"
                            >
                                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                                <span>{isPlaying ? 'Auto-Swap On' : 'Paused'}</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => stepSlide(-1)}
                                aria-label="Previous visual"
                                className="w-9 h-9 rounded-full bg-white border border-[#00A19C]/40 text-[#006B68] hover:bg-[#00A19C] hover:text-white grid place-items-center transition-colors cursor-pointer"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            <button
                                type="button"
                                onClick={() => stepSlide(1)}
                                aria-label="Next visual"
                                className="w-9 h-9 rounded-full bg-white border border-[#00A19C]/40 text-[#006B68] hover:bg-[#00A19C] hover:text-white grid place-items-center transition-colors cursor-pointer"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Main Split Showcase Card */}
                    <div className="rounded-3xl bg-white border-2 border-[#00A19C]/35 shadow-[0_20px_50px_-24px_rgba(0,107,104,0.28)] overflow-hidden">
                        <div className="grid lg:grid-cols-12 items-stretch">
                            {/* LEFT: AUTO-SWAPPING IMAGE STAGE (NEVER PAUSES ON HOVER) */}
                            <div
                                onClick={openHeroLightbox}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        openHeroLightbox();
                                    }
                                }}
                                className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] bg-[#F2FAFA] overflow-hidden cursor-pointer group border-b lg:border-b-0 lg:border-r border-[#00A19C]/20"
                            >
                                {filteredItems.map((item, idx) => {
                                    const isCurrent = idx === safeIndex;
                                    if (missingImages[item.src]) return null;
                                    return (
                                        <img
                                            key={item.id}
                                            src={item.src}
                                            alt={item.title}
                                            onError={() => markMissing(item.src)}
                                            className={`absolute inset-0 w-full h-full object-contain p-4 sm:p-6 transition-all duration-700 ease-out ${isCurrent
                                                ? 'opacity-100 scale-100'
                                                : 'opacity-0 scale-95 pointer-events-none'
                                                }`}
                                        />
                                    );
                                })}

                                {missingImages[activeItem.src] && (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-[#006B68]">
                                        <Palette size={32} className="text-[#00A19C] mb-2" />
                                        <div className="text-sm font-bold">{activeItem.title}</div>
                                        <div className="text-xs opacity-75 mt-1">
                                            Add image at {activeItem.src}
                                        </div>
                                    </div>
                                )}

                                {/* Slide Counter Badge */}
                                <span className="absolute top-4 left-4 rounded-full bg-white/95 border border-[#00A19C]/35 px-3 py-1 text-xs font-bold text-[#004F4D] shadow-xs">
                                    0{safeIndex + 1} / 0{filteredItems.length}
                                </span>

                                {/* Hover Fullscreen Hint */}
                                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#00A19C] text-white px-3.5 py-1.5 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                                    <Maximize2 size={12} />
                                    <span>Click to Slide Fullscreen</span>
                                </span>
                            </div>

                            {/* RIGHT: CLEAN EDITORIAL DETAILS */}
                            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="rounded-full bg-[#E8F7F6] border border-[#00A19C]/35 px-3 py-1 text-[11px] font-bold text-[#006B68]">
                                            {activeItem.code} • {activeItem.category}
                                        </span>
                                        <span className="text-xs font-bold text-[#00A19C]">
                                            {activeItem.year}
                                        </span>
                                    </div>

                                    <div className="space-y-1.5">
                                        <h3 className="text-2xl sm:text-3xl font-bold text-[#004F4D] leading-tight">
                                            {activeItem.title}
                                        </h3>
                                        <p className="text-xs font-bold text-[#00A19C]">
                                            {activeItem.subtitle}
                                        </p>
                                    </div>

                                    <p className="text-sm text-[#006B68] leading-relaxed">
                                        {activeItem.caption}
                                    </p>

                                    <div className="pt-2 flex flex-wrap gap-1.5">
                                        {activeItem.tools.map((tool) => (
                                            <ToolBadge key={tool} label={tool} variant="light" />
                                        ))}
                                    </div>
                                </div>

                                {/* Clickable Thumbnail Strip */}
                                <div className="space-y-3 pt-4 border-t border-[#00A19C]/15">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-[#007A76]">
                                        <span>
                                            {isPlaying
                                                ? 'Swapping automatically every 4s'
                                                : 'Manual browse mode'}
                                        </span>
                                        <span>Click image to slide</span>
                                    </div>

                                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                                        {filteredItems.map((item, idx) => {
                                            const isCurrent = idx === safeIndex;
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() => setActiveIndex(idx)}
                                                    aria-label={`View ${item.title}`}
                                                    className={`relative shrink-0 w-16 h-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#F2FAFA] ${isCurrent
                                                        ? 'border-[#00A19C] ring-2 ring-[#00A19C]/30 scale-105'
                                                        : 'border-[#00A19C]/20 opacity-65 hover:opacity-100'
                                                        }`}
                                                >
                                                    {!missingImages[item.src] ? (
                                                        <img
                                                            src={item.src}
                                                            alt={item.title}
                                                            onError={() => markMissing(item.src)}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="w-full h-full grid place-items-center text-[10px] font-bold text-[#00A19C]">
                                                            0{idx + 1}
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Live Progress Bar at Bottom of Card */}
                        <div className="h-1.5 w-full bg-[#E8F7F6] overflow-hidden">
                            <div
                                key={`${activeItem.id}-${isPlaying}`}
                                className="h-full bg-[#00A19C] transition-all"
                                style={{
                                    width: isPlaying
                                        ? '100%'
                                        : `${((safeIndex + 1) / filteredItems.length) * 100}%`,
                                    animation:
                                        isPlaying && !lightbox && filteredItems.length > 1
                                            ? `mediaProgress ${AUTO_SWAP_MS}ms linear`
                                            : 'none',
                                }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ================================================================
          BAND 02: AUTO-SWAPPING CURATED SERIES GRID
      ================================================================ */}
            <section className="layer-slate py-14 sm:py-16">
                <div className="max-w-6xl mx-auto px-6 space-y-8">
                    <div className="space-y-1">
                        <div className="section-label">02 / Curated Collections</div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#004F4D]">
                            Grouped by <span className="text-[#00A19C]">craft.</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {SERIES_CARDS.map((series) => (
                            <AutoSwapSeriesCard
                                key={series.id}
                                series={series}
                                missingImages={missingImages}
                                onMarkMissing={markMissing}
                                onOpenLightbox={(items, index) => setLightbox({ items, index })}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ================================================================
          INTERACTIVE MANUAL-SLIDE FULLSCREEN LIGHTBOX
      ================================================================ */}
            {lightbox && currentLightboxItem && (
                <div
                    className="fixed inset-0 z-50 bg-[#004F4D]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
                    onClick={() => setLightbox(null)}
                >
                    <div
                        className="animate-modal-in w-full max-w-4xl rounded-2xl bg-white border-2 border-[#00A19C] overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Top Bar */}
                        <div className="px-5 py-3.5 bg-[#00A19C] text-white flex items-center justify-between gap-4">
                            <div className="min-w-0">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                                    0{lightbox.index + 1} / 0{lightbox.items.length} • Drag, swipe, or use arrows
                                </div>
                                <h3 className="text-sm sm:text-base font-bold truncate">
                                    {currentLightboxItem.title}
                                </h3>
                            </div>

                            <button
                                type="button"
                                onClick={() => setLightbox(null)}
                                aria-label="Close fullscreen view"
                                className="p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors cursor-pointer shrink-0"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Interactive Slide Stage (Click Arrows or Drag / Swipe) */}
                        <div
                            onTouchStart={(e) => handlePointerStart(e.touches[0].clientX)}
                            onTouchEnd={(e) => handlePointerEnd(e.changedTouches[0].clientX)}
                            onMouseDown={(e) => handlePointerStart(e.clientX)}
                            onMouseUp={(e) => handlePointerEnd(e.clientX)}
                            className="relative bg-[#F2FAFA] p-4 sm:p-8 flex items-center justify-center min-h-[320px] sm:min-h-[440px] max-h-[65vh] select-none cursor-grab active:cursor-grabbing"
                        >
                            {!missingImages[currentLightboxItem.src] ? (
                                <img
                                    key={currentLightboxItem.src}
                                    src={currentLightboxItem.src}
                                    alt={currentLightboxItem.title}
                                    draggable={false}
                                    onError={() => markMissing(currentLightboxItem.src)}
                                    className="animate-modal-in max-h-[58vh] w-auto object-contain rounded-xl pointer-events-none"
                                />
                            ) : (
                                <div className="text-center text-[#006B68] p-8">
                                    <Palette size={32} className="text-[#00A19C] mx-auto mb-2" />
                                    <div className="text-sm font-bold">{currentLightboxItem.title}</div>
                                    <div className="text-xs opacity-75 mt-1">{currentLightboxItem.src}</div>
                                </div>
                            )}

                            {/* Left / Right Manual Slide Arrows */}
                            {lightbox.items.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => stepLightbox(-1)}
                                        aria-label="Previous image"
                                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border-2 border-[#00A19C] text-[#006B68] hover:bg-[#00A19C] hover:text-white grid place-items-center shadow-md transition-colors cursor-pointer"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => stepLightbox(1)}
                                        aria-label="Next image"
                                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border-2 border-[#00A19C] text-[#006B68] hover:bg-[#00A19C] hover:text-white grid place-items-center shadow-md transition-colors cursor-pointer"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Caption & Clickable Thumbnail Switcher */}
                        <div className="px-5 py-4 bg-white border-t border-[#00A19C]/20 space-y-3">
                            {currentLightboxItem.caption && (
                                <p className="text-xs sm:text-sm text-[#006B68] leading-relaxed">
                                    {currentLightboxItem.caption}
                                </p>
                            )}

                            {lightbox.items.length > 1 && (
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                                        {lightbox.items.map((item, idx) => {
                                            const isCurrent = idx === lightbox.index;
                                            return (
                                                <button
                                                    key={`${item.src}-${idx}`}
                                                    type="button"
                                                    onClick={() =>
                                                        setLightbox((prev) => ({ ...prev, index: idx }))
                                                    }
                                                    aria-label={`Jump to ${item.title}`}
                                                    className={`relative shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer bg-[#F2FAFA] ${isCurrent
                                                        ? 'border-[#00A19C] ring-2 ring-[#00A19C]/30 scale-105'
                                                        : 'border-[#00A19C]/20 opacity-60 hover:opacity-100'
                                                        }`}
                                                >
                                                    {!missingImages[item.src] ? (
                                                        <img
                                                            src={item.src}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="w-full h-full grid place-items-center text-[10px] font-bold text-[#00A19C]">
                                                            0{idx + 1}
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <span className="text-xs font-bold text-[#00A19C] shrink-0">
                                        0{lightbox.index + 1} / 0{lightbox.items.length}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Keyframe for smooth 4s progress bar */}
            <style>{`
        @keyframes mediaProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
        </div>
    );
}