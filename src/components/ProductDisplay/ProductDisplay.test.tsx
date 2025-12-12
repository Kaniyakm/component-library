import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductDisplay } from './ProductDisplay';
import { Product } from '../../types';

describe('ProductDisplay Component', () => {
  const mockProduct:  Product = {
    id: '1',
    name: 'Wireless Headphones',
    price:  199.99,
    description: 'High-quality wireless headphones with noise cancellation.',
    imageUrl: 'https://example.com/headphones.jpg',
    inStock: true
  };

  it('renders product name', () => {
    render(<ProductDisplay product={mockProduct} />);
    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
  });

  it('renders product price formatted correctly', () => {
    render(<ProductDisplay product={mockProduct} />);
    expect(screen. getByText('$199.99')).toBeInTheDocument();
  });

  it('displays description when showDescription is true', () => {
    render(<ProductDisplay product={mockProduct} showDescription={true} />);
    expect(
      screen.getByText('High-quality wireless headphones with noise cancellation.')
    ).toBeInTheDocument();
  });

  it('does not display description when showDescription is false', () => {
    render(<ProductDisplay product={mockProduct} showDescription={false} />);
    expect(
      screen.queryByText('High-quality wireless headphones with noise cancellation.')
    ).not.toBeInTheDocument();
  });

  it('displays stock status when showStockStatus is true', () => {
    render(<ProductDisplay product={mockProduct} showStockStatus={true} />);
    expect(screen.getByText('In Stock')).toBeInTheDocument();
  });

  it('displays out of stock message for out of stock products', () => {
    const outOfStockProduct = { ...mockProduct, inStock: false };
    render(<ProductDisplay product={outOfStockProduct} showStockStatus={true} />);
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('renders product image when imageUrl is provided', () => {
    render(<ProductDisplay product={mockProduct} />);
    const image = screen.getByAltText('Wireless Headphones');
    expect(image).toHaveAttribute('src', 'https://example.com/headphones.jpg');
  });

  it('calls onAddToCart with product id when button is clicked', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi. fn();
    render(
      <ProductDisplay product={mockProduct} onAddToCart={onAddToCart} />
    );

    await user.click(screen.getByText('Add to Cart'));
    expect(onAddToCart).toHaveBeenCalledWith('1');
  });

  it('does not show Add to Cart button for out of stock products', () => {
    const outOfStockProduct = { ...mockProduct, inStock: false };
    render(<ProductDisplay product={outOfStockProduct} onAddToCart={() => {}} />);
    expect(screen.queryByText('Add to Cart')).not.toBeInTheDocument();
  });

  it('renders children when provided', () => {
    render(
      <ProductDisplay product={mockProduct}>
        <p>Free shipping available</p>
      </ProductDisplay>
    );
    expect(screen.getByText('Free shipping available')).toBeInTheDocument();
  });
});