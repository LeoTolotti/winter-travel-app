import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { Alert, type AlertButton } from 'react-native';
import CounterButton from '@/components/CounterButton';
import DestinationGrid from '@/components/DestinationGrid';
import ListDestinations from '@/components/ListDestinations';
import ModalSelected from '@/components/ModalSelected';
import StarRating from '@/components/StarRating';
import { winterDestinations } from '@/database/destinations';
import { Text } from 'react-native';
import {
  FAVORITES_KEY,
  FavoritesProvider,
  useFavorites,
} from '@/hooks/useFavorites';

function Counter() {
  const [count, setCount] = useState(1);
  return (
    <CounterButton
      count={count}
      setCount={setCount}
      min={1}
      label="Travelers"
    />
  );
}

describe('StarRating', () => {
  it('describes the rating for screen readers', async () => {
    await render(<StarRating rating={4.7} />);
    expect(screen.getByLabelText('Rated 4.7 out of 5')).toBeOnTheScreen();
  });
});

describe('CounterButton', () => {
  it('increases and never goes below the minimum', async () => {
    await render(<Counter />);

    await fireEvent.press(screen.getByLabelText('Decrease travelers'));
    expect(screen.getByLabelText('Travelers: 1')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Increase travelers'));
    await fireEvent.press(screen.getByLabelText('Increase travelers'));
    expect(screen.getByLabelText('Travelers: 3')).toBeOnTheScreen();
  });
});

describe('ListDestinations', () => {
  it('shows only destinations of the selected category', async () => {
    // A small sample, so every match fits in the first render of the list
    const skiing = winterDestinations
      .filter((d) => d.categories.includes('Skiing'))
      .slice(0, 2);
    const others = winterDestinations
      .filter((d) => !d.categories.includes('Skiing'))
      .slice(0, 2);
    await render(
      <FavoritesProvider>
        <ListDestinations
          selectedCategory="Skiing"
          destinations={[...skiing, ...others]}
        />
      </FavoritesProvider>,
    );

    skiing.forEach((d) => expect(screen.getByText(d.name)).toBeOnTheScreen());
    others.forEach((d) => expect(screen.queryByText(d.name)).toBeNull());
  });

  const notFavorite = winterDestinations.find((d) => !d.favorite)!;
  const favorite = winterDestinations.find((d) => d.favorite)!;

  beforeEach(() => AsyncStorage.clear());

  it('starts with the favorites marked in the data', async () => {
    await render(
      <FavoritesProvider>
        <ListDestinations selectedCategory="All" />
      </FavoritesProvider>,
    );

    expect(
      screen.getByLabelText(`Remove ${favorite.name} from favorites`),
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText(`Add ${notFavorite.name} to favorites`),
    ).toBeOnTheScreen();
  });

  it('toggles a favorite and saves it', async () => {
    await render(
      <FavoritesProvider>
        <ListDestinations selectedCategory="All" />
      </FavoritesProvider>,
    );

    await fireEvent.press(
      screen.getByLabelText(`Add ${notFavorite.name} to favorites`),
    );

    expect(
      screen.getByLabelText(`Remove ${notFavorite.name} from favorites`),
    ).toBeOnTheScreen();
    const saved = JSON.parse((await AsyncStorage.getItem(FAVORITES_KEY))!);
    expect(saved).toContain(notFavorite.id);
  });

  it('shares the favorites with other screens', async () => {
    function FavoriteCount() {
      const { favorites } = useFavorites();
      return <Text>{`${favorites.length} favorites`}</Text>;
    }
    await render(
      <FavoritesProvider>
        <ListDestinations selectedCategory="All" />
        <FavoriteCount />
      </FavoritesProvider>,
    );
    const before = winterDestinations.filter((d) => d.favorite).length;
    expect(screen.getByText(`${before} favorites`)).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByLabelText(`Add ${notFavorite.name} to favorites`),
    );
    expect(screen.getByText(`${before + 1} favorites`)).toBeOnTheScreen();
  });

  it('restores the saved favorites', async () => {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify([notFavorite.id]));
    await render(
      <FavoritesProvider>
        <ListDestinations selectedCategory="All" />
      </FavoritesProvider>,
    );

    expect(
      await screen.findByLabelText(`Remove ${notFavorite.name} from favorites`),
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText(`Add ${favorite.name} to favorites`),
    ).toBeOnTheScreen();
  });
});

describe('ModalSelected', () => {
  const destination = winterDestinations[0];

  it('starts with one traveler and updates the total', async () => {
    await render(
      <ModalSelected selectedDestination={destination} onClose={jest.fn()} />,
    );

    expect(screen.getByLabelText('Total price')).toHaveTextContent('$4,800');
    await fireEvent.press(screen.getByLabelText('Increase travelers'));
    expect(screen.getByLabelText('Total price')).toHaveTextContent('$9,600');
    expect(screen.getByText(/days/)).toBeOnTheScreen();
  });

  it('asks for confirmation before booking and closes after it', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    const onClose = jest.fn();
    await render(
      <ModalSelected selectedDestination={destination} onClose={onClose} />,
    );

    await fireEvent.press(screen.getByText('Buy now'));
    expect(onClose).not.toHaveBeenCalled();
    const [title, message, buttons] = alert.mock.calls[0];
    expect(title).toBe('Confirm booking');
    expect(message).toContain('Total: $4,800');

    const confirm = (buttons as AlertButton[]).find(
      (b) => b.text === 'Confirm',
    );
    confirm?.onPress?.();
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(alert).toHaveBeenLastCalledWith(
      'Booking confirmed',
      expect.any(String),
    );
    alert.mockRestore();
  });

  it('closes from the close button', async () => {
    const onClose = jest.fn();
    await render(
      <ModalSelected selectedDestination={destination} onClose={onClose} />,
    );

    await fireEvent.press(screen.getByLabelText('Close'));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('DestinationGrid', () => {
  it('renders an odd number of cards without an extra card', async () => {
    const three = winterDestinations.slice(0, 3);
    await render(
      <DestinationGrid
        destinations={three}
        onSelect={jest.fn()}
        emptyText="None"
      />,
    );
    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('shows the empty text when there is nothing to list', async () => {
    await render(
      <DestinationGrid
        destinations={[]}
        onSelect={jest.fn()}
        emptyText="None"
      />,
    );
    expect(screen.getByText('None')).toBeOnTheScreen();
  });
});
