import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Credenciales hardcodeadas para validar el login
const USUARIO_VALIDO = 'admin@admin.com';
const CLAVE_VALIDA = 'admin123';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [esError, setEsError] = useState(false);

  const handleIngresar = () => {
    if (email === USUARIO_VALIDO && password === CLAVE_VALIDA) {
      setMensaje('Ingreso exitoso. ¡Bienvenido!');
      setEsError(false);
    } else {
      setMensaje('Usuario o contraseña incorrectos, vuelva a intentar');
      setEsError(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor="#6C4FE0" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Login App </Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.body}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={{
                uri: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg',
              }}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Inputs */}
          <TextInput
            style={styles.input}
            placeholder="simon@galaxies.dev"
            placeholderTextColor="#9b9b9b"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="••••••"
            placeholderTextColor="#9b9b9b"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Botón */}
          <TouchableOpacity style={styles.boton} onPress={handleIngresar}>
            <Text style={styles.botonTexto}>INGRESAR</Text>
          </TouchableOpacity>

          {/* Mensaje de éxito/error */}
          {mensaje !== '' && (
            <Text
              style={[
                styles.mensaje,
                esError ? styles.mensajeError : styles.mensajeExito,
              ]}
            >
              {mensaje}
            </Text>
          )}

          {/* Links */}
          <TouchableOpacity>
            <Text style={styles.link}>¿Olvidaste la clave?</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.link}>Crear Cuenta</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const MORADO = '#6C4FE0';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: MORADO,
  },
  header: {
    backgroundColor: MORADO,
    paddingVertical: 14,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  body: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  logoContainer: {
    height: 160,
    borderRadius: 4,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    overflow: 'hidden',
  },
  logo: {
    width: '80%',
    height: '70%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d8d0f5',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    marginBottom: 14,
  },
  boton: {
    backgroundColor: MORADO,
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  botonTexto: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  mensaje: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 16,
  },
  mensajeExito: {
    color: '#2e7d32',
  },
  mensajeError: {
    color: '#c62828',
  },
  link: {
    color: '#555',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 10,
  },
});
