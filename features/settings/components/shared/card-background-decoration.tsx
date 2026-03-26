import { cva } from 'class-variance-authority';

export type CardBackgroundDecorationVariant =
  | 'blue'
  | 'emerald'
  | 'orange'
  | 'rose'
  | 'primary'
  | 'green'
  | 'purple'
  | 'amber';

interface CardBackgroundDecorationProps {
  variant: CardBackgroundDecorationVariant;
}

// Overlay gradient variants
const overlayVariants = cva(
  'absolute inset-0 bg-linear-to-br from-transparent',
  {
    variants: {
      variant: {
        blue: 'to-blue-500/5 dark:to-blue-500/10',
        emerald: 'to-emerald-500/5 dark:to-emerald-500/10',
        orange: 'to-orange-500/5 dark:to-orange-500/10',
        rose: 'to-rose-500/5 dark:to-rose-500/10',
        primary: 'to-primary/5 dark:to-primary/10',
        green: 'to-green-500/5 dark:to-green-500/10',
        purple: 'to-purple-500/5 dark:to-purple-500/10',
        amber: 'to-amber-500/5 dark:to-amber-500/10',
      },
    },
  },
);

// Blur circle variants
const blurVariants = cva(
  'absolute -right-20 -top-20 h-40 w-40 rounded-full bg-linear-to-br blur-3xl transition-all duration-700 group-hover:scale-150',
  {
    variants: {
      variant: {
        blue: 'from-blue-400/10 to-indigo-500/10 dark:from-blue-400/20 dark:to-indigo-500/20',
        emerald: 'from-emerald-400/10 to-teal-500/10 dark:from-emerald-400/20 dark:to-teal-500/20',
        orange: 'from-orange-400/10 to-orange-500/10 dark:from-orange-400/20 dark:to-orange-500/20',
        rose: 'from-rose-400/10 to-pink-500/10 dark:from-rose-400/20 dark:to-pink-500/20',
        primary: 'from-primary/10 to-primary/10 dark:from-primary/20 dark:to-primary/20',
        green: 'from-green-400/10 to-green-500/10 dark:from-green-400/20 dark:to-green-500/20',
        purple: 'from-purple-400/10 to-violet-500/10 dark:from-purple-400/20 dark:to-violet-500/20',
        amber: 'from-amber-400/10 to-orange-500/10 dark:from-amber-400/20 dark:to-orange-500/20',
      },
    },
  },
);

export default function CardBackgroundDecoration({ variant }: CardBackgroundDecorationProps) {
  return (
    <>
      <div className={overlayVariants({ variant })} />
      <div className={blurVariants({ variant })} />
    </>
  );
}

