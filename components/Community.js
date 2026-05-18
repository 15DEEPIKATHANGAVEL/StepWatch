import React from "react";
import { View, Text,Image, StyleSheet, TextInput,TouchableOpacity, FlatList, Dimensions } from "react-native";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";

const Community = ({navigation}) => {
  const data = [
    { id: "1", name: "NAME", message: "MESSAGE", color: "#E55F2C" },
    { id: "2", name: "NAME", message: "MESSAGE", color: "#4294FF" },
    { id: "3", name: "NAME", message: "MESSAGE", color: "#4294FF" },
    { id: "4", name: "NAME", message: "MESSAGE", color: "#4294FF" },
    { id: "5", name: "NAME", message: "MESSAGE", color: "#4294FF" },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.listItem}>
      <View style={styles.iconContainer}>
        <FontAwesome name="user-circle" size={40} color="#4294FF" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text
          style={[
            styles.messageText,
            { color: item.color === "#E55F2C" ? "#E55F2C" : "#4294FF" },
          ]}
        >
          {item.message}
        </Text>
      </View>
      <View style={styles.statusIndicator}>
        <View style={[styles.dot, { backgroundColor: item.color }]} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
  <MaterialIcons name="arrow-back" size={24} color="#E55F2C" marginRight="25"/>
</TouchableOpacity>
        {/* <MaterialIcons name="arrow-back" size={24} color="#E55F2C" /> */}
        <Text style={styles.headerTitle}>Community Forum</Text>
        <FontAwesome name="user-circle" size={40} color="#4294FF" />
      </View>

      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={20} color="gray" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="gray"
        />
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 16,
    width: Dimensions.get("window").width,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 50, 
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E55F2C",
    right: 50,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E3F2FD",
    borderRadius: 10,
    padding: 5,
    marginVertical: 10,
    width: "100%",
  },
  searchIcon: {
    marginLeft: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  listContainer: {
    marginTop: 10,
    width: "100%",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 15,
    paddingHorizontal: 5,
  },
  iconContainer: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  messageText: {
    fontSize: 14,
  },
  statusIndicator: {
    marginLeft: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default Community;
