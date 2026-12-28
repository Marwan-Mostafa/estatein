import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, test } from 'vitest';
import '../../i18n/index.js';
import PropertyCard from './PropertyCard.jsx';

const property = {
  slug: 'test-villa',
  name: 'Test Villa',
  summary: 'A villa',
  category: 'coastal',
  type: 'villa',
  bedrooms: 4,
  bathrooms: 3,
  price: 1_250_000,
  cover: 'palm-villa',
};
const renderCard = (props) =>
  render(<PropertyCard property={property} {...props} />, { wrapper: MemoryRouter });

test('a listing shows its category and price, and links to its page', () => {
  renderCard();
  expect(screen.getByText(/Coastal Escapes/)).toBeInTheDocument();
  expect(screen.getByText('$1,250,000')).toBeInTheDocument();
  for (const link of screen.getAllByRole('link', { name: /Test Villa/ })) {
    expect(link).toHaveAttribute('href', '/en/properties/test-villa');
  }
});

test('a featured card shows the rooms instead of the category', () => {
  renderCard({ variant: 'featured' });
  expect(screen.getByText('4-Bedroom')).toBeInTheDocument();
  expect(screen.queryByText(/Coastal Escapes/)).not.toBeInTheDocument();
});

test('a photo that cannot load is replaced', () => {
  const { container } = renderCard();
  fireEvent.error(container.querySelector('img'));
  expect(container.querySelector('img')).toBeNull();
});
