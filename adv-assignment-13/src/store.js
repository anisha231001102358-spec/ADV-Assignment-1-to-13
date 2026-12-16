import { configureStore, createSlice, createAsyncThunk, createSelector } from "@reduxjs/toolkit";

const savedStudents = JSON.parse(localStorage.getItem("students")) || [
  { id: 1, name: "Anisha Ghosh", roll: "101", semester: "4", section: "A" },
  { id: 2, name: "Rahul Das", roll: "102", semester: "4", section: "A" },
  { id: 3, name: "Priya Roy", roll: "103", semester: "4", section: "B" }
];

export const loadStudents = createAsyncThunk(
  "students/load",
  async () => savedStudents
);

const studentsSlice = createSlice({
  name: "students",
  initialState: { list: savedStudents, loading: false },
  reducers: {
    addStudent: (state, action) => {
      state.list.push({ ...action.payload, id: Date.now() });
    },
    editStudent: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteStudent: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loadStudents.pending, state => {
        state.loading = true;
      })
      .addCase(loadStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      });
  }
});

const attendanceSlice = createSlice({
  name: "attendance",
  initialState: JSON.parse(localStorage.getItem("attendance")) || [],
  reducers: {
    markAttendance: (state, action) => {
      const { studentId, date, subject, status } = action.payload;
      const existing = state.find(
        a => a.studentId === studentId && a.date === date && a.subject === subject
      );

      if (existing) {
        existing.status = status;
      } else {
        state.push({ ...action.payload, id: Date.now() + Math.random() });
      }
    }
  }
});

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    date: new Date().toISOString().slice(0, 10),
    subject: "Computer Science",
    semester: "4",
    section: "A",
    search: ""
  },
  reducers: {
    updateFilter: (state, action) => {
      state[action.payload.key] = action.payload.value;
    }
  }
});

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: ["Computer Science", "Mathematics", "English", "Data Structures"],
  reducers: {
    addSubject: (state, action) => {
      if (!state.includes(action.payload)) state.push(action.payload);
    }
  }
});

export const selectStudents = state => state.students.list;
export const selectAttendance = state => state.attendance;

export const selectAttendanceSummary = createSelector(
  [selectStudents, selectAttendance],
  (students, attendance) => students.map(student => {
    const records = attendance.filter(a => a.studentId === student.id);
    const present = records.filter(a => a.status === "P").length;
    return {
      ...student,
      total: records.length,
      present,
      percentage: records.length
        ? Math.round((present / records.length) * 100)
        : 0
    };
  })
);

export const { addStudent, editStudent, deleteStudent } = studentsSlice.actions;
export const { markAttendance } = attendanceSlice.actions;
export const { updateFilter } = filtersSlice.actions;
export const { addSubject } = subjectsSlice.actions;

export const store = configureStore({
  reducer: {
    students: studentsSlice.reducer,
    attendance: attendanceSlice.reducer,
    filters: filtersSlice.reducer,
    subjects: subjectsSlice.reducer
  }
});

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("students", JSON.stringify(state.students.list));
  localStorage.setItem("attendance", JSON.stringify(state.attendance));
});