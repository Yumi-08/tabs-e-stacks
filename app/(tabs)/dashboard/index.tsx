import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import styles from '../../css/style';

export default function dashboard() {
  return (
    <View style={styles.container}>
      <Text>dashboard</Text>
      <StatusBar style="auto" />
    </View>
  );
}

