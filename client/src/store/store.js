import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../store/slices/userSlice";
import songReducer from "../store/slices/songSlice";
import playlistReducer from "../store/slices/playlistSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    song: songReducer,
    playlist: playlistReducer,
   
  },
});