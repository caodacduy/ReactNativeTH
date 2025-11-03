import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function Bai5() {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [tb, setTb] = useState<number | null>(null);

  const tinhTB = () => {
    const avg = (parseFloat(toan) + parseFloat(ly) + parseFloat(hoa)) / 3;
    setTb(isNaN(avg) ? 0 : avg);
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Điểm Toán" style={styles.input} onChangeText={setToan} keyboardType="numeric" />
      <TextInput placeholder="Điểm Lý" style={styles.input} onChangeText={setLy} keyboardType="numeric" />
      <TextInput placeholder="Điểm Hóa" style={styles.input} onChangeText={setHoa} keyboardType="numeric" />
      <Button title="Tính điểm trung bình" onPress={tinhTB} />
      {tb !== null && <Text style={styles.result}>Điểm TB: {tb.toFixed(2)}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8, borderRadius: 8 },
  result: { marginTop: 10, fontSize: 20, fontWeight: 'bold' },
});
