import { configureStore } from '@reduxjs/toolkit';
import shoppingListReducer from './shoppingListSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadFromStorage } from './shoppingListSlice';

const STORAGE_KEY = '@shopping_list';

export const store = configureStore({
  reducer: {
    shoppingList: shoppingListReducer,
  },
});

// Load saved items when app starts
store.dispatch(async (dispatch) => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved) {
      const items = JSON.parse(saved);
      dispatch(loadFromStorage(items));
    }
  } catch (e) {
    console.log('Failed to load shopping list');
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;