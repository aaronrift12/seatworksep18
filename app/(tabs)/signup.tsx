import { Link } from 'expo-router';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignUpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>
      <TextInput placeholder="Email" placeholderTextColor="gray" style={styles.input} />
      <TextInput placeholder="Name" placeholderTextColor="gray" style={styles.input} />
      <TextInput placeholder="Password" placeholderTextColor="gray" style={styles.input} secureTextEntry={true} />
      <TextInput placeholder="Confirm Password" placeholderTextColor="gray" secureTextEntry={true} style={[styles.input, styles.passwordInput]} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <Link href="/login" style={styles.button1}> 
        <Text style={styles.buttontext}>Already have an account? Log In</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4119e0ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: 'white',
  },
  input: {
    height: 40,
    width: 300,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
    fontSize: 12,
    marginBottom: 15,
    backgroundColor: 'white',
    color: 'black',
  },
  passwordInput: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: 300,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button1: { 
    marginTop: 15,
  },
  buttontext: {
    color: 'white',
    fontSize: 14,
  
  },
});