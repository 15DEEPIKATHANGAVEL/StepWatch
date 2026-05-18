import React from 'react';
// import { View, Text, Image, StyleSheet } from 'react-native';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, Image, ScrollView } from 'react-native';
const logoImg = require("./images/logo.png");

const StartPage = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Image */}
      
      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Image source={logoImg} style={styles.image} />
      </TouchableOpacity>
      {/* Main Text */}
      <Text style={styles.mainText}>STEP WATCH</Text>

      {/* Sub Text */}
      <Text style={styles.subText}>Where every step matters</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginBottom: 20,
    marginTop:10,
  },
  mainText: {
    fontSize: 44,
    fontWeight: 'bold',
    color: '#E55F2C',
    marginBottom: 10,
    letterSpacing:2,
  },
  subText: {
    fontSize: 18,
    color: '#777',
    marginLeft:55,
    textAlign: 'center',
  },
});

export default StartPage;
