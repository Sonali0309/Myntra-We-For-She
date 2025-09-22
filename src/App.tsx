import React, { useState } from 'react';
import { RoomList } from './components/RoomList';
import { ChatRoom } from './components/ChatRoom';
import { CartSidebar } from './components/CartSidebar';
import { ProductBrowser } from './components/ProductBrowser';
import { MoodboardSidebar } from './components/MoodboardSidebar';
import { Room, Product, CartItem } from './types';
import { mockRooms, mockProducts } from './data/mockData';

function App() {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMoodboardOpen, setIsMoodboardOpen] = useState(false);

  const handleSelectRoom = (room: Room) => {
    const currentRoom = rooms.find(r => r.id === room.id) || room;
    setSelectedRoom(currentRoom);
  };

  const handleUpdateRoom = (updatedRoom: Room) => {
    setRooms(prevRooms => 
      prevRooms.map(room => 
        room.id === updatedRoom.id ? updatedRoom : room
      )
    );
    setSelectedRoom(updatedRoom);
  };

  const handleCreateRoom = () => {
    const newRoom: Room = {
      id: `room_${Date.now()}`,
      name: 'New Style Room',
      createdBy: currentUser.id,
      description: 'A new collaboration space for shopping together',
      members: [{ id: '1', name: 'You', avatar: '👩🏻' }],
      messages: [],
      sharedCart: [],
      moodboard: []
    };
    
    setRooms(prevRooms => [...prevRooms, newRoom]);
    setSelectedRoom(newRoom);
  };

  const handleShareProduct = (product: Product) => {
    if (selectedRoom) {
      const newMessage = {
        id: Date.now().toString(),
        userId: '1',
        userName: 'You',
        userAvatar: '👩🏻',
        content: `Check out this ${product.name}! What do you think?`,
        type: 'product' as const,
        timestamp: new Date(),
        productId: product.id
      };

      const updatedRoom = {
        ...selectedRoom,
        messages: [...selectedRoom.messages, newMessage]
      };

      handleUpdateRoom(updatedRoom);
    }
    setIsProductsOpen(false);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (selectedRoom) {
      const updatedCart = selectedRoom.sharedCart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      );

      const updatedRoom = {
        ...selectedRoom,
        sharedCart: updatedCart
      };

      handleUpdateRoom(updatedRoom);
    }
  };

  const handleRemoveCartItem = (productId: string) => {
    if (selectedRoom) {
      const updatedCart = selectedRoom.sharedCart.filter(item => item.productId !== productId);
      
      const updatedRoom = {
        ...selectedRoom,
        sharedCart: updatedCart
      };

      handleUpdateRoom(updatedRoom);
    }
  };

  const handlePin = (productId: string) => {
    if (selectedRoom) {
      const updatedRoom = {
        ...selectedRoom,
        moodboard: [...selectedRoom.moodboard, productId]
      };

      handleUpdateRoom(updatedRoom);
    }
  };

  const handleUnpin = (productId: string) => {
    if (selectedRoom) {
      const updatedRoom = {
        ...selectedRoom,
        moodboard: selectedRoom.moodboard.filter(id => id !== productId)
      };

      handleUpdateRoom(updatedRoom);
    }
  };

  const handleAddToCartFromMoodboard = (product: Product) => {
    if (selectedRoom) {
      const newCartItem = {
        productId: product.id,
        product,
        quantity: 1,
        size: product.sizes[0],
        addedBy: currentUser.name,
        addedAt: new Date()
      };

      const updatedRoom = {
        ...selectedRoom,
        sharedCart: [...selectedRoom.sharedCart, newCartItem]
      };

      handleUpdateRoom(updatedRoom);
    }
  };

  const getPinnedProducts = (): Product[] => {
    if (!selectedRoom) return [];
    return selectedRoom.moodboard
      .map(productId => mockProducts.find(p => p.id === productId))
      .filter(Boolean) as Product[];
  };

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Room List */}
      <div className="w-80 flex-shrink-0">
        <RoomList
          rooms={rooms}
          onSelectRoom={handleSelectRoom}
          onCreateRoom={handleCreateRoom}
        />
      </div>

      {/* Chat Area */}
      <div className="flex-1">
        {selectedRoom ? (
          <ChatRoom
            room={selectedRoom}
            onUpdateRoom={handleUpdateRoom}
            onOpenProducts={() => setIsProductsOpen(true)}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenMoodboard={() => setIsMoodboardOpen(true)}
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-gray-100">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-4">💬</div>
              <h2 className="text-xl font-semibold mb-2">Welcome to Style Squad</h2>
              <p className="text-gray-600">Select a room to start shopping with friends!</p>
            </div>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={selectedRoom?.sharedCart || []}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
      />

      {/* Product Browser */}
      <ProductBrowser
        isOpen={isProductsOpen}
        onClose={() => setIsProductsOpen(false)}
        products={mockProducts}
        onShareProduct={handleShareProduct}
        onPin={handlePin}
      />

      {/* Moodboard Sidebar */}
      <MoodboardSidebar
        isOpen={isMoodboardOpen}
        onClose={() => setIsMoodboardOpen(false)}
        pinnedProducts={getPinnedProducts()}
        onAddToCart={handleAddToCartFromMoodboard}
        onUnpin={handleUnpin}
      />
    </div>
  );
}

export default App;