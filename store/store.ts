// store/store.ts
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import persistStorage from "@/lib/persistStorage"; // ← new import

import authReducer from "@/features/auth/authSlice";
import courseReducer from "@/features/courses/courseSlice";
import enrollmentReducer from "@/features/enrollments/enrollmentSlice";
import uiReducer from "@/features/ui/uiSlice";

const persistConfig = {
  key: "root",
  storage: persistStorage, // safe for SSR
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