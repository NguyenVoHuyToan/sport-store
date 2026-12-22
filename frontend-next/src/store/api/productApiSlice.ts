import { apiSlice } from './apiSlice';
import { ProductListSchema, ProductSchema, ZodProduct } from '../../shared/schemas';

type ProductQuery = {
  category?: string;
  brand?: string;
};

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ZodProduct[], string | ProductQuery | void>({
      query: (query) => {
        const filters = typeof query === 'string' ? { category: query } : query || {};
        const params = new URLSearchParams();
        if (filters.category && filters.category !== 'All') params.set('category', filters.category);
        if (filters.brand) params.set('brand', filters.brand);
        const search = params.toString();
        return search ? `/products?${search}` : '/products';
      },
      // Zod validation inside transformResponse ensures the data shape matches what the frontend expects
      transformResponse: (response: unknown) => {
        return ProductListSchema.parse(response);
      },
      // Provides tags for caching, so we can invalidate them locally if we add a product, reducing server hit
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: 'Product' as const, id: _id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),

    getProductById: builder.query<ZodProduct, string>({
      query: (id) => `/products/${id}`,
      transformResponse: (response: unknown) => {
        return ProductSchema.parse(response);
      },
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),

    addReview: builder.mutation<ZodProduct, { id: string; review: { rating: number; comment: string } }>({
      query: ({ id, review }) => ({
        url: `/products/${id}/review`,
        method: 'POST',
        body: review,
      }),
      // Invalidates the specific product cache so the next query re-fetches the updated reviews
      invalidatesTags: (result, error, { id }) => [{ type: 'Product', id }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useAddReviewMutation,
} = productApiSlice;
