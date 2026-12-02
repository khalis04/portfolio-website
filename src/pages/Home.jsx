import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    ChevronRight,
    FolderKanban,
    Layers,
    Mail,
    MapPin,
    Palette,
    Sparkles,
    Terminal,
} from 'lucide-react';
import ToolBadge from '../components/ToolBadge';

const workbenchCards = [
    {
        id: 'uno-01',
        rank: '01',
        spec: 'SPEC // 01',
        icon: Terminal,
        cardBg: '#00A19C',
        title: 'Web Systems & Android Apps',
        subtitle: 'Software Developer • Web, Desktop & Mobile',
        summary:
            'Building website-based systems, desktop software, and mobile applications in Android Studio—using React, Java, C++, Python, and MySQL backed by structured SRS and UML specs.',
        tags: ['Web Systems', 'Android Studio', 'React', 'Java / C++'],
        to: '/projects',
        cta: 'Inspect project folders',
    },
    {
        id: 'uno-02',
        rank: '02',
        spec: 'SPEC // 02',
        icon: Layers,
        cardBg: '#008580',
        title: 'HCI & Interface Craft',
        subtitle: 'Clarity Over Clutter',
        summary:
            'Usability-driven layouts, clear visual hierarchy, and responsive interfaces designed to make web platforms and applications effortless to navigate.',
        tags: ['HCI Heuristics', 'Figma', 'Tailwind CSS'],
        to: '/projects',
        cta: 'Explore UX case studies',
    },
    {
        id: 'uno-03',
        rank: '03',
        spec: 'SPEC // 03',
        icon: Palette,
        cardBg: '#006B68',
        title: 'UTeM Taekwondo Athlete & Visuals',
        subtitle: 'Competitive Athlete • Club Graphic Designer',
        summary:
            'Representing UTeM as a competitive Taekwondo athlete while serving as the club’s amateur graphic designer—crafting tournament posters from scratch, 3D medal concepts, club jerseys, and Nikon DSLR shots.',
        tags: ['UTeM Athlete', 'Club Posters', '2D → 3D Medals', 'Canva + AI'],
        to: '/media',
        cta: 'Open visual archive',
    },
];

const quickRoutes = [
    {
        num: '01',
        label: 'Background',
        title: 'About Me',
        desc: 'Profile, tools, and how engineering meets visual design.',
        to: '/about',
        icon: Sparkles,
    },
    {
        num: '02',
        label: 'Scrapbook & Map',
        title: 'Education',
        desc: 'MADAH, Matriculation, and FTMK UTeM academic timeline.',
        to: '/education',
        icon: BookOpen,
    },
    {
        num: '03',
        label: '07 Dossiers',
        title: 'Projects',
        desc: 'Separate coursework and club media folder drawers.',
        to: '/projects',
        icon: FolderKanban,
    },
];

