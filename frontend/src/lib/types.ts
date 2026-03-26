export type User = {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'freelancer';
  skills: string[];
  bio: string;
  profilePicture: string;
  createdAt: string;
  bidsCount?: number;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  budget: number;
  deadline: number; // in days
  clientId: string;
  postedAt: string;
  status: 'open' | 'in-progress' | 'completed';
  imageId?: string;
};

export type Bid = {
  id: string;
  projectId: string;
  freelancerId: string;
  amount: number;
  deliveryDays: number;
  proposal: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
};
