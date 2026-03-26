'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState, useTransition } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { Route } from 'next';

type SearchProps = React.InputHTMLAttributes<HTMLInputElement>;

const SearchBar: React.FC<SearchProps> = ({ ...props }) => {
  const searchParams = useSearchParams();
  const [q, setQ] = useState<string>(searchParams.get('q') || '');
  const pathname = usePathname();
  const { replace } = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term.trim()) {
      params.set('q', term.trim());
      params.set('page', '1');
    } else {
      params.delete('q');
      params.set('page', '1');
    }
    startTransition(() => {
      replace(`${pathname}?${params.toString()}` as Route<`${string}?${string}`>, {
        scroll: false,
      });
    });
  }, 300);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(e.currentTarget.value);
    }
  };

  return (
    <div className="flex items-center">
      <Input
        {...props}
        value={q}
        onKeyDown={handleKeyDown}
        onChange={(e) => {
          setQ(e.target.value);
          handleSearch(e.target.value);
        }}
        disabled={isPending}
        className="w-full min-w-[260px] rounded-r-none focus-visible:ring-transparent"
      />
      <Button type="button" className="rounded-l-none" variant="default" disabled={isPending}>
        <Search strokeWidth={3} />
      </Button>
    </div>
  );
};

export default SearchBar;
