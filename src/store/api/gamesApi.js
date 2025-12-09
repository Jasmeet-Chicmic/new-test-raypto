import { API_ENDPOINTS } from '../constants/apiEndpoints';
import { baseApi } from './baseApi';

export const GAME_HISTORY_TYPE = {
  ALL: 1,
  USER: 2,
  BIG_WINS: 3,
};

export const gamesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBetsHistory: builder.query({
      query: ({ type = GAME_HISTORY_TYPE.ALL, limit = 10, sortKey = 'createdAt', sortDirection = -1, page = 0 }) => {
        const params = new URLSearchParams({
          type: type.toString(),
          limit: limit.toString(),
          sortKey,
          sortDirection: sortDirection.toString(),
        });
        
        // Add pagination offset if page is provided
        if (page > 0) {
          params.append('skip', (page * limit).toString());
        }
        
        return {
          url: `${API_ENDPOINTS.GAMES.BETS_HISTORY.url}?${params.toString()}`,
          method: 'GET',
        };
      },
      providesTags: ['BetsHistory'],
    }),
  }),
  overrideExisting: false,
});

export const { useGetBetsHistoryQuery, useLazyGetBetsHistoryQuery } = gamesApi;
