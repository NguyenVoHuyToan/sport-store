import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '@/shared/api/config';

// Create a custom fetchBaseQuery with auto-retry on failure
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers) => {
    // Add auth token if available (though it currently uses localStorage mostly, it handles fallback)
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Implement max retries for failed API calls, creating standard retry behavior
const staggeredBaseQueryWithRetry = retry(baseQuery, { maxRetries: 3 });

/**
 * Empty api slice for RTK query.
 * We can inject endpoints from other files using `apiSlice.injectEndpoints()`,
 * or define all endpoints directly here.
 */
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: staggeredBaseQueryWithRetry,
  // Tag types define how caching is invalidated
  tagTypes: ['Product', 'Review', 'User', 'Order'],
  endpoints: () => ({
    // Endpoint definitions going here will auto-generate React hooks like useGetProductsQuery()
  }),
});
