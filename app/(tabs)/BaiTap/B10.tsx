import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function Bai10() {
  const [name, setName] = useState('');
  const [students, setStudents] = useState<string[]>([]);

  const addStudent = () => {
    if (name.trim()) {
      setStudents([...students, name]);
      setName('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Tên sinh viên" value={name} onChangeText={setName} style={styles.input} />
      <Button title="Thêm" onPress={addStudent} />
      <FlatList
        data={students}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Text>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, padding: 8, marginVertical: 10 },
  item: { padding: 10, backgroundColor: '#eee', marginVertical: 5, borderRadius: 8 },
});
