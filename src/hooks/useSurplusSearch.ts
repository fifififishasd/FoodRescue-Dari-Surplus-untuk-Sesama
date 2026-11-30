import { useEffect, useMemo, useState } from 'react';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import type { SurplusItem } from '../types';

/** Pipeline RxJS untuk pencarian reaktif (Milestone 3). */
export function useSurplusSearch(items: readonly SurplusItem[]) {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const subject = useMemo(() => new Subject<string>(), []);

  useEffect(() => {
    const sub = subject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((q) => of(q.trim().toLowerCase())),
      )
      .subscribe(setDebounced);
    return () => sub.unsubscribe(); // cleanup
  }, [subject]);

  const onChange = (q: string) => {
    setQuery(q);
    subject.next(q);
  };

  const results = useMemo(
    () =>
      debounced
        ? items.filter(
            (i) =>
              i.title.toLowerCase().includes(debounced) ||
              i.donorName.toLowerCase().includes(debounced),
          )
        : items,
    [items, debounced],
  );

  return { query, onChange, results };
}
