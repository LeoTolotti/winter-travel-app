import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Destination } from '@/types/destination';

export const FAVORITES_KEY = 'winter-travel:favorites:v1';

/**
 * Favorite destination ids, saved on the device.
 * Until something is saved, the `favorite` flag of the data is the default.
 */
export function useFavorites(destinations: Destination[]) {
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

  return { favorites, isFavorite, toggleFavorite };
}
