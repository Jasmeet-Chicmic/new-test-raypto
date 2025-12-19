import {baseApi} from "./baseApi";
import {API_ENDPOINTS, HTTP_METHODS} from "../constants/apiEndpoints";
import {setAuthToken, clearAuthToken} from "../slices/authSlice";

export const chatApi = baseApi.injectEndpoints({
 endpoints: (builder) => ({
  getChatRooms: builder.query({
   query: (params) => ({
    url: API_ENDPOINTS.CHAT.CHAT_ROOMS.url,
    method: HTTP_METHODS.GET,
    params,
   }),
  }),
  getChatMessages: builder.query({
   query: (params) => ({
    url: API_ENDPOINTS.CHAT.MESSAGES.url,
    method: HTTP_METHODS.GET,
    params,
   }),
  }),
  getUsers: builder.query({
   query: (params) => ({
    url: API_ENDPOINTS.USER.GET_USERS.url,
    method: HTTP_METHODS.GET,
    params,
   }),
  }),
  editChatMessage: builder.mutation({
   query: ({chatMessageId, message}) => ({
    url: API_ENDPOINTS.CHAT.MESSAGES.url,
    method: HTTP_METHODS.PUT,
    body: {chatMessageId, message},
   }),
  }),
 }),
 overrideExisting: false,
});

export const {
 useGetChatRoomsQuery,
 useGetChatMessagesQuery,
 useLazyGetUsersQuery,
 useEditChatMessageMutation,
} = chatApi;
