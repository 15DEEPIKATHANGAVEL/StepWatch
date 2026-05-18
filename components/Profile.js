import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { MaterialIcons, FontAwesome,Ionicons, } from "@expo/vector-icons";

const Profile = ({navigation}) => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
  <MaterialIcons name="arrow-back" size={24} color="#E55F2C" />
</TouchableOpacity>
          <View style={styles.profileContainer}>
            <Image
              source={{
                uri: "https://via.placeholder.com/100",
              }}
              style={styles.profileImage}
            />
            <Text style={styles.profileName}>IGNITE 24</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.gridItem}>
            <FontAwesome name="user-circle" size={30} color="#4f90ff" />
            <Text style={styles.gridItemText}>
            <Text style={styles.highlightText}>Personal Info</Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
            <MaterialIcons name="bloodtype" size={30} color="#ff4747" />
            <Text style={styles.gridItemText}>
              <Text style={styles.highlightText}>Blood Glucose</Text>{"\n"}
              (daily report)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
            <FontAwesome name="heartbeat" size={30} color="#ff4747" />
            <Text style={styles.gridItemText}>
              <Text style={styles.highlightText}>SOP2</Text>{"\n"}
              (daily report)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.gridItem}>
            <FontAwesome name="heartbeat" size={30} color="#ff4747" />
            <Text style={styles.gridItemText}>
              <Text style={styles.highlightText}>HR</Text>{"\n"}
              (daily report)
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.list}>
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Connect to Band</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Caretaker Contact: 1234567890</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Emergency Contact Details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Fall Prediction Report</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listItemText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={28} color="white" />
          {/* <Text style={styles.callButtonText}>Call Caretaker</Text> */}
        </TouchableOpacity>
      </ScrollView>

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
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    // alignItems: "center",
  },
  backIcon: {
    position: "absolute",
    left: 20,
    top: 50,
  },
  profileContainer: {
    alignItems: "center",
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e0e0e0",
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E55F2C",
    marginTop: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  gridItem: {
    width: "45%",
    backgroundColor: "#e6f2ff",
    padding: 20,
    margin: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  gridItemText: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
    color: "#555",
  },
  highlightText: {
    color: "#4294FF", 
    fontWeight: "bold",
  },
  list: {
    marginHorizontal: 10,
  },
  listItem: {
    backgroundColor: "#e6f2ff",
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
  },
  listItemText: {
    fontSize: 16,
    color: "#333",
  },
  callButton: {
    flexDirection: "row",
    backgroundColor: "#4f90ff",
    height: 60,
    width: 60,
    padding: 15,
    marginHorizontal: 20,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    left: 320,
  },
  callButtonText: {
    color: "white",
    marginLeft: 10,
    fontSize: 16,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderTopColor: "#ccc",
  },
});

export default Profile;