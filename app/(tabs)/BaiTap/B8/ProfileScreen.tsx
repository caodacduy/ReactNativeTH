// screens/ProfileScreen.tsx
import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Họ tên: Nguyễn Văn A</Text>
      <Text>Nghề nghiệp: Developer</Text>
      <Button title="Quay lại" onPress={() => navigation.goBack()} />
    </View>
  );
}
