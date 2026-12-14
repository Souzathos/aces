import { View, Text,Image, TextInput,TouchableOpacity, StyleSheet } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen({ navigation }: Props) {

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
          Esqueceu sua senha?
        </Text>

        <Text style={styles.subtitle}>
          Por favor verifique o seu e-mail vinculado
          à sua conta para poder redefinir a senha
        </Text>
      </View>

      <View style={styles.codeContainer}>

        <TextInput
          style={styles.codeInput}
          keyboardType="numeric"
          maxLength={1}
          textAlign="center"
        />

        <TextInput
          style={styles.codeInput}
          keyboardType="numeric"
          maxLength={1}
          textAlign="center"
        />

        <TextInput
          style={styles.codeInput}
          keyboardType="numeric"
          maxLength={1}
          textAlign="center"
        />

        <TextInput
          style={styles.codeInput}
          keyboardType="numeric"
          maxLength={1}
          textAlign="center"
        />

      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ResetPassword')}>
        <Text style={styles.buttonText}>
          Confirmar
        </Text>
      </TouchableOpacity>
{/* 
      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>
          Didn't receive the code?
        </Text>

        <TouchableOpacity>
          <Text style={styles.resendLink}>
            Resend
          </Text>
        </TouchableOpacity>
      </View>*/}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
    paddingTop: 25,
  },

  logo: {
    height: 210,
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
  },

  title: {
    fontSize: 23,
    color: '#087F75',
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 18,
    color: '#444444',
    textAlign: 'center',
    marginTop: 8,
  },

  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 65,
  },

  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#060606',
    borderRadius: 5,
    fontSize: 20,
  },

  button: {
    width: '90%',
    height: 45,
    backgroundColor: '#00A3A3',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 22,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resendContainer: {
    alignItems: 'center',
    marginTop: 10,
  },

  resendText: {
    fontSize: 14,
    color: '#333333',
  },

  resendLink: {
    fontSize: 17,
    color: '#009999',
     fontWeight: 'bold',
  },

});
