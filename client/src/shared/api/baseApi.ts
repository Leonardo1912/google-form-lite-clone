import { createApi } from '@reduxjs/toolkit/query/react';
import { graphqlBaseQuery } from './graphqlBaseQuery';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: graphqlBaseQuery({
    baseUrl: import.meta.env.VITE_GRAPHQL_URL ?? 'http://localhost:4000/graphql',
  }),
  tagTypes: ['Forms', 'Form', 'Responses'],
  endpoints: () => ({}),
});