export default function Home() {
    return (
        <div className="w-full bg-white text-[#004F4D]">
            {/* ================================================================
          BAND 01: FULL-SCREEN CENTERED HERO (FITS IN ONE VIEWPORT)
      ================================================================ */}
            <header className="relative w-full overflow-hidden bg-[#00A19C] text-white border-b-4 border-[#004F4D] lg:h-[calc(100svh-103px)] lg:min-h-[560px] flex flex-col justify-between">
                {/* Subtle decorative four-point sparkles */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 80 80"
                    className="pointer-events-none hidden md:block absolute top-8 right-[16%] w-14 h-14 text-[#006B68]/45"
                    fill="currentColor"
                >
                    <path d="M24 6 L28 20 L42 24 L28 28 L24 42 L20 28 L6 24 L20 20 Z" />
                    <path d="M56 34 L59 44 L69 47 L59 50 L56 60 L53 50 L43 47 L53 44 Z" />
                </svg>

                <svg
                    aria-hidden="true"
                    viewBox="0 0 60 60"
                    className="pointer-events-none hidden md:block absolute top-16 left-[14%] w-9 h-9 text-white/25"
                    fill="currentColor"
                >
                    <path d="M30 4 L34 24 L54 28 L34 32 L30 52 L26 32 L6 28 L26 24 Z" />
                </svg>

                {/* CENTERED HERO COPY & CTA */}
                <div className="relative z-20 max-w-4xl mx-auto px-6 pt-6 sm:pt-8 lg:pt-7 pb-2 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#006B68]/60 border border-white/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white mb-3.5">
                        <span>Muhammad Khalis Fikri • FTMK, UTeM • UTeM Taekwondo Athlete</span>
                    </div>

                    <h1 className="text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.02] tracking-tight text-white">
                        Built to work.
                        <br />
                        Styled to last.
                    </h1>

                    <p className="mt-3 max-w-xl mx-auto text-xs sm:text-sm lg:text-[15px] leading-relaxed text-white/95">
                        Software developer building web systems &amp; Android Studio apps,{' '}
                        <strong>UTeM Taekwondo athlete</strong>, and amateur graphic designer
                        for the UTeM Taekwondo Club—bringing the same discipline from the mat
                        into every system and design.
                    </p>

                    {/* Primary Pill CTA + Secondary Action */}
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="/projects"
                            className="group inline-flex items-center gap-2 rounded-full bg-white text-[#004F4D] px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_10px_24px_-8px_rgba(0,79,77,0.55)] hover:bg-[#E8F7F6] hover:-translate-y-0.5 transition-all"
                        >
                            <span>Explore Projects</span>
                            <ChevronRight
                                size={15}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-full border-2 border-white/85 bg-transparent text-white px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-[#004F4D] transition-colors"
                        >
                            <Mail size={14} />
                            <span>Get in Touch</span>
                        </Link>
                    </div>
                </div>

                {/* BOTTOM STICKER STAGE (ALWAYS VISIBLE ABOVE THE FOLD) */}
                <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-3 lg:pt-0 mt-auto">
                    <div className="grid grid-cols-3 items-end gap-2 sm:gap-6 lg:-mt-12">
                        {/* LEFT: DEVELOPER WITH LAPTOP */}
                        <div className="flex justify-start items-end">
                            <img
                                src="/images/sticker-dev.png"
                                alt="Khalis coding on a laptop"
                                className="die-cut-sticker max-h-[24vh] sm:max-h-[32vh] lg:max-h-[38vh] w-auto max-w-full object-contain select-none -mb-1"
                            />
                        </div>

                        {/* CENTER-BOTTOM: DEAN'S AWARD */}
                        <div className="flex justify-center items-end">
                            <img
                                src="/images/sticker-award.png"
                                alt="Khalis holding UTeM Dean's Award"
                                className="die-cut-sticker max-h-[20vh] sm:max-h-[26vh] lg:max-h-[30vh] w-auto max-w-full object-contain select-none -mb-1"
                            />
                        </div>

                        {/* RIGHT: UTEM FLAG & MEDAL */}
                        <div className="flex justify-end items-end">
                            <img
                                src="/images/sticker-utem.png"
                                alt="Khalis holding UTeM flag with medal"
                                className="die-cut-sticker max-h-[24vh] sm:max-h-[32vh] lg:max-h-[38vh] w-auto max-w-full object-contain select-none -mb-1"
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* ================================================================
          BAND 02: THREE AREAS PINNED TO MY WORKBENCH (PETRONAS UNO CARDS)
      ================================================================ */}
            <section className="layer-carbon py-16 sm:py-20">
                <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <div className="section-label">01 / Core Capabilities</div>
                            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#004F4D] mt-1">
                                Three areas pinned to my{' '}
                                <span className="text-[#00A19C]">workbench.</span>
                            </h2>
                        </div>

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A19C] hover:underline shrink-0"
                        >
                            <span>View all 07 dossiers</span>
                            <ArrowRight size={13} />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                        {workbenchCards.map((card) => {
                            const Icon = card.icon;
                            return (
                                <article
                                    key={card.id}
                                    style={{ backgroundColor: card.cardBg }}
                                    className="group relative rounded-[26px] border-2 border-[#004F4D] p-5 sm:p-6 text-white shadow-[0_14px_30px_-14px_rgba(0,107,104,0.45)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                                >
                                    {/* Inner White UNO Card Rim */}
                                    <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border-2 border-white/40" />

                                    <div className="relative z-10 space-y-4">
                                        {/* Top UNO Corner Indices */}
                                        <div className="flex items-center justify-between text-xs font-bold tracking-wider">
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#006B68] shadow-sm">
                                                {card.rank}
                                            </span>
                                            <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] tracking-widest text-white border border-white/30">
                                                {card.spec}
                                            </span>
                                        </div>

                                        {/* White Arched UNO Center Showcase Window */}
                                        <div className="relative rounded-t-[76px] rounded-b-2xl bg-white text-[#004F4D] border-2 border-white px-5 pt-7 pb-5 text-center shadow-sm">
                                            <div className="mx-auto mb-3.5 w-12 h-12 rounded-2xl rotate-[-8deg] group-hover:rotate-0 bg-[#E8F7F6] border-2 border-[#00A19C] flex items-center justify-center text-[#00A19C] transition-transform duration-300">
                                                <Icon size={22} />
                                            </div>

                                            <h3 className="text-xl font-bold text-[#004F4D] leading-snug">
                                                {card.title}
                                            </h3>

                                            <p className="text-[11px] font-bold text-[#00A19C] mt-1">
                                                {card.subtitle}
                                            </p>

                                            <p className="text-xs sm:text-[13px] text-[#006B68] leading-relaxed mt-3 text-left">
                                                {card.summary}
                                            </p>
                                        </div>

                                        {/* UNO Tag Pills with App Logos */}
                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {card.tags.map((tag) => (
                                                <ToolBadge key={tag} label={tag} variant="uno" />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom Action & Inverted Rank */}
                                    <div className="relative z-10 mt-6 pt-3.5 border-t border-white/30 flex items-center justify-between gap-2">
                                        <Link
                                            to={card.to}
                                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:underline"
                                        >
                                            <span>{card.cta}</span>
                                            <ArrowRight
                                                size={14}
                                                className="transition-transform duration-200 group-hover:translate-x-1"
                                            />
                                        </Link>

                                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-[#006B68] text-[10px] font-bold rotate-180">
                                            {card.rank}
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ================================================================
          BAND 03: QUICK PORTFOLIO ROUTE STRIP & COLLABORATION CTA
      ================================================================ */}
            <section className="layer-slate py-14 sm:py-16">
                <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-8">
                    <div className="grid md:grid-cols-3 gap-5">
                        {quickRoutes.map((route) => {
                            const Icon = route.icon;
                            return (
                                <Link
                                    key={route.to}
                                    to={route.to}
                                    className="group rounded-2xl bg-white border-2 border-[#00A19C]/30 hover:border-[#00A19C] p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="w-9 h-9 rounded-xl bg-[#E8F7F6] border border-[#00A19C]/40 text-[#00A19C] grid place-items-center">
                                                <Icon size={16} />
                                            </span>
                                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A19C]">
                                                {route.num} // {route.label}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-bold text-[#004F4D] group-hover:text-[#00A19C] transition-colors">
                                                {route.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-[#006B68] mt-1 leading-relaxed">
                                                {route.desc}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A19C]">
                                        <span>Open section</span>
                                        <ArrowRight
                                            size={12}
                                            className="transition-transform duration-200 group-hover:translate-x-1"
                                        />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="rounded-2xl bg-[#00A19C] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="space-y-1">
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/90">
                                <MapPin size={12} />
                                <span>FTMK, UTeM • Melaka, Malaysia</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                                Open for software projects, internships &amp; club collaborations.
                            </h3>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#006B68] px-6 py-3 text-xs sm:text-sm font-bold hover:bg-[#E8F7F6] hover:-translate-y-0.5 transition-all shrink-0"
                        >
                            <Mail size={14} />
                            <span>Start a Conversation</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}