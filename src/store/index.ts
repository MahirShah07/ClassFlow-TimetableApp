import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, createMigrate } from 'redux-persist';
import timetableReducer from './slices/timetableSlice';
import settingsReducer from './slices/settingsSlice';

const customStorage = {
  getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key: string, item: string) => {
    localStorage.setItem(key, item);
    return Promise.resolve();
  },
  removeItem: (key: string) => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

// Migrations — bump `version` whenever a persisted default changes.
// Each key is the VERSION the user is migrating TO.
const migrations = {
  // v1 → v2: force 24-hour format ON for everyone
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  2: (state: any) => ({
    ...state,
    settings: { ...state.settings, timeFormat24h: true },
  }),
};

const persistConfig = {
  key: 'root',
  version: 2, // bump this whenever you add a new migration above
  storage: customStorage,
  whitelist: ['settings'],
  migrate: createMigrate(migrations, { debug: false }),
};

const rootReducer = combineReducers({
  timetable: timetableReducer,
  settings: settingsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
