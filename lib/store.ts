// // lib/store.ts
// import { configureStore } from "@reduxjs/toolkit";
// import authReducer from "@/features/auth/authSlice";
// import courseReducer from "@/features/courses/courseSlice";
// import enrollmentReducer from "@/features/enrollments/enrollmentSlice";
// import uiReducer from "@/features/ui/uiSlice";

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     courses: courseReducer,
//     enrollments: enrollmentReducer,
//     ui: uiReducer,
//   },
// });

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

// lib/store.ts - UPDATED WITH PERSIST
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/authSlice";
import courseReducer from "@/features/courses/courseSlice";
import enrollmentReducer from "@/features/enrollments/enrollmentSlice";
import uiReducer from "@/features/ui/uiSlice";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { combineReducers } from "redux";

// Persist configuration
const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["auth", "ui"], // Only persist auth and ui states
};

const rootReducer = combineReducers({
  auth: authReducer,
  courses: courseReducer,
  enrollments: enrollmentReducer,
  ui: uiReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
