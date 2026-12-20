import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { winterDestinations } from '@/database/destinations';
import type { Destination } from '@/types/destination';

export const FAVORITES_KEY = 'winter-travel:favorites:v1';

/**
 * Favorite destination ids, saved on the device.
 * Until something is saved, the `favorite` flag of the data is the default.
 */
function useFavoritesState(destinations: Destination[]) {
  const [favorites, setFavorites] = useState<number[]>(() =>
    destinations.filter((d) => d.favorite).map((d) => d.id),
  );

  // A toggle made before the saved list loads must not be overwritten by it
  const changedByUser = useRef(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(FAVORITES_KEY)
      .then((stored) => {
        if (!active || changedByUser.current || stored === null) return;
        const ids: unknown = JSON.parse(stored);
        if (Array.isArray(ids) && ids.every((id) => typeof id === 'number')) {
          setFavorites(ids);
        }
      })
      .catch(() => {
        // Unreadable storage: keep the defaults from the data
      });
    return () => {
      active = false;
    };
  }, []);

  // Save after a user change; the defaults and the loaded list are not written back
  useEffect(() => {
    if (!changedByUser.current) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)).catch(() => {
      // Saving failed: the change still applies for this session
    });
  }, [favorites]);

  // Stable identity, so memoized cards do not re-render on every toggle
  const toggleFavorite = useCallback((id: number) => {
    changedByUser.current = true;
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    );
  }, []);

  const isFavorite = useCallback(
    (id: number) => favorites.includes(id),
    [favorites],
  );

  return useMemo(
    () => ({ favorites, isFavorite, toggleFavorite }),
    [favorites, isFavorite, toggleFavorite],
  );
}

type FavoritesValue = ReturnType<typeof useFavoritesState>;

const FavoritesContext = createContext<FavoritesValue | null>(null);

/** One favorites state for the whole app, so every screen sees the same hearts */
export function FavoritesProvider({
  children,
  destinations = winterDestinations,
}: {
  children: ReactNode;
  destinations?: Destination[];
}) {
  const value = useFavoritesState(destinations);
  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return value;
}
