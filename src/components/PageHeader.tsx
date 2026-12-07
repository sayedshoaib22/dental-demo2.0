import { ChevronRight } from 'lucide-react';
import { Link } from '../utils/router';
import type { BreadcrumbItem } from '../utils/seo';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="bg-[#EDF2F1] border-b border-[#D6E0DD] py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4E5B59]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
                  {isLast ? (
                    <span className="font-medium text-[#163C3B]" aria-current="page">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link to={crumb.path} className="hover:text-[#163C3B] transition-colors">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">{eyebrow}</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium text-[#161D1C] leading-[1.12] tracking-[-0.015em] mt-2 max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#4E5B59] max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
