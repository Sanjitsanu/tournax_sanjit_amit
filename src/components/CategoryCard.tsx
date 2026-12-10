import { useState } from 'react';
import { ArrowRight, CheckCircle2, Crown, Flame, Swords, Trophy } from 'lucide-react';
import { CategoryInfo } from '../types/tournament';

interface CategoryCardProps {
  category: CategoryInfo;
  onExploreCategory: (view: CategoryInfo['view']) => void;
}

export function CategoryCard({ category, onExploreCategory }: CategoryCardProps) {
  const [imgError, setImgError] = useState(false);

  const isBig = category.id === 'Big Tournament – 16 Teams';
  const isBR = category.id === 'Battle Royale (BR) Tournament';

  const Icon = isBig ? Crown : isBR ? Flame : Swords;

  return (
    <article
      className={`border rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-150 ${
        isBig
          ? 'bg-zinc-50 border-[#B91C1C]/40 hover:border-[#B91C1C] dark:bg-[#181418] dark:border-[#FF7518]/35 dark:hover:border-[#FF7518]'
          : 'bg-white border-zinc-200 hover:border-[#B91C1C] dark:bg-[#141418] dark:border-white/10 dark:hover:border-[#FF7518]/70'
      }`}
    >
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
          {!imgError ? (
            <img
              src={category.bannerImage}
              alt={`${category.name} esports photography with THETOURNAX jerseys`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#090909] via-[#2A0808] to-[#090909] text-center">
              <Trophy className="w-8 h-8 text-[#FF7518] mb-2" aria-hidden="true" />
              <span className="font-display text-lg font-bold text-white">{category.name}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
          />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] dark:bg-[#1F1215] dark:border-red-900/45 dark:text-[#FF7518] flex items-center justify-center">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
              <span className="text-[#090909] dark:text-white font-semibold">
                {category.count}
              </span>{' '}
              Options
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-[#090909] dark:text-white tracking-tight">
              {category.name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {category.summary}
            </p>
          </div>

          <ul className="space-y-1.5 pt-2 border-t border-zinc-200 dark:border-white/10 text-xs text-zinc-700 dark:text-zinc-300">
            {category.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#B91C1C] dark:text-[#FF7518] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          type="button"
          onClick={() => onExploreCategory(category.view)}
          className="w-full min-h-[42px] px-4 py-2 inline-flex items-center justify-center gap-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#B91C1C] to-[#EA580C] hover:from-[#991B1B] hover:to-[#C2410C] transition-all cursor-pointer"
        >
          <span>Explore {category.name}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
