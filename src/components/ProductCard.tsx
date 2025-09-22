import React from 'react';
import { ShoppingCart, Heart, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onPin: (productId: string) => void;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onPin, 
  compact = false 
}) => {
  const discountedPrice = product.discount 
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  if (compact) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 hover:shadow-md transition-all duration-200">
        <div className="flex gap-3">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm text-gray-900 truncate">{product.name}</h3>
            <p className="text-xs text-gray-500">{product.brand}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-bold text-pink-600">₹{discountedPrice}</span>
              {product.discount && (
                <>
                  <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
                  <span className="text-xs bg-green-100 text-green-600 px-1 rounded">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => onAddToCart(product)}
              className="p-1 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition-colors"
            >
              <Plus size={14} />
            </button>
            <button
              onClick={() => onPin(product.id)}
              className="p-1 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <Heart size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            {product.discount}% OFF
          </div>
        )}
        <button
          onClick={() => onPin(product.id)}
          className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <Heart size={16} className="text-purple-600" />
        </button>
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.brand}</p>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-pink-600">₹{discountedPrice}</span>
            {product.discount && (
              <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
            )}
          </div>
        </div>
        
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1">Available sizes:</p>
          <div className="flex gap-1 flex-wrap">
            {product.sizes.slice(0, 4).map(size => (
              <span 
                key={size} 
                className="px-2 py-1 bg-gray-100 text-xs rounded-md text-gray-700"
              >
                {size}
              </span>
            ))}
            {product.sizes.length > 4 && (
              <span className="text-xs text-gray-500">+{product.sizes.length - 4} more</span>
            )}
          </div>
        </div>
        
        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <ShoppingCart size={16} />
          Add to Group Cart
        </button>
      </div>
    </div>
  );
};