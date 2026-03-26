export function withSequentialIndex<T extends { index?: number | null }>(items: T[]): T[] {
  return items.map((item, idx) => ({
    ...item,
    index: typeof item.index === 'number' ? item.index : idx + 1,
  }));
}

