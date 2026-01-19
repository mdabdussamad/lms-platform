// features/ui/uiSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}

export interface Modal {
  id: string;
  isOpen: boolean;
  props?: any;
}

interface UIState {
  isLoading: boolean;
  loadingText?: string;
  notifications: Notification[];
  modals: Modal[];
  sidebarOpen: boolean;
  theme: "light" | "dark" | "system";
  currentPage: string;
}

const initialState: UIState = {
  isLoading: false,
  loadingText: undefined,
  notifications: [],
  modals: [],
  sidebarOpen: false,
  theme: "light",
  currentPage: "/",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean | { isLoading: boolean; text?: string }>) => {
      if (typeof action.payload === "boolean") {
        state.isLoading = action.payload;
        state.loadingText = undefined;
      } else {
        state.isLoading = action.payload.isLoading;
        state.loadingText = action.payload.text;
      }
    },

    addNotification: (state, action: PayloadAction<Omit<Notification, "id"> | Notification>) => {
      const notification = {
        ...action.payload,
        id: "id" in action.payload ? action.payload.id : Date.now().toString(),
      };
      state.notifications.push(notification);
    },

    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },

    clearNotifications: (state) => {
      state.notifications = [];
    },

    openModal: (state, action: PayloadAction<{ id: string; props?: any }>) => {
      const existingModal = state.modals.find((m) => m.id === action.payload.id);
      if (existingModal) {
        existingModal.isOpen = true;
        existingModal.props = action.payload.props;
      } else {
        state.modals.push({
          id: action.payload.id,
          isOpen: true,
          props: action.payload.props,
        });
      }
    },

    closeModal: (state, action: PayloadAction<string>) => {
      const modal = state.modals.find((m) => m.id === action.payload);
      if (modal) {
        modal.isOpen = false;
      }
    },

    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    setTheme: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme = action.payload;
      // You might want to also update localStorage or cookies here
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", action.payload);
      }
    },

    setCurrentPage: (state, action: PayloadAction<string>) => {
      state.currentPage = action.payload;
    },

    resetUI: () => initialState,
  },
});

// Helper actions (these can be used as thunks or in components)
export const showSuccess = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "success",
    message,
    duration,
  });

export const showError = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "error",
    message,
    duration,
  });

export const showWarning = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "warning",
    message,
    duration,
  });

export const showInfo = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "info",
    message,
    duration,
  });

export const {
  setLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  openModal,
  closeModal,
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setCurrentPage,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
