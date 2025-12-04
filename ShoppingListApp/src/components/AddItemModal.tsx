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
import { addItem } from '../store/shoppingListSlice';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AddItemModal({ visible, onClose }: Props) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter item name');
      return;
    }

    dispatch(addItem({
      name: name.trim(),
      quantity: parseInt(quantity) || 1,
    }));

    setName('');
    setQuantity('1');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Add New Item</Text>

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
            <TouchableOpacity style={styles.add} onPress={handleAdd}>
              <Text style={styles.addText}>Add Item</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modal: { backgroundColor: '#fff', padding: 20, borderRadius: 15, width: '90%' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 18 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between' },
  cancel: { padding: 15 },
  cancelText: { fontSize: 18, color: '#666' },
  add: { backgroundColor: '#00d4ff', padding: 15, borderRadius: 10, minWidth: 100 },
  addText: { color: '#000', fontWeight: 'bold', fontSize: 18, textAlign: 'center' },
});