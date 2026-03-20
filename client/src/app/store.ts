import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/shared/api/baseApi';
import { builderReducer } from '@/features/form-builder/model/builder.slice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    builder: builderReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
