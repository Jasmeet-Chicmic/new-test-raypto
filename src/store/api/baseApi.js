import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) headers.set("authorization", `${token}`);
    return headers;
  },
});

const baseQueryWithInterceptor = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if ("error" in result) {
    const status = result?.error?.status;
    const errorData = result?.error?.data;

    if (status === 401) {
      console.log("Session expired. Please login again.");
      // localStorage.removeItem("token");
      // window.location.href = ROUTES.LOGIN;
    } else {
      console.log(
        errorData?.message || errorData?.error || "An error occurred."
      );
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithInterceptor,
  tagTypes: ["Example", "BetsHistory"],
  endpoints: () => ({}),
});

export const emptySplitApi = baseApi;
