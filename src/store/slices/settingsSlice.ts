import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BatchId } from '../../data/timetables';

interface SettingsState {
  theme: 'dark' | 'light';
  autoRefresh: boolean;
  notificationsEnabled: boolean;
  timeFormat24h: boolean;
  selectedBatch: BatchId | null;
}

const initialState: SettingsState = {
  theme: 'light',
  autoRefresh: true,
  notificationsEnabled: true,
  timeFormat24h: true,
  selectedBatch: null,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme(state, action: PayloadAction<'dark' | 'light'>) {
      state.theme = action.payload;
    },
    toggleAutoRefresh(state) {
      state.autoRefresh = !state.autoRefresh;
    },
    toggleNotifications(state) {
      state.notificationsEnabled = !state.notificationsEnabled;
    },
    toggleTimeFormat(state) {
      state.timeFormat24h = !state.timeFormat24h;
    },
    setSelectedBatch(state, action: PayloadAction<BatchId>) {
      state.selectedBatch = action.payload;
    },
  },
});

export const { 
  toggleTheme, 
  setTheme,
  toggleAutoRefresh, 
  toggleNotifications, 
  toggleTimeFormat,
  setSelectedBatch,
} = settingsSlice.actions;
export default settingsSlice.reducer;

