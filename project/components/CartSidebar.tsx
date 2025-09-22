import React from 'react';
import { X, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem
}) => {
  const total = cartItems.reduce((sum, item) => {
    const discountedPrice = item.product.discount 
      ? item.product.price - (item.product.price * item.product.discount / 100)
      : item.product.price;
    return sum + (discountedPrice * item.quantity);
  }, 0);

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
                <ShoppingCart size={20} className="text-pink-600" />
                <h2 className="text-lg font-semibold text-gray-900">Group Cart</h2>
                <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded-full text-xs font-medium">
                  {cartItems.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <ShoppingCart size={48} className="mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">Your cart is empty</p>
                <p className="text-sm text-center">Start adding products from your group chat to see them here!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const discountedPrice = item.product.discount 
                    ? item.product.price - (item.product.price * item.product.discount / 100)
                    : item.product.price;

                  return (
                    <div key={`${item.productId}-${item.size}`} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex gap-3">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 truncate">{item.product.name}</h3>
                          <p className="text-sm text-gray-600">{item.product.brand}</p>
                          <p className="text-xs text-gray-500">Size: {item.size}</p>
                          <p className="text-xs text-purple-600">Added by {item.addedBy}</p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-pink-600">₹{discountedPrice}</span>
                              {item.product.discount && (
                                <span className="text-xs text-gray-400 line-through">₹{item.product.price}</span>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => onUpdateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                                className="p-1 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                                className="p-1 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                              <button
                                onClick={() => onRemoveItem(item.productId)}
                                className="p-1 text-red-500 hover:bg-red-50 rounded-md transition-colors ml-2"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-4">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Total:</span>
                <span className="text-pink-600">₹{total.toLocaleString()}</span>
              </div>
              
              <div className="space-y-2">
                <button className="w-full bg-pink-600 text-white py-3 px-4 rounded-lg hover:bg-pink-700 transition-colors font-medium">
                  Checkout Now
                </button>
                <button className="w-full border border-pink-600 text-pink-600 py-2 px-4 rounded-lg hover:bg-pink-50 transition-colors font-medium">
                  Save for Later
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};