export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  isFree: boolean;
  isTopEvent: boolean;
  price?: number;
  location: {
    address: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  date: string;
  time: string;
  organizer: string;
  image?: string;
  tags: string[];
  rating: number;
  attendeeCount: number;
}

export interface UserExpertise {
  id: string;
  activityId: string;
  userId: string;
  userName: string;
  expertise: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SearchFilters {
  city: string;
  state: string;
  category: string;
  isFree: boolean | null;
  isTopEvent: boolean | null;
  dateRange: {
    start: string;
    end: string;
  } | null;
}