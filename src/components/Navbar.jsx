import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    Menu,
    X,
    ArrowUpRight,
    Download,
    Printer,
    Mail,
    MapPin,
    ExternalLink,
} from 'lucide-react';
import Breadcrumb from './Breadcrumb';

const navItems = [
    { name: 'Overview', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academic', path: '/education' },
    { name: 'Projects', path: '/projects' },
    { name: 'Media', path: '/media' },
    { name: 'Contact', path: '/contact' },
];

const CV_URL = `${import.meta.env.BASE_URL}resume.pdf`;
const CV_DOWNLOAD_NAME = 'Muhammad_Khalis_Fikri_CV.pdf';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showCvModal, setShowCvModal] = useState(false);
    const [checkingCv, setCheckingCv] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const { pathname } = useLocation();

    useEffect(() => {
        setIsOpen(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 12);

            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [pathname]);

    useEffect(() => {
        if (!isOpen && !showCvModal) return;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
                setShowCvModal(false);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, showCvModal]);

    const handleCvClick = async (e) => {
        e.preventDefault();
        if (checkingCv) return;
        setCheckingCv(true);

        try {
            const res = await fetch(CV_URL, { method: 'HEAD' });
            const contentType = res.headers.get('content-type') || '';

            if (res.ok && contentType.includes('pdf')) {
                const link = document.createElement('a');
                link.href = CV_URL;
                link.download = CV_DOWNLOAD_NAME;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setIsOpen(false);
                return;
            }
        } catch {
            // Fall through to built-in CV viewer modal
        } finally {
            setCheckingCv(false);
        }

        setIsOpen(false);
        setShowCvModal(true);
    };

    const linkClass = ({ isActive }) =>
        `relative px-3.5 py-1.5 rounded-lg text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A19C] ${isActive
            ? 'bg-[#00A19C] text-white'
            : 'text-[#004F4D] hover:text-[#00A19C] hover:bg-[#E8F7F6]'
        }`;

    return (
        <>
            <div
                className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-[0_10px_28px_-12px_rgba(0,107,104,0.28)]' : ''
                    }`}
            >
                {/* Scroll Progress Bar */}
                <div aria-hidden="true" className="h-[3px] w-full bg-[#E8F7F6]">
                    <div
                        className="h-full bg-[#00A19C] transition-[width] duration-150 ease-out"
                        style={{ width: `${scrollProgress}%` }}
                    />
                </div>

                <header className="bg-white/95 backdrop-blur-xl border-b border-[#00A19C]/25">
                    <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                        {/* Brand Header */}
                        <NavLink
                            to="/"
                            className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A19C]"
                            aria-label="Khalis Fikri, home"
                        >
                            <span className="grid place-items-center h-9 w-9 bg-[#00A19C] text-white font-bold text-sm rounded-lg">
                                KF
                            </span>
                            <span className="font-bold text-[#004F4D] text-base leading-tight">
                                Khalis Fikri
                                <span className="hidden sm:block text-[11px] font-bold text-[#00A19C] mt-0.5">
                                    FTMK • UTeM
                                </span>
                            </span>
                        </NavLink>

                        {/* Desktop nav */}
                        <nav
                            className="hidden lg:flex items-center gap-1"
                            aria-label="Main navigation"
                        >
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    className={linkClass}
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </nav>

                        {/* Desktop Download CV Button */}
                        <a
                            href={CV_URL}
                            download={CV_DOWNLOAD_NAME}
                            onClick={handleCvClick}
                            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 bg-[#00A19C] text-white rounded-lg border border-[#00A19C] hover:bg-[#007A76] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A19C]"
                        >
                            <span>{checkingCv ? 'Preparing...' : 'Download CV'}</span>
                            <ArrowUpRight size={14} />
                        </a>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            onClick={() => setIsOpen((v) => !v)}
                            className="lg:hidden p-2 text-[#004F4D] hover:text-[#00A19C] cursor-pointer"
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-nav"
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>

                    {/* Mobile drawer */}
                    {isOpen && (
                        <nav
                            id="mobile-nav"
                            aria-label="Main navigation"
                            className="lg:hidden border-t border-[#00A19C]/20 bg-white px-6 py-4 space-y-1"
                        >
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    className={({ isActive }) =>
                                        `block px-3 py-2.5 rounded-lg text-sm font-bold ${isActive
                                            ? 'bg-[#00A19C] text-white'
                                            : 'text-[#004F4D] hover:bg-[#E8F7F6] hover:text-[#00A19C]'
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                            <a
                                href={CV_URL}
                                download={CV_DOWNLOAD_NAME}
                                onClick={handleCvClick}
                                className="btn-primary w-full mt-3 cursor-pointer"
                            >
                                <span>{checkingCv ? 'Preparing...' : 'Download CV'}</span>
                                <ArrowUpRight size={14} />
                            </a>
                        </nav>
                    )}
                </header>

                {/* Clickable Breadcrumb Trail */}
                <Breadcrumb />
            </div>

            {/* Automatic Spacer */}
            <div className="h-[103px]" aria-hidden="true" />

            {/* BUILT-IN CV MODAL */}
            {showCvModal && (
                <div
                    className="fixed inset-0 z-50 bg-[#004F4D]/60 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setShowCvModal(false)}
                >
                    <div
                        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#004F4D] border-2 border-[#00A19C] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="sticky top-0 z-10 bg-[#00A19C] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
                            <div className="text-xs font-bold tracking-wider uppercase">
                                Curriculum Vitae • Muhammad Khalis Fikri
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-white text-[#006B68] px-3.5 py-1.5 text-xs font-bold hover:bg-[#E8F7F6] transition-colors cursor-pointer"
                                >
                                    <Printer size={13} />
                                    <span>Print / Save PDF</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setShowCvModal(false)}
                                    aria-label="Close CV preview"
                                    className="p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 sm:p-9 space-y-6">
                            <div className="pb-5 border-b-2 border-[#00A19C] space-y-2">
                                <h2 className="text-2xl sm:text-3xl font-bold text-[#004F4D]">
                                    MUHAMMAD KHALIS FIKRI BIN MUHAMMAD FAUZI
                                </h2>
                                <p className="text-xs font-bold text-[#00A19C]">
                                    Software Development Student (FTMK, UTeM) • Web &amp; Mobile Developer • UI/UX &amp; Graphic Designer
                                </p>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#006B68] pt-1">
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin size={12} className="text-[#00A19C]" />
                                        Melaka &amp; Perak, Malaysia
                                    </span>
                                    <a
                                        href="mailto:khalisfikri04@gmail.com"
                                        className="inline-flex items-center gap-1 hover:underline"
                                    >
                                        <Mail size={12} className="text-[#00A19C]" />
                                        khalisfikri04@gmail.com
                                    </a>
                                    <a
                                        href="https://www.linkedin.com/in/khalis-fikri-312582444/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 hover:underline"
                                    >
                                        LinkedIn <ExternalLink size={11} />
                                    </a>
                                    <a
                                        href="https://github.com/khalis04"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 hover:underline"
                                    >
                                        GitHub <ExternalLink size={11} />
                                    </a>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00A19C]">
                                    Professional Summary
                                </h3>
                                <p className="text-sm text-[#004F4D] leading-relaxed">
                                    Bachelor of Computer Science (Software Development) student at Universiti Teknikal Malaysia Melaka (UTeM) experienced in full-stack web platforms, desktop software, and Android applications backed by IEEE SRS, UML modeling, and MySQL databases. Combines software engineering with HCI usability and graphic design leadership for university sports clubs.
                                </p>
                            </div>

                            <div className="space-y-2.5">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00A19C]">
                                    Education
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div>
                                        <div className="font-bold text-[#004F4D]">
                                            Universiti Teknikal Malaysia Melaka (UTeM) — Melaka
                                        </div>
                                        <div className="text-xs text-[#007A76]">
                                            Bachelor of Computer Science (Software Development) with Honours • FTMK
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-[#004F4D]">
                                            Perak Matriculation College (KMPK) — Perak
                                        </div>
                                        <div className="text-xs text-[#007A76]">
                                            Matriculation Programme
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-[#004F4D]">
                                            Madrasah Al-Hikmah (MADAH) — Perak
                                        </div>
                                        <div className="text-xs text-[#007A76]">
                                            Secondary Education
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2.5">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00A19C]">
                                    Selected Software &amp; Design Projects
                                </h3>
                                <ul className="space-y-2 text-xs sm:text-sm text-[#004F4D] list-disc pl-5">
                                    <li>
                                        <strong>ACADEMIU (Workshop 2, 2026):</strong> Gamified study &amp; drill web platform with rank tiers, streak multipliers, season folders, and relational MySQL ERD.
                                    </li>
                                    <li>
                                        <strong>Nexus Cyber Café (June 2026):</strong> Segmented LAN subnet topology and web station reservation interface.
                                    </li>
                                    <li>
                                        <strong>SmartStock SRS (June 2026):</strong> IEEE 830 Software Requirements Specification, UML Use Case, and swimlane Activity workflows.
                                    </li>
                                    <li>
                                        <strong>Tuition Fee Manager &amp; Leave/Payroll OS (2026):</strong> Java Swing &amp; C++ desktop applications integrated with MySQL databases.
                                    </li>
                                    <li>
                                        <strong>UTeM Taekwondo Club &amp; KTJ Visuals (2026):</strong> Tournament posters, apparel concepts, and 2D-to-3D medal prototyping (Canva + Gemini AI).
                                    </li>
                                </ul>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[#00A19C]">
                                    Technical &amp; Creative Stack
                                </h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        'Java',
                                        'C++',
                                        'Python',
                                        'React',
                                        'Tailwind CSS',
                                        'Android Studio',
                                        'MySQL',
                                        'IEEE SRS & UML',
                                        'Cisco Packet Tracer',
                                        'Figma',
                                        'Canva',
                                        'Git & GitHub',
                                    ].map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-md bg-[#E8F7F6] border border-[#00A19C]/40 text-[#004F4D] text-[11px] font-bold px-2.5 py-1"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-xl bg-[#F2FAFA] border border-[#00A19C]/30 p-3.5 flex items-center justify-between gap-3 text-xs text-[#006B68]">
                                <span>
                                    Tip: Place your exported PDF at{' '}
                                    <strong className="text-[#004F4D]">public/resume.pdf</strong>{' '}
                                    to trigger an instant file download on click.
                                </span>
                                <Download size={15} className="text-[#00A19C] shrink-0" />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}