// screens/HomeScreen.tsx
import { View, Button } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Button title="Xem hồ sơ" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
}
