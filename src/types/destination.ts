export interface Destination {
  id: number;
  /** "Place, Country" */
  name: string;
  description: string;
  /** 0 to 5, halves allowed */
  rating: number;
  /** Price per person in USD */
  price: number;
  days: number;
  categories: string[];
  image: string;
  /** Blurred preview of the image, shown while it loads */
  blurhash?: string;
  favorite: boolean;
}
