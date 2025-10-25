import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const SignupScreen: React.FC = () => {
  const [fullname, setFullname] = useState('');
  const [phonenumber, setPhonenumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  const handleSignup = () => {
    setShowInfo(true);
  };

  const handleClear = () => {
    setFullname('');
    setPhonenumber('');
    setEmail('');
    setPassword('');
    setShowInfo(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create new account</Text>

      <TextInput
        placeholder="Full Name"
        value={fullname}
        onChangeText={setFullname}
        style={styles.input}
      />
      <TextInput
        placeholder="Phone Number"
        value={phonenumber}
        onChangeText={setPhonenumber}
        style={styles.input}
        keyboardType="phone-pad"
      />
      <TextInput
        placeholder="E-mail Address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Pressable style={styles.signupButton} onPress={handleSignup}>
        <Text style={styles.signupButtonText}>Sign Up</Text>
      </Pressable>
      <Pressable style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearButtonText}>Clear</Text>
      </Pressable>
      {showInfo && (
        <View style={styles.infoBox}>
          <Text>Full Name: {fullname}</Text>
          <Text>Phone Number: {phonenumber}</Text>
          <Text>Email: {email}</Text>
          <Text>Password: {password}</Text>
        </View>
      )}
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    padding: 24,
    backgroundColor: '',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#232323ff',
    textAlign: 'left',
    marginBottom: 125,
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  signupButton: {
    backgroundColor:'#2e86de',
    paddingVertical: 14,
    borderRadius: 25,
    marginTop: 10,
  },
  signupButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#ff0000',
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    alignItems: 'center',
  },
});