import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, Image, ScrollView } from 'react-native';
const logoImg=require("./images/logo.png");

const Signup = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  // const [isSignedUp, setIsSignedUp] = useState(false); 
  const handleSignIn = () => {
    if (email === '' || password === '') {
      Alert.alert('Error', 'Please fill in all fields');
    } else {
      Alert.alert('Success', `Signed in with ${email}`);
      // setIsSignedUp(true); 
      navigation.navigate('HomePage');
    }
   

  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={logoImg}  // Path to image in the assets folder
        style={styles.image}
      />
      <Text style={styles.head}>STEP WATCH</Text>
      <Text style={styles.description}>Where every step matters</Text>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        style={styles.input}
        placeholder="Mobile Number"
        placeholderTextColor="#aaa"
        value={mobileNumber}
        onChangeText={(text) => setMobileNumber(text)}
        keyboardType="phone-pad"
        maxLength={10}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={(text) => setEmail(text)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        value={password}
        onChangeText={(text) => setPassword(text)}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('LoginPage')}>
  <View style={styles.containerr}>
    <View style={styles.line} />
    <Text style={styles.orText}>OR</Text>
    <View style={styles.line} />
  </View>
  <Text style={styles.linkText}>
    Already a user? <Text style={styles.clickHere}>Click here</Text>
  </Text>
</TouchableOpacity>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
    
        containerr: {
          flexDirection: 'row',
          alignItems: 'center',
          marginVertical: 20,
          marginTop:5,
          // backgroundColor:"#"
        },
        line: {
          flex: 1, // Ensures that each line takes up equal space
          height: 1,
          // width: 200,
          marginTop: 25,
          backgroundColor: '#ccc',
        },
        orText: {
          marginHorizontal: 10,
          fontSize: 16,
          color: '#333',
          fontFamily: 'Jura-Bold',
          marginTop: 25,
        },
        linkText: {
          fontSize: 15,
          color: '#666',
          textAlign: 'center', // Centers the link text between the lines
          marginTop: 5,
        },
        clickHere: {
          color: '#4294FF',
          fontWeight: 'bold',
          fontFamily: 'inter',
        },
      
      
  head: {
    fontFamily: 'Jura-Bold',
    color: '#E55F2C',
    fontSize: 35,
    letterSpacing: 7,
  },
  description: {
    fontSize: 20,
    marginLeft: 50,
    marginBottom: 10,
  },
  container: {
    flexGrow: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop:50,
    paddingBottom: 40, // To ensure content is spaced from the bottom of the screen
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
    borderRadius: 75,
    // backgroundColor: '#ddd',
  },
  title: {
    fontSize: 32,
    fontWeight: 'Jura-Bold',
    marginBottom: 40,
    color: '#4294FF',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4294FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
 
});

export default Signup;
