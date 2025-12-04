import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  isPurchased: boolean;
}

interface ShoppingListState {
  items: ShoppingItem[];
}

const initialState: ShoppingListState = {
  items: [],
};

const STORAGE_KEY = '@shopping_list';

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Omit<ShoppingItem, 'id' | 'isPurchased'>>) => {
      const newItem: ShoppingItem = {
        ...action.payload,
        id: Date.now().toString(),
        isPurchased: false,
      };
      state.items.push(newItem);
      shoppingListSlice.caseReducers.saveToStorage(state);
    },
    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.isPurchased = !item.isPurchased;
      shoppingListSlice.caseReducers.saveToStorage(state);
    },
    editItem: (state, action: PayloadAction<{ id: string; name: string; quantity: number }>) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
      }
      shoppingListSlice.caseReducers.saveToStorage(state);
    },
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      shoppingListSlice.caseReducers.saveToStorage(state);
    },
    loadFromStorage: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },
    saveToStorage: (state) => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state.items)).catch(() => {});
    },
  },
});

export const { addItem, togglePurchased, editItem, deleteItem, loadFromStorage } = shoppingListSlice.actions;
export default shoppingListSlice.reducer;