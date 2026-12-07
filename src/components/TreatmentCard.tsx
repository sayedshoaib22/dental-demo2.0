import { ArrowRight } from 'lucide-react';
import type { Treatment } from '../data/treatments';
import { Link } from '../utils/router';
import { ClinicImage } from './ClinicImage';

interface TreatmentCardProps {
  treatment: Treatment;
  onBookTreatment?: (treatmentName: string) => void;
}

export function TreatmentCard({ treatment, onBookTreatment }: TreatmentCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#E3E5DF] rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#163C3B]/40">
      <Link
        to={`/treatments/${treatment.slug}`}
        className="block relative aspect-[4/3] overflow-hidden bg-[#EDF2F1]"
        aria-label={`Learn more about ${treatment.name}`}
      >
        <ClinicImage
          src={treatment.image}
          alt={treatment.imageAlt}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackLabel={treatment.name}
        />
      </Link>

      <div className="flex flex-col flex-1 p-6">
        <p className="text-xs font-medium text-[#4E5B59]">{treatment.category}</p>

        <h3 className="font-display text-[1.35rem] font-medium text-[#161D1C] mt-1.5 leading-snug">
          <Link
            to={`/treatments/${treatment.slug}`}
            className="hover:text-[#163C3B] transition-colors"
          >
            {treatment.name}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-[#4E5B59] mt-2.5 flex-1">
          {treatment.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E3E5DF] flex items-center justify-between gap-4">
          <Link
            to={`/treatments/${treatment.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#163C3B] hover:text-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            to="/book-appointment"
            onClick={() => onBookTreatment?.(treatment.name)}
            className="text-xs font-semibold text-[#4E5B59] hover:text-[#163C3B] transition-colors whitespace-nowrap shrink-0"
          >
            Request Visit
          </Link>
        </div>
      </div>
    </article>
  );
}
