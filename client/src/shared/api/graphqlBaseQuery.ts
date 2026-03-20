import type { BaseQueryFn } from '@reduxjs/toolkit/query';

interface GraphqlRequest {
  document: string;
  variables?: Record<string, unknown>;
}

interface GraphqlError {
  message: string;
}

interface GraphqlResponse<TData> {
  data?: TData;
  errors?: GraphqlError[];
}

export const graphqlBaseQuery =
  ({
    baseUrl,
  }: {
    baseUrl: string;
  }): BaseQueryFn<GraphqlRequest, unknown, { status: number | string; data: unknown }> =>
  async ({ document, variables }) => {
    try {
      const response = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: document,
          variables,
        }),
      });

      const result = (await response.json()) as GraphqlResponse<unknown>;

      if (!response.ok || result.errors?.length) {
        return {
          error: {
            status: response.status,
            data: result.errors ?? { message: 'Unknown GraphQL error' },
          },
        };
      }

      return { data: result.data };
    } catch (error) {
      return {
        error: {
          status: 'FETCH_ERROR',
          data: error instanceof Error ? error.message : 'Network request failed.',
        },
      };
    }
  };
