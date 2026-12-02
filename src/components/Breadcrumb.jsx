import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS = {
    about: 'About',
    education: 'Academic',
    projects: 'Projects',
    media: 'Media',
    contact: 'Contact',
};

export default function Breadcrumb() {
    const { pathname } = useLocation();
    const segments = pathname.split('/').filter(Boolean);

    return (
        <nav
            aria-label="Breadcrumb"
            className="w-full bg-[#F2FAFA]/95 backdrop-blur-md border-b border-[#00A19C]/20"
        >
            <div className="max-w-5xl mx-auto px-6 h-9 flex items-center justify-between gap-4">
                <ol className="flex items-center gap-1.5 text-xs overflow-x-auto no-scrollbar">
                    <li className="inline-flex items-center shrink-0">
                        {segments.length === 0 ? (
                            <span
                                aria-current="page"
                                className="inline-flex items-center gap-1.5 text-[#00A19C] font-bold"
                            >
                                <Home size={12} />
                                <span>Overview</span>
                            </span>
                        ) : (
                            <Link
                                to="/"
                                className="inline-flex items-center gap-1.5 text-[#006B68] hover:text-[#00A19C] transition-colors"
                            >
                                <Home size={12} />
                                <span>Overview</span>
                            </Link>
                        )}
                    </li>

                    {segments.map((segment, index) => {
                        const path = `/${segments.slice(0, index + 1).join('/')}`;
                        const label =
                            ROUTE_LABELS[segment.toLowerCase()] ||
                            segment.charAt(0).toUpperCase() + segment.slice(1);
                        const isLast = index === segments.length - 1;

                        return (
                            <li key={path} className="inline-flex items-center gap-1.5 shrink-0">
                                <ChevronRight
                                    size={12}
                                    className="text-[#00A19C]/60"
                                    aria-hidden="true"
                                />
                                {isLast ? (
                                    <span
                                        aria-current="page"
                                        className="rounded-md bg-[#00A19C] px-2 py-0.5 text-white font-bold"
                                    >
                                        {label}
                                    </span>
                                ) : (
                                    <Link
                                        to={path}
                                        className="text-[#006B68] hover:text-[#00A19C] hover:underline transition-colors"
                                    >
                                        {label}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>

                <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider text-[#007A76] shrink-0">
                    {segments.length === 0 ? 'Overview' : `Path / ${segments.join(' / ')}`}
                </span>
            </div>
        </nav>
    );
}