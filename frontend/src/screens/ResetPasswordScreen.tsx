
import { View, Text, Image,TouchableOpacity,TextInput,StyleSheet } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ResetPassword'>;


export default function ResetPasswordScreen({ navigation }: Props) {

  return (
    <View style={styles.container}>

      <View style={styles.logo}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.titleArea}>
        <Text style={styles.title}>
          Redefinir Senha
        </Text>
      </View>

      <View style={styles.form}>

        <TextInput
          style={styles.input}
          placeholder="Nova senha"
          secureTextEntry
        />

        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          secureTextEntry
        />

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('PasswordResetSuccess')}
      >
        <Text style={styles.buttonText}>
          Alterar Senha
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 22,
    paddingTop: 35,
  },

  logo: {
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoImage: {
    width: '65%',
    height: '100%',
  },

  titleArea: {
    alignItems: 'center',
    marginTop: 65,
    marginBottom: 30,
  },

  title: {
    fontSize: 23,
    color: '#087F75',
    fontWeight: 'bold',
  },

  form: {
    gap: 12,
  },

  input: {
    width: '100%',
    height: 52,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 16,
    

  },

  button: {
    width: '100%',
    height: 45,
    backgroundColor: '#00A3A3',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
