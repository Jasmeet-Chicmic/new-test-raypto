import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";
import {baseApi} from "./baseApi";

export const GAME_HISTORY_TYPE = {
 ALL: 1,
 USER: 2,
 BIG_WINS: 3,
};

export const gamesApi = baseApi.injectEndpoints({
 endpoints: (builder) => ({
  getBetsHistory: builder.query({
   query: ({
    type = GAME_HISTORY_TYPE.ALL,
    limit = 10,
    sortKey = "createdAt",
    sortDirection = -1,
    page = 0,
    gameType,
   }) => {
    const params = new URLSearchParams({
     type: type.toString(),
     limit: limit.toString(),
     sortKey,
     sortDirection: sortDirection.toString(),
    });

    // Add gameType filter if provided
    if (gameType) {
     params.append("gameType", gameType.toString());
    }

    // Add pagination offset if page is provided
    if (page > 0) {
     params.append("skip", (page * limit).toString());
    }

    return {
     url: `${API_ENDPOINTS.GAMES.BETS_HISTORY.url}?${params.toString()}`,
     method: "GET",
    };
   },
   providesTags: ["BetsHistory"],
  }),
  getGameConfigForUser: builder.query({
   query: ({gameType}) => ({
    url: API_ENDPOINTS.GAME_CONFIGS.FETCH_FOR_USER.url,
    method: HTTP_METHODS.GET,
    params: {type: gameType},
   }),
   providesTags: (result, error, {gameType}) => [
    {type: "GameConfig", id: gameType},
   ],
  }),
  getGameConfigsListForUser: builder.query({
   query: ({limit = 10, sortKey = "createdAt", sortDirection = -1} = {}) => ({
    url: API_ENDPOINTS.GAME_CONFIGS.LIST_FOR_USER.url,
    method: HTTP_METHODS.GET,
    params: {limit, sortKey, sortDirection},
   }),
   providesTags: ["GameConfigsList"],
  }),
 }),
 overrideExisting: false,
});

export const {
 useGetBetsHistoryQuery,
 useLazyGetBetsHistoryQuery,
 useGetGameConfigForUserQuery,
 useLazyGetGameConfigForUserQuery,
 useGetGameConfigsListForUserQuery,
 useLazyGetGameConfigsListForUserQuery,
} = gamesApi;
