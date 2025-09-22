import React from 'react';
import { Plus, Users, MessageCircle, Globe, Crown } from 'lucide-react';
import { Room } from '../types';

interface RoomListProps {
  rooms: Room[];
  onSelectRoom: (room: Room) => void;
  onCreateRoom: () => void;
}

export const RoomList: React.FC<RoomListProps> = ({ rooms, onSelectRoom, onCreateRoom }) => {
  return (
    <div className="h-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">Style Squad</h1>
          <button
            onClick={onCreateRoom}
            className="p-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>
        <p className="text-sm text-gray-600">Shop together with friends & family</p>
      </div>
      
      <div className="overflow-y-auto">
        {rooms.map(room => {
          const lastMessage = room.messages[room.messages.length - 1];
          
          return (
            <div
              key={room.id}
              onClick={() => onSelectRoom(room)}
              className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                  {room.name.charAt(0)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-gray-900 truncate">{room.name}</h3>
                      {room.isPublic && (
                        <Globe size={14} className="text-green-500" />
                      )}
                      {room.createdBy !== '1' && (
                        <Crown size={14} className="text-yellow-500" />
                      )}
                    </div>
                    {lastMessage && (
                      <span className="text-xs text-gray-500">
                        {lastMessage.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={14} className="text-gray-400" />
                    <span className="text-xs text-gray-600">
                      {room.members.map(m => m.name).join(', ')}
                    </span>
                  </div>
                  
                  {lastMessage && (
                    <div className="flex items-center gap-2">
                      <MessageCircle size={12} className="text-gray-400" />
                      <p className="text-sm text-gray-600 truncate">
                        {lastMessage.userName}: {lastMessage.content}
                      </p>
                    </div>
                  )}
                  
                  {room.sharedCart.length > 0 && (
                    <div className="mt-2 flex items-center gap-1">
                      <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                      <span className="text-xs text-pink-600 font-medium">
                        {room.sharedCart.length} items in cart
                      </span>
                    </div>
                  )}
                  
                  {room.moodboard.length > 0 && (
                    <div className="mt-1 flex items-center gap-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-xs text-purple-600 font-medium">
                        {room.moodboard.length} pinned items
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {rooms.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <MessageCircle size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">No rooms yet</p>
            <p className="text-sm">Create your first room to start shopping with friends!</p>
          </div>
        )}
      </div>
    </div>
  );
};