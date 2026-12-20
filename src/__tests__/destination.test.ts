import { winterDestinations } from '@/database/destinations';
import { bookingSummary } from '@/utils/booking';
import {
  ALL_CATEGORIES,
  filterByCategory,
  formatPrice,
  searchDestinations,
  splitName,
  starCounts,
} from '@/utils/destination';

describe('destination helpers', () => {
  it('splits a destination name into place and country', () => {
    expect(splitName('Zermatt, Switzerland')).toEqual({
      place: 'Zermatt',
      country: 'Switzerland',
    });
  });

  it('formats prices in whole dollars', () => {
    expect(formatPrice(4800)).toBe('$4,800');
  });

  it('filters by category and keeps everything for "All"', () => {
    expect(filterByCategory(winterDestinations, ALL_CATEGORIES)).toHaveLength(
      winterDestinations.length,
    );
    const skiing = filterByCategory(winterDestinations, 'Skiing');
    expect(skiing.length).toBeGreaterThan(0);
    expect(skiing.every((d) => d.categories.includes('Skiing'))).toBe(true);
  });

  it('searches names and categories ignoring case', () => {
    expect(searchDestinations(winterDestinations, 'ZERMATT')[0].name).toBe(
      'Zermatt, Switzerland',
    );
    expect(searchDestinations(winterDestinations, '  ')).toHaveLength(
      winterDestinations.length,
    );
  });

  it.each([
    [4.7, { full: 4, half: 1, empty: 0 }],
    [2.9, { full: 2, half: 1, empty: 2 }],
    [3.2, { full: 3, half: 0, empty: 2 }],
    [7, { full: 5, half: 0, empty: 0 }],
    [-1, { full: 0, half: 0, empty: 5 }],
  ])('computes stars for %p', (rating, expected) => {
    expect(starCounts(rating)).toEqual(expected);
  });
});

describe('destination data', () => {
  it('has a blurhash preview for every image', () => {
    // 4x3 components encode to 28 characters
    winterDestinations.forEach((d) => expect(d.blurhash).toHaveLength(28));
  });

  it('uses unique ids', () => {
    const ids = winterDestinations.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('bookingSummary', () => {
  const zermatt = winterDestinations[0];

  it('uses the singular for one traveler', () => {
    expect(bookingSummary(zermatt, 1)).toBe(
      'Zermatt · 1 traveler · 5 days\nTotal: $4,800',
    );
  });

  it('multiplies the price by the number of travelers', () => {
    expect(bookingSummary(zermatt, 3)).toContain('3 travelers');
    expect(bookingSummary(zermatt, 3)).toContain('Total: $14,400');
  });
});
