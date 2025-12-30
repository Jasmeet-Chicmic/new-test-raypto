import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { clearAuthToken } from "../slices/authSlice";
import { setLoggedIn } from "../slices/uiSlice";
import { disconnectWallet } from "../../providers/AppKitProvider";

const baseUrl = import.meta.env.VITE_API_BASE_URL || "https://api.example.com";

const baseQuery = fetchBaseQuery({
    baseUrl: baseUrl,
    prepareHeaders: (headers, { getState }) => {
        // Don't overwrite if authorization header is already set (e.g., for email verification)
        if (!headers.get("authorization")) {
            const token = getState().auth.token;
            if (token) headers.set("authorization", `${token}`);
        }
        return headers;
    },
});

const baseQueryWithInterceptor = async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);

    if ("error" in result) {
        const status = result?.error?.status;
        const errorData = result?.error?.data;

        // Global 401 Unauthorized handler - logout user for all APIs
        if (status === 401 || errorData?.type === "UNAUTHORIZED") {
            console.log("Session expired. Please login again.");
            api.dispatch(clearAuthToken());
            api.dispatch(setLoggedIn(false));
            disconnectWallet();
        } else {
            console.log(errorData?.message || errorData?.error || "An error occurred.");
        }
    }

    return result;
};

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithInterceptor,
    tagTypes: [
        "Example",
        "BetsHistory",
        "GamblingLimits",
        "DepositLimits",
        "SelfAssessment",
        "BudgetCalculator",
        "GameConfigsList",
    ],
    endpoints: () => ({}),
});

export const emptySplitApi = baseApi;
