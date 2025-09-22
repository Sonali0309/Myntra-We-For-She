import React, { useState } from 'react';
import { Message, Product, Poll } from '../types';
import { ProductCard } from './ProductCard';
import { PollComponent } from './PollComponent';

interface ChatMessageProps {
  message: Message;
  product?: Product;
  isCurrentUser: boolean;
  onAddToCart: (product: Product) => void;
  onPin: (productId: string) => void;
  onVote: (pollId: string, optionId: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  product,
  isCurrentUser,
  onAddToCart,
  onPin,
  onVote
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex mb-4 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? 'order-2' : 'order-1'}`}>
        
        {!isCurrentUser && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{message.userAvatar}</span>
            <span className="text-sm font-medium text-gray-700">{message.userName}</span>
          </div>
        )}

        {message.type === 'text' && (
          <div className={`p-3 rounded-2xl ${
            isCurrentUser 
              ? 'bg-pink-600 text-white rounded-br-md' 
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          }`}>
            <p className="text-sm">{message.content}</p>
            <p className={`text-xs mt-1 ${isCurrentUser ? 'text-pink-200' : 'text-gray-500'}`}>
              {formatTime(message.timestamp)}
            </p>
          </div>
        )}

        {message.type === 'product' && product && (
          <div className="space-y-2">
            <div className={`p-2 rounded-2xl text-sm ${
              isCurrentUser 
                ? 'bg-pink-600 text-white rounded-br-md' 
                : 'bg-gray-100 text-gray-900 rounded-bl-md'
            }`}>
              {message.content}
            </div>
            <ProductCard 
              product={product} 
              onAddToCart={onAddToCart}
              onPin={onPin}
              compact 
            />
          </div>
        )}

        {message.type === 'poll' && message.pollData && (
          <div className="space-y-2">
            <div className={`p-2 rounded-2xl text-sm ${
              isCurrentUser 
                ? 'bg-pink-600 text-white rounded-br-md' 
                : 'bg-gray-100 text-gray-900 rounded-bl-md'
            }`}>
              {message.content}
            </div>
            <PollComponent 
              poll={message.pollData} 
              onVote={onVote}
            />
          </div>
        )}
      </div>
    </div>
  );
};