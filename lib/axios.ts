import axios from 'axios';
import type {
  RegisterPayload,
  LoginPayload,
  CreatePetPayload,
  UpdatePetPayload,
  CreatePaymentPayload,
  UpdateApplicationStatusPayload,
  PetFilterQuery,
} from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

// Axios instance
export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT on client side
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('pet_sellers_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response error handler
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('pet_sellers_token');
      localStorage.removeItem('pet_sellers_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  },
);

// Server-side axios (with token passed explicitly)
export const serverApi = (token: string) =>
  axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

export const extractListData = <T>(
  payload: unknown,
  keys: string[] = [],
): T[] => {
  if (Array.isArray(payload)) return payload as T[];
  if (!payload || typeof payload !== 'object') return [];

  const record = payload as Record<string, unknown>;

  for (const candidate of [record.data, ...keys.map((key) => record[key])]) {
    if (Array.isArray(candidate)) return candidate as T[];
  }

  if (record.data && typeof record.data === 'object') {
    const nested = record.data as Record<string, unknown>;

    for (const candidate of [nested.data, ...keys.map((key) => nested[key])]) {
      if (Array.isArray(candidate)) return candidate as T[];
    }

    const nestedArrays = Object.values(nested).filter(Array.isArray);
    if (nestedArrays.length === 1) return nestedArrays[0] as T[];
  }

  const arrays = Object.values(record).filter(Array.isArray);
  if (arrays.length === 1) return arrays[0] as T[];

  return [];
};

// ─── AUTH ─────────────────────────────────────────────────────────────────────
// Axios Call #1: Register
export const registerSeller = (data: RegisterPayload) =>
  api.post('/sellers/register', data);

// Axios Call #2: Login
export const loginSeller = (data: LoginPayload) =>
  api.post('/sellers/login', data);

// ─── PETS ─────────────────────────────────────────────────────────────────────
// Axios Call #3: Get pets (with filters) – used for SSR & CSR
export const getPets = (params?: PetFilterQuery, token?: string) => {
  if (token) return serverApi(token).get('/sellers/pets', { params });
  return api.get('/sellers/pets', { params });
};

// Axios Call #4: Get single pet – SSR dynamic route
export const getPet = (petId: number, token?: string) => {
  if (token) return serverApi(token).get(`/sellers/pets/${petId}`);
  return api.get(`/sellers/pets/${petId}`);
};

// Axios Call #5: Create pet
export const createPet = (data: CreatePetPayload) =>
  api.post('/sellers/pets', data);

// Axios Call #6: Update pet (full update)
export const updatePet = (petId: number, data: UpdatePetPayload) =>
  api.put(`/sellers/pets/${petId}`, data);

// Axios Call #7: Patch pet status
export const updatePetStatus = (petId: number, status: 'available' | 'adopted') =>
  api.patch(`/sellers/pets/${petId}/status`, { status });

// Axios Call #8: Delete pet
export const deletePet = (petId: number) =>
  api.delete(`/sellers/pets/${petId}`);

// ─── APPLICATIONS ─────────────────────────────────────────────────────────────
// Axios Call #9: Get applications (SSR)
export const getApplications = (
  params?: { page?: number; limit?: number },
  token?: string,
) => {
  if (token) return serverApi(token).get('/sellers/applications', { params });
  return api.get('/sellers/applications', { params });
};

// Axios Call #10: Update application status (PATCH)
export const updateApplicationStatus = (
  appId: number,
  data: UpdateApplicationStatusPayload,
) => api.patch(`/sellers/applications/${appId}`, data);

// ─── PAYMENTS ─────────────────────────────────────────────────────────────────
// Axios Call #11: Create payment (POST)
export const createPayment = (data: CreatePaymentPayload) =>
  api.post('/sellers/payments', data);

// Axios Call #12: Get payment history (GET)
export const getPayments = (
  params?: { page?: number; limit?: number },
  token?: string,
) => {
  if (token) return serverApi(token).get('/sellers/payments', { params });
  return api.get('/sellers/payments', { params });
};

// ─── SELLERS ──────────────────────────────────────────────────────────────────
// Axios Call #13: Get all sellers (SSR)
export const getAllSellers = (token?: string) => {
  if (token) return serverApi(token).get('/sellers');
  return api.get('/sellers');
};

// Axios Call #14: Get single seller (SSR dynamic route)
export const getSellerById = (id: number, token?: string) => {
  if (token) return serverApi(token).get(`/sellers/${id}`);
  return api.get(`/sellers/${id}`);
};

// ─── IMAGE UPLOAD ─────────────────────────────────────────────────────────────
export const uploadImage = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/sellers/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const getImageUrl = (filename: string) =>
  `${BASE_URL}/sellers/getimage/${filename}`;
