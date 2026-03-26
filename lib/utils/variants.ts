import { cva } from 'class-variance-authority';

/**
 * Variants for alert colors (bg, text, border)
 * @example
 * <Alert className={alertColorsVariants({ variant: 'blue' })}>
 *   <AlertTitle>Blue Alert</AlertTitle>
 *   <AlertDescription>This is a blue alert</AlertDescription>
 * </Alert>
 */
export const alertColorsVariants = cva('', {
  variants: {
    variant: {
      blue: 'bg-blue-50/70 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-400/30',
      red: 'bg-red-50/70 dark:bg-red-500/15 text-red-700 dark:text-red-300 border-red-200 dark:border-red-400/30',
      yellow:
        'bg-yellow-50/70 dark:bg-yellow-500/15 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-400/30',
      success:
        'bg-green-50/70 dark:bg-green-500/15 text-green-700 dark:text-green-300 border-green-200 dark:border-green-400/30',
    },
  },
});