import React from 'react';
import { ProductDisplayProps } from '../../types';

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children
}) => {
  return (
    <div className="border rounded-lg p-6 bg-white shadow-md max-w-sm">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded mb-4"
        />
      )}

      <h2 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h2>
      
      <p className="text-2xl font-bold text-green-600 mb-4">${product.price. toFixed(2)}</p>

      {showDescription && (
        <p className="text-gray-600 mb-4">{product.description}</p>
      )}

      {showStockStatus && (
        <p
          className={`text-sm font-semibold mb-4 ${
            product.inStock ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>
      )}

      {children && <div className="mb-4 text-sm text-gray-500">{children}</div>}

      {onAddToCart && product.inStock && (
        <button
          onClick={() => onAddToCart(product.id)}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Add to Cart
        </button>
      )}

      {! product.inStock && (
        <button
          disabled
          className="w-full bg-gray-300 text-gray-500 font-semibold py-2 px-4 rounded cursor-not-allowed"
        >
          Out of Stock
        </button>
      )}
    </div>
  );
};