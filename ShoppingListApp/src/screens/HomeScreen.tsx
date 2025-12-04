import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useAppSelector, useAppDispatch } from '../hooks/hooks';
import { togglePurchased, deleteItem } from '../store/shoppingListSlice';
import AddItemModal from '../components/AddItemModal';
import EditItemModal from '../components/EditItemModal';

export default function HomeScreen() {
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [search, setSearch] = useState('');

  const items = useAppSelector(state => state.shoppingList.items);
  const dispatch = useAppDispatch();

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const purchasedCount = items.filter(i => i.isPurchased).length;

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setEditModalVisible(true);
  };

  const handleDelete = (item: any) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteItem(item.id));
          },
        },
      ],
      { cancelable: true }
    );
  };

  const clearPurchased = () => {
    if (purchasedCount === 0) return;
    Alert.alert(
      'Clear Purchased Items',
      `Delete ${purchasedCount} purchased item(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            items.filter(i => i.isPurchased).forEach(i => dispatch(deleteItem(i.id)));
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Shopping List</Text>
      <Text style={styles.subtitle}>{items.length} items • {purchasedCount} purchased</Text>

      <TextInput
        style={styles.search}
        placeholder="Search items..."
        placeholderTextColor="#666"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.addButton} onPress={() => setAddModalVisible(true)}>
          <Text style={styles.addButtonText}>+ Add Item</Text>
        </TouchableOpacity>
        {purchasedCount > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={clearPurchased}>
            <Text style={styles.clearText}>Clear Purchased</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items found</Text>
            <Text style={styles.emptySub}>Add something to your list!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <View style={[styles.itemCard, item.isPurchased && styles.itemPurchased]}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={(e) => {
                  e.stopPropagation();
                  dispatch(togglePurchased(item.id));
                }}
              >
                <Text style={styles.checkboxText}>
                  {item.isPurchased ? '✓' : '○'}
                </Text>
              </TouchableOpacity>

              <View style={styles.itemInfo}>
                <Text style={[styles.itemName, item.isPurchased && styles.textPurchased]}>
                  {item.name}
                </Text>
                <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
              </View>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleDelete(item);
                }}
              >
                <Text style={styles.deleteIcon}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <AddItemModal visible={addModalVisible} onClose={() => setAddModalVisible(false)} />
      <EditItemModal
        visible={editModalVisible}
        onClose={() => setEditModalVisible(false)}
        item={editingItem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', marginTop: 50, marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#888', textAlign: 'center', marginBottom: 20 },
  search: { backgroundColor: '#222', color: '#fff', marginHorizontal: 20, padding: 15, borderRadius: 12, fontSize: 16, marginBottom: 15 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20 },
  addButton: { backgroundColor: '#00d4ff', paddingVertical: 18, paddingHorizontal: 30, borderRadius: 30 },
  addButtonText: { color: '#000', fontSize: 18, fontWeight: 'bold' },
  clearButton: { backgroundColor: '#333', paddingVertical: 18, paddingHorizontal: 20, borderRadius: 30 },
  clearText: { color: '#ff3b30', fontWeight: 'bold' },
  list: { paddingHorizontal: 20, paddingBottom: 100 },
  itemCard: { backgroundColor: '#111', borderRadius: 16, padding: 18, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  itemPurchased: { opacity: 0.6 },
  checkbox: { marginRight: 16 },
  checkboxText: { fontSize: 28, color: '#00d4ff' },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 20, color: '#fff', fontWeight: '600' },
  textPurchased: { textDecorationLine: 'line-through', color: '#666' },
  itemQuantity: { fontSize: 14, color: '#888', marginTop: 4 },
  deleteButton: { backgroundColor: '#ff3b30', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  deleteIcon: { color: '#fff', fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { fontSize: 24, color: '#666', marginBottom: 10 },
  emptySub: { fontSize: 16, color: '#444' },
});