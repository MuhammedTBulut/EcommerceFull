import { fetchUtils } from 'react-admin';

// Base API - use admin endpoints for admin panel
const apiUrl = 'http://localhost:5095/api';

const httpClient = async (url, options = {}) => {
  const token = localStorage.getItem('auth_token');
  const opts = {
    ...options,
    user: { authenticated: !!token, token: `Bearer ${token}` }
  };
  return fetchUtils.fetchJson(url, opts);
};

// Map admin panel resources to correct API endpoints
const getResourceUrl = (resource) => {
  const adminResources = {
    'users': 'admin/users',
    'roles': 'admin/roles',
    'useractivities': 'admin/user-activities',
    'products': 'admin/products', 
    'categories': 'admin/categories',
    'herosections': 'hero-sections',  // Uses HeroController
    'orders': 'orders/admin/all',    // Special case for orders
    'promotions': 'admin/promotions', // Uses AdminPromotionsController
    'analytics': 'analytics',        // Uses AnalyticsController
    'sitesettings': 'sitesettings',  // Uses SiteSettingsController
    'comments': 'productcomments/admin/all',  // Uses ProductCommentsController admin endpoints
    'supporttickets': 'admin/support-tickets',  // Uses AdminSupportTicketsController
    'banners': 'admin/banners'       // Uses AdminBannersController
  };
  
  return adminResources[resource] || resource;
};

