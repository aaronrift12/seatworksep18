import { Link, useRouter } from 'expo-router'; // Import useRouter
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  const handleLogin = () => {

    router.push('/home'); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Username" placeholderTextColor="gray" style={styles.input} />
      <TextInput placeholder="Password" placeholderTextColor="gray" secureTextEntry={true} style={[styles.input, styles.passwordInput]} />
      <Pressable style={styles.loginButton} onPress={handleLogin}> {/* Add onPress handler */}
        <Text style={styles.loginButtonText}>Login</Text>
      </Pressable>
      <Link href="/signup" style={styles.button}>
        <Text style={styles.buttontext}>No account </Text>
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
  },
  passwordInput: {
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: '#6200ee',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 15,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    fontSize: 15,
  },
  buttontext: {
    color: 'white',
  },
});