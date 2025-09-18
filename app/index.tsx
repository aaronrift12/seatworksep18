import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'blue',
      }}
    >
      <Text style={styles.text}>Get Started.</Text>
      <Link href="/login" style={styles.button}>
       <Text style={styles.buttontext}>Login</Text>
      </Link>
      <Link href="/signup" style={styles.button}>
       <Text style={styles.buttontext}>SignUp</Text>
      </Link>
      
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 150, 
    borderRadius:50,
    backgroundColor: '#219e3cff', 
    paddingVertical: 20, 
    paddingHorizontal: 45, 
    marginTop: 20, 
    alignItems: "center",
    justifyContent: "center",
  },
  buttontext: {
    color: 'white', 
    fontSize: 15, 
    fontWeight: 'bold', 
  },
  text: {
    color: 'black',
    fontSize: 40, 
    marginBottom: 30,
  }
});