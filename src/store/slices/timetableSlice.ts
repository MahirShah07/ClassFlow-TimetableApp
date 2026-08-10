import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Lecture } from '../../types';
import { ALL_TIMETABLES, type BatchId } from '../../data/timetables';

interface TimetableState {
  lectures: Lecture[];
  currentBatch: BatchId | null;
  lastUpdated: string;
}

const initialState: TimetableState = {
  lectures: [],
  currentBatch: null,
  lastUpdated: new Date().toISOString(),
};

const timetableSlice = createSlice({
  name: 'timetable',
  initialState,
  reducers: {
    setBatch(state, action: PayloadAction<BatchId>) {
      state.lectures = ALL_TIMETABLES[action.payload] as Lecture[];
      state.currentBatch = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
  },
});

export const { setBatch } = timetableSlice.actions;
export default timetableSlice.reducer;

