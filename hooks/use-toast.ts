// components/hooks/use-toast.ts
"use client";

import * as React from "react";

export type ToastVariant = "default" | "destructive" | "success" | "warning";

export interface ToastProps {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: ToastVariant;
  action?: React.ReactNode;
  duration?: number;
  onOpenChange?: (open: boolean) => void;
}

export interface Toast extends ToastProps {
  id: string;
  open: boolean;
}

const TOAST_LIMIT = 5;
const TOAST_REMOVE_DELAY = 1000;

type ActionType =
  | {
      type: "ADD_TOAST";
      toast: Toast;
    }
  | {
      type: "UPDATE_TOAST";
      toast: Partial<Toast> & { id: string };
    }
  | {
      type: "DISMISS_TOAST";
      toastId?: string;
    }
  | {
      type: "REMOVE_TOAST";
      toastId?: string;
    };

interface State {
  toasts: Toast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: State, action: ActionType): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      if (toastId) {
        addToRemoveQueue(toastId);
        return {
          ...state,
          toasts: state.toasts.map((t) => (t.id === toastId ? { ...t, open: false } : t)),
        };
      }

      return {
        ...state,
        toasts: state.toasts.map((t) => ({ ...t, open: false })),
      };
    }

    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: ActionType) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

function toast(props: ToastProps) {
  const id = Math.random().toString(36).substring(2, 9);

  const update = (props: ToastProps) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });

  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  // Auto-dismiss if duration is provided
  if (props.duration !== undefined && props.duration > 0) {
    setTimeout(() => dismiss(), props.duration);
  }

  return {
    id,
    dismiss,
    update,
  };
}

// Toast helper functions
toast.success = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "success",
    duration: props.duration ?? 5000,
  });
};

toast.error = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "destructive",
    duration: props.duration ?? 5000,
  });
};

toast.warning = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "warning",
    duration: props.duration ?? 5000,
  });
};

toast.info = (props: ToastProps) => {
  return toast({
    ...props,
    variant: "default",
    duration: props.duration ?? 3000,
  });
};

toast.dismiss = (toastId?: string) => {
  dispatch({ type: "DISMISS_TOAST", toastId });
};

toast.promise = <T>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string | ((data: T) => string);
    error: string | ((error: unknown) => string);
  },
  options?: Omit<ToastProps, "title">,
) => {
  const loadingId = toast({
    title: messages.loading,
    variant: "default",
    duration: 0, // No auto-dismiss for loading
    ...options,
  });

  promise
    .then((data) => {
      const successMessage =
        typeof messages.success === "function" ? messages.success(data) : messages.success;

      toast.success({
        title: successMessage,
        ...options,
      });
    })
    .catch((error) => {
      const errorMessage =
        typeof messages.error === "function" ? messages.error(error) : messages.error;

      toast.error({
        title: errorMessage,
        ...options,
      });
    })
    .finally(() => {
      toast.dismiss(loadingId.id);
    });
};

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: toast.dismiss,
    success: toast.success,
    error: toast.error,
    warning: toast.warning,
    info: toast.info,
    promise: toast.promise,
  };
}

export { useToast, toast };
