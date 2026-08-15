export interface Seller {
  id: number;
  name: string;
  email: string;
  phone: string;
  pets?: Pet[];
  applications?: Application[];
}

export interface Pet {
  id: number;
  sellerId: number;
  name: string;
  age: number;
  species: string;
  breed: string;
  gender: string;
  description: string;
  adoptionFee: number;
  status: 'available' | 'adopted';
  createdAt: string;
  updatedAt: string;
  seller?: Seller;
  applications?: Application[];
}

export interface Application {
  id: number;
  petId: number;
  sellerId: number;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  seller?: Seller;
  pet?: Pet;
}

export interface Payment {
  id: number;
  sellerId: number;
  petId: number;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  date: string;
}

export interface AuthResponse {
  access_token: string;
  seller?: Seller;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface CreatePetPayload {
  name: string;
  age: number;
  species: string;
  breed: string;
  gender: string;
  description: string;
  adoptionFee: number;
}

export interface UpdatePetPayload extends Partial<CreatePetPayload> {}

export interface CreatePaymentPayload {
  petId: number;
  amount: number;
  status?: 'pending' | 'completed' | 'failed';
  transactionId?: string;
}

export interface UpdateApplicationStatusPayload {
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface PetFilterQuery {
  page?: number;
  limit?: number;
  species?: string;
  status?: string;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total?: number;
  page?: number;
  limit?: number;
}
