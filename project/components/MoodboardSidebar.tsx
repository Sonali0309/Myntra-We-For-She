import React from 'react';
import { X, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface MoodboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  pinnedProducts: Product[];
  onAddToCart: (product: Product) => void;
  onUnpin: (productId: string) => void;
}

export const MoodboardSidebar: React.FC<MoodboardSidebarProps> = ({
  isOpen,
  onClose,
  pinnedProducts,
  onAddToCart,
  onUnpin
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="border-b border-gray-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart size={20} className="text-purple-600" />
                <h2 className="text-lg font-semibold text-gray-900">Moodboard</h2>
                <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium">
                  {pinnedProducts.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-1">Your pinned inspiration items</p>
          </div>

          {/* Pinned Products */}
          <div className="flex-1 overflow-y-auto p-4">
            {pinnedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Heart size={48} className="mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">No items pinned yet</p>
                <p className="text-sm text-center">Pin products from chat to create your inspiration board!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pinnedProducts.map((product) => (
                  <div key={product.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex gap-3">
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <span className="font-medium text-purple-600">
                            ₹{product.discount 
                              ? product.price - (product.price * product.discount / 100)
                              : product.price
                            }
                          </span>
                          {product.discount && (
                            <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => onAddToCart(product)}
                            className="flex-1 bg-purple-600 text-white py-2 px-3 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium flex items-center justify-center gap-1"
                          >
                            <ShoppingCart size={14} />
                            Add to Cart
                          </button>
                          <button
                            onClick={() => onUnpin(product.id)}
                            className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                          >
                            Unpin
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};