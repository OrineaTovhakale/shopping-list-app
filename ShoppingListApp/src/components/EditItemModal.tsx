import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useAppDispatch } from '../hooks/hooks';
import { editItem } from '../store/shoppingListSlice';
import { ShoppingItem } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  item: ShoppingItem | null;
}

export default function EditItemModal({ visible, onClose, item }: Props) {
  const [name, setName] = useState(item?.name || '');
  const [quantity, setQuantity] = useState(item?.quantity.toString() || '1');
  const dispatch = useAppDispatch();

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter item name');
      return;
    }
    if (!item) return;

    dispatch(editItem({
      id: item.id,
      name: name.trim(),
      quantity: parseInt(quantity) || 1,
    }));
    onClose();
  };

  if (!item) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Edit Item</Text>

          <TextInput
            style={styles.input}
            placeholder="Item name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
          />

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.save} onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: '#111', padding: 25, borderRadius: 20, width: '90%', borderWidth: 1, borderColor: '#00d4ff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00d4ff', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#222', color: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, fontSize: 18 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cancel: { padding: 15 },
  cancelText: { color: '#888', fontSize: 18 },
  save: { backgroundColor: '#00d4ff', paddingHorizontal: 40, paddingVertical: 15, borderRadius: 12 },
  saveText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});