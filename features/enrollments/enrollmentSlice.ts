// features/enrollments/enrollmentSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: string;
  lastAccessedAt?: string;
  amountPaid: number;
  paymentId?: string;
  completed?: boolean;
  completedAt?: string;
}

interface EnrollmentsState {
  enrollments: Enrollment[];
  currentEnrollment: Enrollment | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: EnrollmentsState = {
  enrollments: [],
  currentEnrollment: null,
  isLoading: false,
  error: null,
};

// Fetch user's enrollments
export const fetchUserEnrollments = createAsyncThunk(
  "enrollments/fetchUserEnrollments",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/enrollments?userId=${userId}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch enrollments");
    }
  },
);

// Fetch enrollment by course
export const fetchEnrollmentByCourse = createAsyncThunk(
  "enrollments/fetchEnrollmentByCourse",
  async ({ userId, courseId }: { userId: string; courseId: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/enrollments?userId=${userId}&courseId=${courseId}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return Array.isArray(data) && data.length > 0 ? data[0] : null;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch enrollment");
    }
  },
);

// Create new enrollment
export const createEnrollment = createAsyncThunk(
  "enrollments/createEnrollment",
  async ({ courseId, userId }: { courseId: string; userId: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to create enrollment");
    }
  },
);

// Update enrollment progress
export const updateEnrollmentProgress = createAsyncThunk(
  "enrollments/updateProgress",
  async (
    { enrollmentId, progress }: { enrollmentId: string; progress: number },
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress }),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update enrollment");
    }
  },
);

const enrollmentsSlice = createSlice({
  name: "enrollments",
  initialState,
  reducers: {
    setEnrollments: (state, action: PayloadAction<Enrollment[]>) => {
      state.enrollments = action.payload;
    },
    setCurrentEnrollment: (state, action: PayloadAction<Enrollment | null>) => {
      state.currentEnrollment = action.payload;
    },
    updateLocalProgress: (state, action: PayloadAction<{ courseId: string; progress: number }>) => {
      const enrollment = state.enrollments.find((e) => e.courseId === action.payload.courseId);
      if (enrollment) {
        enrollment.progress = action.payload.progress;
        if (action.payload.progress === 100) {
          enrollment.completed = true;
          enrollment.completedAt = new Date().toISOString();
        }
      }
    },
    markLessonComplete: (state, action: PayloadAction<{ courseId: string; lessonId: string }>) => {
      const enrollment = state.enrollments.find((e) => e.courseId === action.payload.courseId);
      if (enrollment && !enrollment.completedLessons.includes(action.payload.lessonId)) {
        enrollment.completedLessons.push(action.payload.lessonId);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    resetEnrollments: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch User Enrollments
      .addCase(fetchUserEnrollments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserEnrollments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.enrollments = action.payload;
      })
      .addCase(fetchUserEnrollments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Enrollment by Course
      .addCase(fetchEnrollmentByCourse.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchEnrollmentByCourse.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentEnrollment = action.payload;
      })
      .addCase(fetchEnrollmentByCourse.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Enrollment
      .addCase(createEnrollment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createEnrollment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.enrollments.push(action.payload);
        state.currentEnrollment = action.payload;
      })
      .addCase(createEnrollment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Enrollment Progress
      .addCase(updateEnrollmentProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateEnrollmentProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.enrollments.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.enrollments[index] = action.payload;
        }
        if (state.currentEnrollment?.id === action.payload.id) {
          state.currentEnrollment = action.payload;
        }
      })
      .addCase(updateEnrollmentProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setEnrollments,
  setCurrentEnrollment,
  updateLocalProgress,
  markLessonComplete,
  clearError,
  resetEnrollments,
} = enrollmentsSlice.actions;

export default enrollmentsSlice.reducer;
