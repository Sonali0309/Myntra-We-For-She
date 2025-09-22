import { User, Product, Room, Message } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'You', avatar: '👩🏻' },
  { id: '2', name: 'Sarah', avatar: '👩🏽‍🦱' },
  { id: '3', name: 'Mom', avatar: '👩🏻‍🦳' },
  { id: '4', name: 'Emma', avatar: '👱🏻‍♀️' },
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Floral Summer Dress',
    brand: 'Zara',
    price: 2499,
    discount: 20,
    images: ['https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Dresses',
    inStock: true
  },
  {
    id: 'p2',
    name: 'Denim Jacket',
    brand: "Levi's",
    price: 3999,
    discount: 15,
    images: ['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'Jackets',
    inStock: true
  },
  {
    id: 'p3',
    name: 'Bohemian Maxi Dress',
    brand: 'H&M',
    price: 1899,
    images: ['https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg'],
    sizes: ['S', 'M', 'L'],
    category: 'Dresses',
    inStock: true
  },
  {
    id: 'p4',
    name: 'White Sneakers',
    brand: 'Nike',
    price: 4599,
    discount: 10,
    images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg'],
    sizes: ['6', '7', '8', '9', '10'],
    category: 'Shoes',
    inStock: true
  },
  {
    id: 'p5',
    name: 'Cropped Blazer',
    brand: 'Mango',
    price: 3299,
    images: ['https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg'],
    sizes: ['S', 'M', 'L'],
    category: 'Blazers',
    inStock: true
  },
  {
    id: 'p6',
    name: 'High-Waisted Jeans',
    brand: 'Forever 21',
    price: 1799,
    discount: 25,
    images: ['https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg'],
    sizes: ['26', '28', '30', '32'],
    category: 'Jeans',
    inStock: true
  }
];

export const currentUser = mockUsers[0];

export const mockRooms: Room[] = [
  {
    id: 'room1',
    name: "Girls' Trip to Goa 🏖️",
    members: [mockUsers[0], mockUsers[1], mockUsers[3]],
    createdBy: '1',
    description: 'Planning outfits for our beach vacation',
    messages: [
      {
        id: 'm1',
        userId: '2',
        userName: 'Sarah',
        userAvatar: '👩🏽‍🦱',
        content: 'Hey girls! Found some perfect beach outfits for our trip!',
        type: 'text',
        timestamp: new Date(Date.now() - 300000)
      }
    ],
    sharedCart: [],
    moodboard: []
  },
  {
    id: 'room2',
    name: 'Mom & Me Shopping 💕',
    members: [mockUsers[0], mockUsers[2]],
    createdBy: '1',
    description: 'Finding the perfect wedding guest outfit',
    messages: [
      {
        id: 'm2',
        userId: '3',
        userName: 'Mom',
        userAvatar: '👩🏻‍🦳',
        content: 'Which dress do you think would look better for the wedding?',
        type: 'text',
        timestamp: new Date(Date.now() - 600000)
      }
    ],
    sharedCart: [],
    moodboard: []
  },
  {
    id: 'room3',
    name: '✨ Style Influencer Room',
    members: [mockUsers[0], mockUsers[1], mockUsers[2], mockUsers[3]],
    createdBy: '2',
    description: 'Latest fashion trends and styling tips',
    isPublic: true,
    messages: [
      {
        id: 'm3',
        userId: '2',
        userName: 'Sarah',
        userAvatar: '👩🏽‍🦱',
        content: 'Welcome to my style room! Today we\'re exploring summer trends 🌞',
        type: 'text',
        timestamp: new Date(Date.now() - 900000)
      }
    ],
    sharedCart: [],
    moodboard: ['p1', 'p3', 'p5']
  }
];