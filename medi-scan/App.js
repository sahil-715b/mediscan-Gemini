import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import { View, Text, Button, StyleSheet } from "react-native";
import ProfileScreen from "./Screens/ProfileScreen";
import CameraScreen from "./Screens/CameraScreen"

import HomeScreen from "./Screens/HomeScreen";


const DetailsScreen = ({ navigation }) => (
  <View style={styles.container}>
    <Text style={styles.title}>Details Screen</Text>
    <Button title="Go Back" onPress={() => navigation.goBack()} />
  </View>
);


const AboutScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>About Screen</Text>
  </View>
);

// Stack Navigator
const Stack = createStackNavigator();
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: "#87CEEB" }, headerTintColor: "#fff" ,headerShown:false}}>
    <Stack.Screen name="Homee" component={HomeScreen} />
    <Stack.Screen name="Details" component={DetailsScreen} />
    <Stack.Screen name="About" component={AboutScreen} />
    <Stack.Screen name="Camera" component={CameraScreen} />

  </Stack.Navigator>
);

// Drawer Navigator
const Drawer = createDrawerNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerStyle: { backgroundColor: "#87CEEB" },
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#333",
          headerStyle: { backgroundColor: "#87CEEB" },
          headerTintColor: "#fff",
        }}
      >
        <Drawer.Screen name="Home" component={HomeStack} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
        <Drawer.Screen name="About" component={AboutScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E0F7FA", // Light Sky Blue Background
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
});
