import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] =
    useState(false);

  const handleLogin = () => {
    if (nama === '' || password === '') {
      Alert.alert(
        'Peringatan',
        'Semua field wajib diisi!'
      );
      return;
    }

    Alert.alert(
      'Login Berhasil',
      `Selamat datang ${nama}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#4f46e5"
        barStyle="light-content"
      />

      <View style={styles.topContainer}>
        <Text style={styles.logo}>🚀</Text>

        <Text style={styles.title}>
          Welcome Back
        </Text>

        <Text style={styles.subtitle}>
          Login untuk melanjutkan aplikasi
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Username
        </Text>

        <TextInput
          placeholder="Masukkan username"
          placeholderTextColor="#999"
          value={nama}
          onChangeText={setNama}
          style={styles.input}
        />

        <Text style={styles.label}>
          Password
        </Text>

        <TextInput
          placeholder="Masukkan password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          style={styles.input}
        />

        <TouchableOpacity
          onPress={() =>
            setShowPassword(!showPassword)
          }
        >
          <Text style={styles.showText}>
            {showPassword
              ? '🙈 Sembunyikan Password'
              : '👁️ Lihat Password'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>
            LOGIN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerButton}
          onPress={() =>
            Alert.alert('Menu Register')
          }
        >
          <Text style={styles.registerText}>
            REGISTER
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => {
            setNama('');
            setPassword('');
            Alert.alert(
              'Reset',
              'Data berhasil dihapus'
            );
          }}
        >
          <Text style={styles.buttonText}>
            RESET
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        React Native Modern UI
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4f46e5',
    justifyContent: 'center',
    padding: 20,
  },

  topContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    fontSize: 60,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },

  subtitle: {
    fontSize: 15,
    color: '#dbeafe',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    elevation: 10,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  showText: {
    textAlign: 'right',
    color: '#4f46e5',
    marginTop: 10,
    marginBottom: 20,
    fontWeight: '600',
  },

  loginButton: {
    backgroundColor: '#4f46e5',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 12,
  },

  registerButton: {
    backgroundColor: '#0ea5e9',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: '#ef4444',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#dbeafe',
    marginTop: 25,
    fontSize: 14,
  },
});