import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getSensorData } from '../firebase/db';

const HomePage = ({ navigation }) => {
  const [pulseData, setPulseData] = useState(null);
  const [oxygenLevel, setOxygenLevel] = useState(null);
  const [bpLevel, setBpLevel] = useState(null);

  useEffect(() => {
    // Function to fetch data
    const fetchData = async () => {
      try {
        const pulse = await getSensorData("pulse_level");
        const spo2 = await getSensorData("spo2");
        setPulseData(pulse);
        setOxygenLevel(spo2);
      } catch (error) {
        console.error("Error fetching sensor data:", error);
      }
    };
  
    // Polling at regular intervals
    const intervalId = setInterval(fetchData, 3000);
  
    // Initial fetch
    fetchData();
  
    // Cleanup on unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Image source={require('./images/logo.png')} style={styles.logo} />
        <Text style={styles.greeting}>
          Hi, <Text style={styles.username}>Ignite 24</Text>
        </Text>
      </View>

      {/* Text Section */}
      <View style={styles.textContainer}>
        <Text style={styles.mainText}>Walk Confidently with StepWatch</Text>
        <Text style={styles.subText}>where every step matters</Text>
      </View>

      {/* Transparent Box */}
      <View style={styles.transparentBox}>
        <Text style={styles.boxText}>Alert Notification 📢</Text>
      </View>

      <View style={styles.spacer} />

      {/* Small Boxes */}
      <View style={styles.smallBoxContainer}>
        <View style={styles.smallBox}>
          <View style={styles.dataContainer}>
            <Image
              source={require('./images/sp.png')}
              style={styles.icon}
            />
            <Text style={styles.smallBoxText}>SPO2</Text>
          </View>
          <Text style={styles.smallBoxText}>{oxygenLevel ?? '--'}</Text>
        </View>

        <View style={styles.smallBox}>
          <View style={styles.dataContainer}>
            <Image
              source={require('./images/hr.png')}
              style={styles.icon}
            />
            <Text style={styles.smallBoxText}>Heart Rate</Text>
          </View>
          <Text style={styles.smallBoxText}>{pulseData ?? '--'}</Text>
        </View>

        {/* <View style={styles.smallBox}>
          <View style={styles.dataContainer}>
            <Image
              source={require('./images/bp.png')}
              style={styles.icon}
            />
            <Text style={styles.smallBoxText}>Blood Glucose</Text>
          </View>
          <Text style={styles.smallBoxText}>{bpLevel ?? '--'}</Text>
        </View> */}
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate('HomePage')}>
          <Ionicons name="home" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Exercise')}> 
          <Ionicons name="walk" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Community')}>
          <Ionicons name="chatbox" size={24} color="#4f90ff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person" size={24} color="#4f90ff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 25,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E55F2C',
    paddingTop: 30,
  },
  username: {
    color: '#E55F2C',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  mainText: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  subText: {
    fontSize: 16,
    color: '#777',
    fontStyle: 'italic',
    marginLeft: 140,
    marginBottom: 10,
  },
  transparentBox: {
    backgroundColor: 'rgba(173, 216, 230, 0.3)',
    borderRadius: 10,
    padding: 10,
    margin: 10,
    marginLeft: 1,
    marginBottom: 30,
    height: '30%',
    width: '100%',
  },
  boxText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E55F2C',
  },
  spacer: {
    height: 20,
  },
  smallBoxContainer: {
    width: '100%',
    marginVertical: 10,
  },
  smallBox: {
    height: 50,
    backgroundColor: 'rgba(173, 216, 230, 0.3)',
    borderRadius: 8,
    marginBottom: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smallBoxText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  icon: {
    width: 25,
    height: 25,
    marginRight: 10,
  },
  dataContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderTopColor: "#ccc",
  },
});

export default HomePage;
