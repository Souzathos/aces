
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'PasswordResetSuccess'>;

export default function PasswordResetSuccessScreen({ navigation }: Props) {

  return (
    <View style={styles.container}>

      <View style={styles.logo}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.message}>
        <Text style={styles.title}>
          Sua senha foi definida com
  sucesso!
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>
            Continuar
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 20,
  },

  logo: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },

  logoImage: {
    width: '75%',
    height: '100%',
  },

  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  title: {
    fontSize: 21,
    color: '#087F75',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  footer: {
    marginBottom: 8,
  },

  button: {
    width: '100%',
    height: 39,
    backgroundColor: '#00A3A3',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