export const dataProvider = {
  getList: async (resource, params) => {
    const { page, perPage } = params.pagination;
    const { filter } = params;
    
    // Special handling for users with filtering
    if (resource === 'users') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      // Add filters
      if (filter.q) searchParams.append('search', filter.q);
      if (filter.role) searchParams.append('role', filter.role);
      if (typeof filter.gender === 'boolean') searchParams.append('gender', filter.gender.toString());
      
      const url = `${apiUrl}/admin/users?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.users || [], 
        total: json.totalCount || 0 
      };
    }
    
    // Special handling for roles - returns simple array
    if (resource === 'roles') {
      const url = `${apiUrl}/admin/roles`;
      const { json } = await httpClient(url);
      return { 
        data: json || [], 
        total: json?.length || 0 
      };
    }
    
    // Special handling for user activities
    if (resource === 'useractivities') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      const url = `${apiUrl}/admin/user-activities?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.activities || [], 
        total: json.totalCount || 0 
      };
    }
    
    // Special handling for promotions
    if (resource === 'promotions') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      // Add filters
      if (filter.q) searchParams.append('search', filter.q);
      if (typeof filter.isActive === 'boolean') searchParams.append('isActive', filter.isActive.toString());
      if (filter.type !== undefined) searchParams.append('type', filter.type.toString());
      if (filter.status !== undefined) searchParams.append('status', filter.status.toString());
      
      const url = `${apiUrl}/admin/promotions?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.promotions || [], 
        total: json.totalCount || 0 
      };
    }
    
    // Special handling for orders
    if (resource === 'orders') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      const url = `${apiUrl}/orders/admin/all?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.data || [], 
        total: json.total || 0 
      };
    }
    
    // Special handling for comments
    if (resource === 'comments') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      const url = `${apiUrl}/productcomments/admin/all?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.data || [], 
        total: json.total || 0 
      };
    }
    
    // Special handling for support tickets
    if (resource === 'supporttickets') {
      const searchParams = new URLSearchParams();
      searchParams.append('page', page.toString());
      searchParams.append('pageSize', perPage.toString());
      
      const url = `${apiUrl}/admin/support-tickets?${searchParams.toString()}`;
      const { json } = await httpClient(url);
      return { 
        data: json.tickets || [], 
        total: json.totalCount || 0 
      };
    }
    
    // Special handling for analytics - only overview endpoint
    if (resource === 'analytics') {
      const { json } = await httpClient(`${apiUrl}/analytics/overview`);
      // Return analytics data as a list with one item
      return { 
        data: [{ id: 1, ...json }], 
        total: 1 
      };
    }
    
    // Special handling for hero sections - returns simple array
    if (resource === 'herosections') {
      const url = `${apiUrl}/hero-sections`;
      const { json } = await httpClient(url);
      return { 
        data: json || [], 
        total: json?.length || 0 
      };
    }
    
    const resourceUrl = getResourceUrl(resource);
    
    // Add search/filter parameters
    const searchParams = new URLSearchParams();
    searchParams.append('page', page.toString());
    searchParams.append('pageSize', perPage.toString());
    
    if (params.filter) {
      Object.keys(params.filter).forEach(key => {
        if (params.filter[key] !== null && params.filter[key] !== undefined && params.filter[key] !== '') {
          searchParams.append(key, params.filter[key]);
        }
      });
    }
    
    if (params.sort) {
      searchParams.append('sortField', params.sort.field);
      searchParams.append('sortOrder', params.sort.order);
    }
    
    const finalUrl = `${apiUrl}/${resourceUrl}?${searchParams.toString()}`;
    const { json } = await httpClient(finalUrl);
    
    return { 
      data: json.data || json || [], 
      total: json.total || json.length || 0 
    };
  },

  getOne: async (resource, params) => {
    // Special handling for orders
    if (resource === 'orders') {
      const { json } = await httpClient(`${apiUrl}/orders/${params.id}`);
      return { data: json };
    }
    
    // Special handling for comments
    if (resource === 'comments') {
      const { json } = await httpClient(`${apiUrl}/productcomments/admin/${params.id}`);
      return { data: json };
    }
    
    // Special handling for support tickets
    if (resource === 'supporttickets') {
      const { json } = await httpClient(`${apiUrl}/supporttickets/${params.id}`);
      return { data: json };
    }
    
    // Special handling for analytics
    if (resource === 'analytics') {
      const { json } = await httpClient(`${apiUrl}/analytics/overview`);
      return { data: { id: 1, ...json } };
    }
    
    // Special handling for site settings
    if (resource === 'sitesettings') {
      if (params.id === 1) {
        const { json } = await httpClient(`${apiUrl}/sitesettings/company-info`);
        return { data: { id: 1, type: 'company-info', ...json } };
      } else if (params.id === 2) {
        const { json } = await httpClient(`${apiUrl}/sitesettings/statistics`);
        return { data: { id: 2, type: 'statistics', ...json } };
      } else if (params.id === 3) {
        const { json } = await httpClient(`${apiUrl}/sitesettings/social-media`);
        return { data: { id: 3, type: 'social-media', ...json } };
      }
    }
    
    const resourceUrl = getResourceUrl(resource);
    const { json } = await httpClient(`${apiUrl}/${resourceUrl}/${params.id}`);
    return { data: json };
  },

  getMany: async (resource, params) => {
    const resourceUrl = getResourceUrl(resource);
    const results = await Promise.all(
      params.ids.map(id => 
        httpClient(`${apiUrl}/${resourceUrl}/${id}`).catch(() => null)
      )
    );
    return { data: results.filter(r => r).map(r => r.json) };
  },

  getManyReference: function(resource, params){ 
    return this.getList(resource, params); 
  },

  create: async (resource, params) => {
    // Read-only resources that don't support creation
    if (resource === 'analytics' || resource === 'sitesettings' || resource === 'comments' || resource === 'supporttickets') {
      throw new Error(`${resource} does not support creation`);
    }
    
    const resourceUrl = getResourceUrl(resource);
    const { json } = await httpClient(`${apiUrl}/${resourceUrl}`, { 
      method: 'POST', 
      body: JSON.stringify(params.data) 
    });
    return { 
      data: { 
        ...params.data, 
        id: json.id ?? json.data?.id ?? Date.now() 
      } 
    };
  },

  update: async (resource, params) => {
    // Special handling for orders (status update)
    if (resource === 'orders' && params.data.status) {
      await httpClient(`${apiUrl}/orders/${params.id}/status`, { 
        method: 'PUT', 
        body: JSON.stringify({ status: params.data.status }) 
      });
      return { data: { ...params.data } };
    }
    
    // Read-only resources that don't support updates
    if (resource === 'analytics' || resource === 'comments' || resource === 'supporttickets') {
      throw new Error(`${resource} does not support updates`);
    }
    
    // Special handling for site settings
    if (resource === 'sitesettings') {
      const settingType = params.data.type;
      if (settingType === 'company-info') {
        await httpClient(`${apiUrl}/sitesettings/company-info`, { 
          method: 'PUT', 
          body: JSON.stringify(params.data) 
        });
      } else if (settingType === 'statistics') {
        await httpClient(`${apiUrl}/sitesettings/statistics`, { 
          method: 'PUT', 
          body: JSON.stringify(params.data) 
        });
      } else if (settingType === 'social-media') {
        await httpClient(`${apiUrl}/sitesettings/social-media`, { 
          method: 'PUT', 
          body: JSON.stringify(params.data) 
        });
      }
      return { data: { ...params.data } };
    }
    
    const resourceUrl = getResourceUrl(resource);
    await httpClient(`${apiUrl}/${resourceUrl}/${params.id}`, { 
      method: 'PUT', 
      body: JSON.stringify(params.data) 
    });
    return { data: { ...params.data } };
  },

  updateMany: async (resource, params) => {
    const resourceUrl = getResourceUrl(resource);
    await Promise.all(
      params.ids.map(id => 
        httpClient(`${apiUrl}/${resourceUrl}/${id}`, { 
          method: 'PUT', 
          body: JSON.stringify(params.data) 
        })
      )
    );
    return { data: params.ids };
  },

  delete: async (resource, params) => {
    // Read-only resources that don't support deletion
    if (resource === 'analytics' || resource === 'sitesettings') {
      throw new Error(`${resource} does not support deletion`);
    }
    
    // Special handling for comments
    if (resource === 'comments') {
      await httpClient(`${apiUrl}/productcomments/admin/${params.id}`, { method: 'DELETE' });
      return { data: { id: params.id } };
    }
    
    // Special handling for support tickets
    if (resource === 'supporttickets') {
      await httpClient(`${apiUrl}/supporttickets/${params.id}`, { method: 'DELETE' });
      return { data: { id: params.id } };
    }
    
    const resourceUrl = getResourceUrl(resource);
    await httpClient(`${apiUrl}/${resourceUrl}/${params.id}`, { method: 'DELETE' });
    return { data: { id: params.id } };
  },

  deleteMany: async (resource, params) => {
    // Read-only resources that don't support deletion
    if (resource === 'analytics' || resource === 'sitesettings') {
      throw new Error(`${resource} does not support deletion`);
    }
    
    // Special handling for comments
    if (resource === 'comments') {
      await Promise.all(
        params.ids.map(id => 
          httpClient(`${apiUrl}/productcomments/admin/${id}`, { method: 'DELETE' })
        )
      );
      return { data: params.ids };
    }
    
    // Special handling for support tickets
    if (resource === 'supporttickets') {
      await Promise.all(
        params.ids.map(id => 
          httpClient(`${apiUrl}/supporttickets/${id}`, { method: 'DELETE' })
        )
      );
      return { data: params.ids };
    }
    
    const resourceUrl = getResourceUrl(resource);
    await Promise.all(
      params.ids.map(id => 
        httpClient(`${apiUrl}/${resourceUrl}/${id}`, { method: 'DELETE' })
      )
    );
    return { data: params.ids };
  }
};