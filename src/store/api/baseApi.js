import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      return headers;
    },
  }),
  tagTypes: ["Example"],
  endpoints: () => ({}),
});

export const emptySplitApi = baseApi;

export const healthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    healthCheck: builder.query({
      query: () => "/health",
      providesTags: ["Example"],
    }),
  }),
  overrideExisting: false,
});

export const { useHealthCheckQuery } = healthApi;

