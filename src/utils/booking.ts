import { texts } from '@/database/texts';
import type { Destination } from '@/types/destination';
import { formatPrice, splitName } from '@/utils/destination';

/** One-line summary shown before the user confirms a booking */
export function bookingSummary(destination: Destination, travelers: number) {
  const { place } = splitName(destination.name);
  const people = travelers === 1 ? '1 traveler' : `${travelers} travelers`;
  const total = formatPrice(destination.price * travelers);
  return `${place} · ${people} · ${destination.days} ${texts.en.days}\nTotal: ${total}`;
}
