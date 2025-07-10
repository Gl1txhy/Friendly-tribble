import { Activity, UserExpertise } from '../types';

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Central Park Summer Concert',
    description: 'Join us for an amazing outdoor concert featuring local artists in the heart of Central Park. Bring your blankets and enjoy music under the stars.',
    category: 'Music',
    isFree: true,
    isTopEvent: true,
    location: {
      address: 'Central Park, 5th Ave',
      city: 'New York',
      state: 'NY',
      lat: 40.7829,
      lng: -73.9654
    },
    date: '2024-06-15',
    time: '7:00 PM',
    organizer: 'NYC Parks Department',
    tags: ['outdoor', 'music', 'family-friendly'],
    rating: 4.8,
    attendeeCount: 1250
  },
  {
    id: '2',
    title: 'Food Truck Festival',
    description: 'Sample the best food trucks in the city all in one location. From gourmet burgers to artisanal ice cream, there\'s something for everyone.',
    category: 'Food',
    isFree: false,
    isTopEvent: true,
    price: 15,
    location: {
      address: 'Brooklyn Bridge Park',
      city: 'Brooklyn',
      state: 'NY',
      lat: 40.7023,
      lng: -73.9969
    },
    date: '2024-06-20',
    time: '11:00 AM',
    organizer: 'Brooklyn Events Co.',
    tags: ['food', 'outdoor', 'family'],
    rating: 4.6,
    attendeeCount: 800
  },
  {
    id: '3',
    title: 'Art Gallery Opening: Modern Expressions',
    description: 'Discover emerging artists in this exclusive gallery opening featuring contemporary art and installations.',
    category: 'Art',
    isFree: true,
    isTopEvent: false,
    location: {
      address: '123 Gallery St',
      city: 'New York',
      state: 'NY',
      lat: 40.7505,
      lng: -73.9934
    },
    date: '2024-06-18',
    time: '6:00 PM',
    organizer: 'Modern Art Gallery',
    tags: ['art', 'indoor', 'culture'],
    rating: 4.3,
    attendeeCount: 150
  },
  {
    id: '4',
    title: 'Golden Gate Park Yoga',
    description: 'Start your morning with a peaceful yoga session in the beautiful Golden Gate Park. All levels welcome.',
    category: 'Fitness',
    isFree: true,
    isTopEvent: false,
    location: {
      address: 'Golden Gate Park',
      city: 'San Francisco',
      state: 'CA',
      lat: 37.7694,
      lng: -122.4862
    },
    date: '2024-06-16',
    time: '8:00 AM',
    organizer: 'SF Wellness Group',
    tags: ['fitness', 'outdoor', 'wellness'],
    rating: 4.7,
    attendeeCount: 75
  },
  {
    id: '5',
    title: 'Tech Meetup: AI and the Future',
    description: 'Join industry leaders discussing the latest trends in artificial intelligence and machine learning.',
    category: 'Technology',
    isFree: false,
    isTopEvent: true,
    price: 25,
    location: {
      address: '456 Tech Center',
      city: 'San Francisco',
      state: 'CA',
      lat: 37.7849,
      lng: -122.4094
    },
    date: '2024-06-22',
    time: '2:00 PM',
    organizer: 'Bay Area Tech Group',
    tags: ['technology', 'networking', 'professional'],
    rating: 4.9,
    attendeeCount: 200
  },
  {
    id: '6',
    title: 'Austin Music Festival',
    description: 'Experience the best of Austin\'s music scene with live performances from local and touring bands.',
    category: 'Music',
    isFree: false,
    isTopEvent: true,
    price: 45,
    location: {
      address: 'Zilker Park',
      city: 'Austin',
      state: 'TX',
      lat: 30.2672,
      lng: -97.7431
    },
    date: '2024-06-25',
    time: '12:00 PM',
    organizer: 'Austin Music Events',
    tags: ['music', 'festival', 'outdoor'],
    rating: 4.8,
    attendeeCount: 5000
  },
  {
    id: '7',
    title: 'Community Farmers Market',
    description: 'Fresh produce, local crafts, and artisanal goods from community vendors. Support local businesses!',
    category: 'Community',
    isFree: true,
    isTopEvent: false,
    location: {
      address: 'Downtown Square',
      city: 'Austin',
      state: 'TX',
      lat: 30.2642,
      lng: -97.7369
    },
    date: '2024-06-17',
    time: '9:00 AM',
    organizer: 'Austin Community Group',
    tags: ['community', 'food', 'local'],
    rating: 4.4,
    attendeeCount: 300
  },
  {
    id: '8',
    title: 'Beach Volleyball Tournament',
    description: 'Competitive beach volleyball tournament open to all skill levels. Prizes for winners!',
    category: 'Sports',
    isFree: false,
    isTopEvent: false,
    price: 20,
    location: {
      address: 'Santa Monica Beach',
      city: 'Santa Monica',
      state: 'CA',
      lat: 34.0195,
      lng: -118.4912
    },
    date: '2024-06-19',
    time: '10:00 AM',
    organizer: 'Beach Sports LA',
    tags: ['sports', 'outdoor', 'competition'],
    rating: 4.5,
    attendeeCount: 120
  }
];

export const mockExpertise: UserExpertise[] = [
  {
    id: '1',
    activityId: '1',
    userId: 'user1',
    userName: 'Sarah M.',
    expertise: 'I\'ve been attending these concerts for 5 years. Best spots are near the bandshell but arrive early!',
    rating: 5,
    comment: 'Amazing atmosphere and great sound quality',
    createdAt: '2024-06-10'
  },
  {
    id: '2',
    activityId: '1',
    userId: 'user2',
    userName: 'Mike R.',
    expertise: 'Local musician here - the acoustics in this area of the park are phenomenal for outdoor shows.',
    rating: 5,
    comment: 'Perfect venue for live music',
    createdAt: '2024-06-12'
  },
  {
    id: '3',
    activityId: '2',
    userId: 'user3',
    userName: 'Jennifer L.',
    expertise: 'Food blogger with 10+ years experience. The Korean BBQ truck and the artisan ice cream are must-tries!',
    rating: 4,
    comment: 'Great variety but can get crowded',
    createdAt: '2024-06-08'
  },
  {
    id: '4',
    activityId: '4',
    userId: 'user4',
    userName: 'David Chen',
    expertise: 'Certified yoga instructor. This location offers perfect morning light and peaceful surroundings.',
    rating: 5,
    comment: 'Best outdoor yoga spot in SF',
    createdAt: '2024-06-11'
  },
  {
    id: '5',
    activityId: '5',
    userId: 'user5',
    userName: 'Alex Thompson',
    expertise: 'AI researcher at a major tech company. These meetups are great for networking and learning about cutting-edge research.',
    rating: 5,
    comment: 'High-quality speakers and great networking',
    createdAt: '2024-06-09'
  }
];

export const categories = [
  'All',
  'Music',
  'Food',
  'Art',
  'Fitness',
  'Technology',
  'Community',
  'Sports'
];

export const states = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];