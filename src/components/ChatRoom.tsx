import React, { useState, useRef, useEffect } from 'react';
import { Send, Plus, ShoppingCart, Users, BarChart3, Heart, Globe, Crown } from 'lucide-react';
import { Room, Product, Message, Poll, PollOption } from '../types';
import { ChatMessage } from './ChatMessage';
import { currentUser, mockProducts } from '../data/mockData';

interface ChatRoomProps {
  room: Room;
  onUpdateRoom: (room: Room) => void;
  onOpenProducts: () => void;
  onOpenCart: () => void;
  onOpenMoodboard?: () => void;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({ 
  room, 
  onUpdateRoom, 
  onOpenProducts,
  onOpenCart,
  onOpenMoodboard
}) => {
  const [message, setMessage] = useState('');
  const [showPollCreator, setShowPollCreator] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [room.messages]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        content: message,
        type: 'text',
        timestamp: new Date()
      };

      const updatedRoom = {
        ...room,
        messages: [...room.messages, newMessage]
      };

      onUpdateRoom(updatedRoom);
      setMessage('');
    }
  };

  const handleShareProduct = (product: Product) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: `Check out this ${product.name}! What do you think?`,
      type: 'product',
      timestamp: new Date(),
      productId: product.id
    };

    const updatedRoom = {
      ...room,
      messages: [...room.messages, newMessage]
    };

    onUpdateRoom(updatedRoom);
  };

  const handleAddToCart = (product: Product) => {
    const newCartItem = {
      productId: product.id,
      product,
      quantity: 1,
      size: product.sizes[0],
      addedBy: currentUser.name,
      addedAt: new Date()
    };

    const updatedRoom = {
      ...room,
      sharedCart: [...room.sharedCart, newCartItem]
    };

    onUpdateRoom(updatedRoom);
  };

  const handlePin = (productId: string) => {
    const updatedRoom = {
      ...room,
      moodboard: [...room.moodboard, productId]
    };

    onUpdateRoom(updatedRoom);
  };

  const handleCreatePoll = () => {
    if (pollQuestion.trim() && pollOptions.filter(opt => opt.trim()).length >= 2) {
      const poll: Poll = {
        id: Date.now().toString(),
        question: pollQuestion,
        options: pollOptions
          .filter(opt => opt.trim())
          .map((option, index): PollOption => ({
            id: `${Date.now()}_${index}`,
            text: option,
            votes: []
          })),
        createdBy: currentUser.id,
        createdAt: new Date()
      };

      const newMessage: Message = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        content: 'Created a poll for everyone to vote!',
        type: 'poll',
        timestamp: new Date(),
        pollData: poll
      };

      const updatedRoom = {
        ...room,
        messages: [...room.messages, newMessage]
      };

      onUpdateRoom(updatedRoom);
      setShowPollCreator(false);
      setPollQuestion('');
      setPollOptions(['', '']);
    }
  };

  const handleVote = (pollId: string, optionId: string) => {
    const updatedMessages = room.messages.map(msg => {
      if (msg.pollData?.id === pollId) {
        const updatedPoll = {
          ...msg.pollData,
          options: msg.pollData.options.map(option => {
            if (option.id === optionId) {
              // Remove user's previous votes from all options
              const cleanedOptions = msg.pollData!.options.map(opt => ({
                ...opt,
                votes: opt.votes.filter(userId => userId !== currentUser.id)
              }));
              
              // Add user's vote to selected option
              return {
                ...option,
                votes: [...option.votes.filter(userId => userId !== currentUser.id), currentUser.id]
              };
            }
            return {
              ...option,
              votes: option.votes.filter(userId => userId !== currentUser.id)
            };
          })
        };

        return {
          ...msg,
          pollData: updatedPoll
        };
      }
      return msg;
    });

    const updatedRoom = {
      ...room,
      messages: updatedMessages
    };

    onUpdateRoom(updatedRoom);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-semibold text-gray-900">{room.name}</h2>
              {room.isPublic && (
                <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                  <Globe size={12} />
                  <span>Public Room</span>
                </div>
              )}
              {room.createdBy !== currentUser.id && (
                <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                  <Crown size={12} />
                  <span>Influencer</span>
                </div>
              )}
            </div>
            {room.description && (
              <p className="text-sm text-gray-600 mb-1">{room.description}</p>
            )}
            <div className="flex items-center gap-2">
              <Users size={14} className="text-gray-400" />
              <span className="text-sm text-gray-600">
                {room.members.map(m => m.name).join(', ')}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCart}
              className="relative p-2 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
            >
              <ShoppingCart size={20} />
              {room.sharedCart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {room.sharedCart.length}
                </span>
              )}
            </button>
            
            {room.moodboard.length > 0 && (
              <button 
                onClick={onOpenMoodboard}
                className="relative p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <Heart size={20} />
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {room.moodboard.length}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {room.messages.map(msg => {
          const product = msg.productId ? mockProducts.find(p => p.id === msg.productId) : undefined;
          return (
            <ChatMessage
              key={msg.id}
              message={msg}
              product={product}
              isCurrentUser={msg.userId === currentUser.id}
              onAddToCart={handleAddToCart}
              onPin={handlePin}
              onVote={handleVote}
            />
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Poll Creator */}
      {showPollCreator && (
        <div className="border-t border-gray-200 p-4 bg-purple-50">
          <h3 className="font-medium text-gray-900 mb-3">Create a Poll</h3>
          
          <input
            type="text"
            placeholder="What's your question?"
            value={pollQuestion}
            onChange={(e) => setPollQuestion(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          
          <div className="space-y-2 mb-3">
            {pollOptions.map((option, index) => (
              <input
                key={index}
                type="text"
                placeholder={`Option ${index + 1}`}
                value={option}
                onChange={(e) => {
                  const newOptions = [...pollOptions];
                  newOptions[index] = e.target.value;
                  setPollOptions(newOptions);
                }}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            ))}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setPollOptions([...pollOptions, ''])}
              className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Add Option
            </button>
            <button
              onClick={handleCreatePoll}
              className="px-4 py-1 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Create Poll
            </button>
            <button
              onClick={() => setShowPollCreator(false)}
              className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <button
            onClick={onOpenProducts}
            className="p-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Plus size={18} />
          </button>
          <button
            onClick={() => setShowPollCreator(!showPollCreator)}
            className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <BarChart3 size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          />
          <button
            onClick={handleSendMessage}
            className="p-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};