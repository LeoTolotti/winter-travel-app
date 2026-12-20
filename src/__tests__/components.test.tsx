import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import CounterButton from '@/components/CounterButton';
import ListDestinations from '@/components/ListDestinations';
import ModalSelected from '@/components/ModalSelected';
import StarRating from '@/components/StarRating';
import { winterDestinations } from '@/database/destinations';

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
    await render(<ListDestinations selectedCategory="Skiing" />);

    const skiing = winterDestinations.filter((d) =>
      d.categories.includes('Skiing'),
    );
    const others = winterDestinations.filter(
      (d) => !d.categories.includes('Skiing'),
    );

    skiing.forEach((d) => expect(screen.getByText(d.name)).toBeOnTheScreen());
    others.forEach((d) => expect(screen.queryByText(d.name)).toBeNull());
  });

  it('toggles a favorite', async () => {
    await render(<ListDestinations selectedCategory="All" />);
    const name = winterDestinations[0].name;

    await fireEvent.press(screen.getByLabelText(`Add ${name} to favorites`));
    expect(
      screen.getByLabelText(`Remove ${name} from favorites`),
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

  it('closes from the close button', async () => {
    const onClose = jest.fn();
    await render(
      <ModalSelected selectedDestination={destination} onClose={onClose} />,
    );

    await fireEvent.press(screen.getByLabelText('Close'));
    expect(onClose).toHaveBeenCalled();
  });
});
