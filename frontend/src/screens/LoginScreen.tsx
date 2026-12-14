import { StatusBar } from 'expo-status-bar';
import type { RootStackParamList } from '../types/navigation';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

import {View, Text, TextInput, Image, TouchableOpacity,  StyleSheet, Platform, Alert} from 'react-native';
import { SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import { useState } from 'react';
import { api } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: Props) {
  const [ email, setEmail ] = useState<string>('')
  const [ password, setPassword ] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false);


  async function handleLogin() {
    try {
      const res = await api.post('/auth', {
        email: email.trim(),
        password: password.trim()
      });

      await AsyncStorage.setItem('token', res.token);
      await AsyncStorage.setItem('role', res.user.role);

      Alert.alert('Logado', 'Seu login foi realizado com sucesso.', [
        { text: 'OK', onPress: () => navigation.navigate('Home') },
      ]);

    } catch(error) {
      Alert.alert(
        'Erro ao logar',
        error instanceof Error
          ? error.message
          : 'Não foi possível logar.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
          <View style={styles.content}>

            <View style={styles.logo}>
              <Image
                source={require('../assets/logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.welcome}>
              <Text style={styles.title}>
                Seja bem-vindo!
              </Text>

              <Text style={styles.subtitle}>
                Insira as informações de sua{'\n'}
                conta para entrar
              </Text>
            </View>
            <View style={styles.form}>
              <Text style={styles.loginHeading}>
                Login
              </Text>

              <TextInput
                style={styles.input}
                // placeholder="Email or phone number"
                placeholder="E-mail"
                placeholderTextColor="#777777"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#777777"
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={styles.forgotPasswordLink}>
                  Esqueci minha senha
                </Text>
              </TouchableOpacity>

            </View>

            <View style={styles.footer}>
              <TouchableOpacity 
                style={[styles.button, isSubmitting && styles.buttonDisabled]}
                disabled={isSubmitting}
                onPress={handleLogin}
              >
                <Text style={styles.buttonText}> Entrar
                </Text>
              </TouchableOpacity>

              <View style={styles.registration}>
                <Text style={styles.registrationText}>
                  Não tem uma conta?
              </Text>



              <TouchableOpacity onPress={() => navigation.navigate('Registration')}>
                <Text style={styles.registrationLink}>
                  Cadastre-se
                </Text>
              </TouchableOpacity>
                </View>
            </View>

          </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },

  logo: {
    flex: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoImage: {
    width: '100%',
    height: '100%',
  },

  welcome: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 30,
    color: '#087F75',
    fontWeight: '600',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 17,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 23,
  },

  form: {
    flex: 1.3,
    justifyContent: 'center',
  },

  loginHeading: {
    fontSize: 25,
    color: '#444444',
    textAlign: 'center',
    marginBottom: 12,  },

  input: {
    width: '100%',
    height: 52,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 12,
    
  },

  forgotPasswordLink: {
    fontSize: 16,
    color: '#0c0b0b',
  },

  footer: {
    flex: 0.8,
    justifyContent: 'center',
  },

  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#00A3A3',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonDisabled: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  registration: {
    alignItems: 'center',
    marginTop: 14,
  },

  registrationText: {
    fontSize: 15,
    color: '#333333',
  },

  registrationLink: {
    fontSize: 19,
    color: '#009999',
    marginTop: 5,
     fontWeight: 'bold',
  },

});
