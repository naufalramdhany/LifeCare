import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Profile from "../screens/Profile";
import Bookmark from "../screens/Bookmark";
import colors from "../../assets/theme/colors";
import Detail from "../screens/Detail";

import { Home as HomeIcon, Compass, Bookmark as BookmarkIcon, User } from "lucide-react-native";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
function MainApp() {
  return (
<Tab.Navigator
  screenOptions={{
    headerShown: false,
    tabBarStyle: {
      height: 60,
      paddingTop: 8,
      paddingBottom: 8,
    },
    tabBarLabelStyle: {
      fontSize: 10,
    },

    tabBarActiveTintColor: colors.green(),
    tabBarInactiveTintColor: colors.grey(),
  }}
>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => <HomeIcon color={color} size={22} />,
        }}
      />

      <Tab.Screen
        name="Discover"
        component={Discover}
        options={{
          tabBarIcon: ({ color }) => <Compass color={color} size={22} />,
        }}
      />

      <Tab.Screen
        name="Bookmark"
        component={Bookmark}
        options={{
          tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={22} />,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color }) => <User color={color} size={22} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function Router() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainApp"
        component={MainApp}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Detail"
        component={Detail}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}