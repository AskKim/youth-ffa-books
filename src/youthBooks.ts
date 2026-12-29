/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Pure metadata, filtering, and label helpers for FFA youth project books.
 * PART 2 — FOR AI / DEVELOPERS: Self-contained plugin contract for `@askkim/youth-ffa-books`.
 */

export const YOUTH_BOOK_ORG = 'FFA' as const;
export type YouthBookOrg = typeof YOUTH_BOOK_ORG;

export interface YouthProjectBookLike {
  readonly id: string;
  readonly organization: string;
  readonly projectYear?: string;
  readonly status?: 'Active' | 'Completed';
}

export interface YouthBookPluginProps<TBook extends YouthProjectBookLike = YouthProjectBookLike> {
  readonly enabled: boolean;
  readonly books: readonly TBook[];
  readonly onCreateBook?: () => void;
  readonly onEditBook?: (bookId: string) => void;
}

export const YOUTH_BOOK_ORG_FIELD_LABEL = 'FFA Chapter';

export function matchesYouthBookOrg(book: Pick<YouthProjectBookLike, 'organization'>): boolean {
  return book.organization === YOUTH_BOOK_ORG;
}

export function filterYouthBooks<TBook extends YouthProjectBookLike>(
  books: readonly TBook[]
): TBook[] {
  return books.filter(matchesYouthBookOrg);
}

export function formatYouthBookHeading(mode: 'create' | 'edit'): string {
  return mode === 'edit' ? 'Edit FFA Project Book' : 'Create FFA Project Book';
}
