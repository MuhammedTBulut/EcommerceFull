// Unified API client for storefront
// Provides both a lightweight REST wrapper (apiClient) and a structured domain client (ecommerceClient)
// Automatically injects Authorization header when auth token exists in localStorage (browser only)

export interface ApiRequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
  cache?: RequestCache;
  next?: any;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:5095';

// Utility slugify (for client side category slug mapping)
export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

async function request<T = any>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  const token = getAuthToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}/api${path.startsWith('/') ? '' : '/'}${path}`.replace(/\/api\/api/, '/api'), {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: options.cache,
    next: options.next,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }
  // 204 No Content
  if (res.status === 204) return undefined as T;
  try {
    return await res.json();
  } catch {
    return undefined as T;
  }
}

export const apiClient = {
  get: <T=any>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T=any>(path: string, body?: any) => request<T>(path, { method: 'POST', body }),
  put: <T=any>(path: string, body?: any) => request<T>(path, { method: 'PUT', body }),
  delete: <T=any>(path: string) => request<T>(path, { method: 'DELETE' }),
};

// Domain specific client (used by hooks) ------------------------------------
export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number;
  categoryName: string;
  imageUrl?: string;
  description?: string;
  stock?: number;
}

export const ecommerceClient = {
  products: {
    list: (params?: any) => {
      const searchParams = new URLSearchParams();
      if (params) {
        const mapping: Record<string,string> = {
          categoryId: 'categoryId', search: 'search', minPrice: 'minPrice', maxPrice: 'maxPrice',
          sortBy: 'sortBy', sortOrder: 'sortOrder', limit: 'pageSize', offset: 'offset'
        };
        Object.entries(params).forEach(([k,v]) => {
          if (v === undefined || v === null || v === '') return;
          if (k === 'offset' && params.limit) {
            // convert offset -> page
            const page = Math.floor(v as number / params.limit) + 1;
            searchParams.set('page', String(page));
            searchParams.set('pageSize', String(params.limit));
          } else if (k in mapping) {
            searchParams.set(mapping[k], String(v));
          }
        });
      }
      return apiClient.get(`/products?${searchParams.toString()}`);
    },
    featured: (limit = 8) => apiClient.get(`/products/featured?limit=${limit}`),
    retrieve: (id: string | number) => apiClient.get(`/products/${id}`),
    search: (q: string) => apiClient.get(`/products/search?q=${encodeURIComponent(q)}`),
    byCategory: (categoryId: number, page = 1, pageSize = 20) => apiClient.get(`/products/category/${categoryId}?page=${page}&pageSize=${pageSize}`),
    byCategorySlug: async (slug: string, page = 1, pageSize = 20) => {
      // Map slug to category list (client side) then fetch by id
      const categories = await ecommerceClient.categories.list();
      const match = (categories as any[]).find(c => slugify(c.name) === slug);
      if (!match) throw new Error('Kategori bulunamadı');
      return ecommerceClient.products.byCategory(match.id, page, pageSize);
    },
  },
  categories: {
    list: () => apiClient.get('/categories'),
    retrieve: (id: string | number) => apiClient.get(`/categories/${id}`),
    findBySlug: async (slug: string) => {
      const list = await ecommerceClient.categories.list();
      return (list as any[]).find(c => slugify(c.name) === slug) || null;
    }
  },
  heroSections: {
    list: () => apiClient.get('/hero-sections'),
    featured: () => apiClient.get('/hero-sections') // same endpoint returns active list
  },
  promotions: {
    list: () => apiClient.get('/promotions'),
    retrieve: (id: number) => apiClient.get(`/promotions/${id}`),
    active: () => apiClient.get('/promotions'), // assuming endpoint returns only active or we filter client side
  },
  banners: {
    list: () => apiClient.get('/banners').catch(() => []), // fallback empty if public endpoint not yet exposed
  },
  site: {
    companyInfo: () => apiClient.get('/sitesettings/company-info'),
    statistics: () => apiClient.get('/sitesettings/statistics'),
    trust: () => apiClient.get('/sitesettings/trust-values'),
    services: () => apiClient.get('/sitesettings/services'),
    config: async () => {
      const [companyInfo, statistics, trust, services] = await Promise.all([
        apiClient.get('/sitesettings/company-info').catch(() => null),
        apiClient.get('/sitesettings/statistics').catch(() => null),
        apiClient.get('/sitesettings/trust-values').catch(() => null),
        apiClient.get('/sitesettings/services').catch(() => null),
      ]);
      return { companyInfo, statistics, trustValues: trust, services };
    }
  },
  auth: {
    login: (data: { email: string; password: string }) => apiClient.post('/auth/login', data),
    register: (data: any) => apiClient.post('/auth/register', data),
    logout: async () => { if (typeof window !== 'undefined') localStorage.removeItem('auth_token'); return true; }
  },
  orders: {
    list: () => apiClient.get('/orders'),
    getById: (id: number) => apiClient.get(`/orders/${id}`),
    create: (data: any) => apiClient.post('/orders', data),
    recent: () => apiClient.get('/orders?limit=5').catch(() => []),
  },
  productComments: {
    list: (productId: number) => apiClient.get(`/ProductComments/${productId}`),
    create: (productId: number, data: { content: string; rating: number }) => apiClient.post(`/ProductComments/${productId}`, data),
    stats: (productId: number) => apiClient.get(`/ProductComments/${productId}/stats`)
  },
  support: {
    list: (page = 1, pageSize = 10) => apiClient.get(`/support-tickets?page=${page}&pageSize=${pageSize}`),
    detail: (id: number) => apiClient.get(`/support-tickets/${id}`),
    create: (data: any) => apiClient.post('/support-tickets', data),
    reply: (id: number, data: any) => apiClient.post(`/support-tickets/${id}/reply`, data)
  },
  wishlist: {
    list: () => apiClient.get('/wishlists'),
    add: (productId: number) => apiClient.post(`/wishlists/${productId}`),
    remove: (productId: number) => apiClient.delete(`/wishlists/${productId}`),
    check: (productId: number) => apiClient.get(`/wishlists/check/${productId}`)
  }
};

export type { Product as ProductType };