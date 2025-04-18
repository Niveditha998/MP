import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    }),
    endpoints: (builder) => ({
        createProduct: builder.mutation<{ productId: string }, FormData>({
            query: (form) => ({
                url: 'create-listing',
                method: 'POST',
                body: form,
            }),
        }),
    }),
});

export const { useCreateProductMutation } = apiSlice;