import { cva } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const actionButtonVariants = cva(
  'flex justify-between gap-2 rounded-lg border-2 font-medium transition-all duration-200',
  {
    variants: {
      state: {
        success:
          'border-green-200 bg-green-50 text-green-700 hover:border-green-300 hover:bg-green-100 hover:text-green-800 focus:border-green-400 focus:ring-green-200 dark:border-green-800 dark:bg-green-950 dark:text-green-300 dark:hover:border-green-700 dark:hover:bg-green-900 dark:hover:text-green-200 dark:focus:border-green-600 dark:focus:ring-green-800',
        danger:
          'border-red-200 bg-red-50 text-red-700 hover:border-red-300 hover:bg-red-100 hover:text-red-800 focus:border-red-400 focus:ring-red-200 dark:border-red-800 dark:bg-red-950 dark:text-red-300 dark:hover:border-red-700 dark:hover:bg-red-900 dark:hover:text-red-200 dark:focus:border-red-600 dark:focus:ring-red-800',
        loading:
          'border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400',
      },
    },
    defaultVariants: {
      state: 'success',
    },
  },
);

export const menuItemVariants = cva(
  'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed dark:text-gray-200',
  {
    variants: {
      intent: {
        success:
          'hover:bg-green-50 hover:text-green-700 focus:bg-green-50 focus:text-green-700 dark:hover:bg-green-900 dark:hover:text-green-300 dark:focus:bg-green-900 dark:focus:text-green-300',
        danger:
          'hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-700 dark:hover:bg-red-900 dark:hover:text-red-300 dark:focus:bg-red-900 dark:focus:text-red-300',
      },
    },
    defaultVariants: {
      intent: 'success',
    },
  },
);

/**
 * Dùng để kiểm tra xem một giá trị có phải là một đối tượng plain object không
 * @param value - The value to check
 * @returns True if the value is a plain object, false otherwise
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (Object.prototype.toString.call(value) !== '[object Object]') return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || prototype === Object.prototype;
}

export function cleanEmptyStrings<T>(input: T): T {
  if (input === null || input === undefined) {
    return input;
  }

  if (typeof input === 'string') {
    const trimmed = input.trim();
    return trimmed.length === 0 ? (undefined as T) : (trimmed as unknown as T);
  }

  if (Array.isArray(input)) {
    const result = input
      .map((item) => cleanEmptyStrings(item))
      .filter((item) => item !== undefined);
    return result as unknown as T;
  }

  if (isPlainObject(input)) {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input)) {
      const cleaned = cleanEmptyStrings(value);
      if (cleaned !== undefined) {
        result[key] = cleaned;
      }
    }
    return result as T;
  }

  return input;
}
