import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function Bai7() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const removeTask = (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <TextInput value={task} onChangeText={setTask} placeholder="Nhập công việc..." style={styles.input} />
      <Button title="Thêm" onPress={addTask} />
      <FlatList
        data={tasks}
        renderItem={({ item, index }) => (
          <TouchableOpacity onLongPress={() => removeTask(index)} style={styles.item}>
            <Text>{item}</Text>
            <Text style={{ color: 'red' }} onPress={() => removeTask(index)}>❌</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8, borderRadius: 8 },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f2f2f2',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
});
