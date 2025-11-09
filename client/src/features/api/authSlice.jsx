import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { backend_url } from '../../config/config';

export const authSlice = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({ baseUrl: `${backend_url}/auth` }),
    endpoints: (builder) => ({
        getUsersPag: builder.mutation({
            query: (page) => ({
                url: '/users',
                method: 'POST',
                body: { page }
            })

        }),
        login: builder.mutation({
            query: (credentials) => ({
                url: '/login',
                method: 'POST',
                body: { credentials },
            }),
        })
    }),
})

export const { useGetUsersMutation, useLoginMutation } = authSlice;