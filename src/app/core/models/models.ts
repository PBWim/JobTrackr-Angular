export interface JobApplication {
  id: number;
  companyName: string;
  roleTitle: string;
  country: string;
  jobUrl?: string;
  notes?: string;
  status: string;
  source: string;
  appliedDate: string;
  followUpDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateJobApplication {
  companyName: string;
  roleTitle: string;
  country: string;
  jobUrl?: string;
  notes?: string;
  status: number;
  source: number;
  appliedDate: string;
  followUpDate?: string;
}

export interface DashboardStats {
  totalApplications: number;
  totalResponses: number;
  totalInterviews: number;
  totalOffers: number;
  responseRate: number;
  byStatus: { [key: string]: number };
  byCountry: { [key: string]: number };
}

export interface AuthResponse {
  token: string;
  fullName: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export const APPLICATION_STATUSES = [
  { value: 0, label: 'Applied' },
  { value: 1, label: 'Screening' },
  { value: 2, label: 'Interview' },
  { value: 3, label: 'Technical Test' },
  { value: 4, label: 'Offer' },
  { value: 5, label: 'Rejected' },
  { value: 6, label: 'Withdrawn' }
];

export const APPLICATION_SOURCES = [
  { value: 0, label: 'LinkedIn' },
  { value: 1, label: 'Direct' },
  { value: 2, label: 'Recruiter' },
  { value: 3, label: 'Indeed' },
  { value: 4, label: 'Referral' },
  { value: 5, label: 'Other' }
];
