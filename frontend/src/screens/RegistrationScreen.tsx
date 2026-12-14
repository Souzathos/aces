import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { api } from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'Registration'>;

export default function RegistrationScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [cpf, setCpf] = useState('');
  // const [age, setAge] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [street, setStreet] = useState('');
  const [streetNumber, setStreetNumber] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function registerHandler() {
    const address = [street, neighborhood, city, state]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(', ');

    try {
      setIsSubmitting(true);
      const user = await api.post('/users', {
        name: fullName.trim(),
        email: email.trim(),
        password,
        cpf: cpf.replace(/\D/g, ''),
        phone: phoneNumber.replace(/\D/g, ''),
        address,
        addressNumber: streetNumber.trim(),
        postalCode: zipCode.replace(/\D/g, ''),
      });

      try {
        await api.post('/patients', { cpf: user.cpf });
      } catch (error) {
        Alert.alert(
          'Usuário criado, mas paciente não cadastrado',
          error instanceof Error
            ? error.message
            : 'Não foi possível concluir o cadastro do paciente.',
        );
        return;
      }

      Alert.alert('Cadastro realizado', 'Seu cadastro foi concluído.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error) {
      Alert.alert(
        'Erro ao criar usuário',
        error instanceof Error
          ? error.message
          : 'Não foi possível criar o usuário.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.logo}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleArea}>
          <Text style={styles.title}>Realize seu cadastro</Text>
          <Text style={styles.subtitle}>Preencha suas informações</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações pessoais</Text>

          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome completo"
            value={fullName}
            onChangeText={setFullName}
          />

          <Text style={styles.label}>CPF</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu CPF"
            keyboardType="numeric"
            maxLength={14}
            value={cpf}
            onChangeText={setCpf}
          />

          {/* <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your age"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          /> */}

          <Text style={styles.label}>Número de telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu número"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medical information</Text>

          <Text style={styles.label}>Blood type</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your blood type"
          />

          <Text style={styles.label}>Allergies</Text>
          <TextInput
            style={styles.input}
            placeholder="List any allergies"
          />

          <Text style={styles.label}>Pre-existing conditions</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter any pre-existing conditions"
          />

          <Text style={styles.label}>Medications</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your medications"
          />
        </View> */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Localização</Text>

          <Text style={styles.label}>CEP</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu CEP"
            keyboardType="numeric"
            value={zipCode}
            onChangeText={setZipCode}
          />

          <Text style={styles.label}>Rua</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome da rua"
            value={street}
            onChangeText={setStreet}
          />

          <Text style={styles.label}>Número</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o número da sua residência"
            keyboardType="numeric"
            value={streetNumber}
            onChangeText={setStreetNumber}
          />

          <Text style={styles.label}>Bairro</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu bairro"
            value={neighborhood}
            onChangeText={setNeighborhood}
          />

          <Text style={styles.label}>Cidade</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua cidade"
            value={city}
            onChangeText={setCity}
          />

          <Text style={styles.label}>Estado</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu estado"
            value={state}
            onChangeText={setState}
          />
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.button, isSubmitting && styles.buttonDisabled]}
            onPress={registerHandler}
            disabled={isSubmitting}
          >
            <Text style={styles.buttonText}>
              {isSubmitting ? 'Cadastrando...' : 'Confirmar cadastro'}
            </Text>
          </TouchableOpacity>

          <View style={styles.login}>
            <Text style={styles.loginText}>Já possui uma conta?</Text>

            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Logar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  logo: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoImage: {
    width: '75%',
    height: '100%',
  },

  titleArea: {
    alignItems: 'center',
    marginVertical: 20,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#087F75',
  },

  subtitle: {
    fontSize: 17,
    color: '#444444',
    marginTop: 5,
  },

  section: {
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 20,
    color: '#087F75',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  label: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    width: '100%',
    height: 52,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 6,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#333333',
    backgroundColor: '#FFFFFF',
  },

  footer: {
    marginTop: 10,
    marginBottom: 20,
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
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  login: {
    alignItems: 'center',
    marginTop: 18,
  },

  loginText: {
    fontSize: 16,
    color: '#222222',
  },

  loginLink: {
    fontSize: 19,
    color: '#009999',
    marginTop: 5,
    fontWeight: 'bold',
  },
});
