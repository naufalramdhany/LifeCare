import React from "react";

import {
  createStackNavigator,
} from "@react-navigation/stack";

import {
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";

import SplashScreen from "../screens/SplashScreen";
import Login from "../screens/Login";
import Register from "../screens/Register";

import Home from "../screens/Home";
import Discover from "../screens/Discover";
import Profile from "../screens/Profile";
import Bookmark from "../screens/Bookmark";

import Detail from "../screens/Detail";
import AddPost from "../screens/AddPost";
import EditPost from "../screens/EditPost";
import SearchInput from "../screens/SearchInput";

import colors from "../../assets/theme/colors";

import {
  Home as HomeIcon,
  Search as SearchIcon,
  Bookmark as BookmarkIcon,
  User,
} from "lucide-react-native";

const Stack =
  createStackNavigator();

const Tab =
  createBottomTabNavigator();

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

        tabBarActiveTintColor:
          colors.green(),

        tabBarInactiveTintColor:
          colors.grey(),
      }}
    >

      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={Home}

        options={{
          tabBarIcon: ({ color }) => (
            <HomeIcon
              color={color}
              size={22}
            />
          ),
        }}
      />

      {/* DISCOVER */}
      <Tab.Screen
        name="Discover"
        component={Discover}

        options={{
          tabBarIcon: ({ color }) => (
            <SearchIcon
              color={color}
              size={22}
            />
          ),
        }}
      />

      {/* BOOKMARK */}
      <Tab.Screen
        name="Bookmark"
        component={Bookmark}

        options={{
          tabBarIcon: ({ color }) => (
            <BookmarkIcon
              color={color}
              size={22}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={Profile}

        options={{
          tabBarIcon: ({ color }) => (
            <User
              color={color}
              size={22}
            />
          ),
        }}
      />

    </Tab.Navigator>
  );
}

export default function Router() {

  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
    >

      {/* SPLASH */}
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}

        options={{
          headerShown: false,
        }}
      />

      {/* LOGIN */}
      <Stack.Screen
        name="Login"
        component={Login}

        options={{
          headerShown: false,
        }}
      />

      {/* REGISTER */}
      <Stack.Screen
        name="Register"
        component={Register}

        options={{
          headerShown: false,
        }}
      />

      {/* MAIN APP */}
      <Stack.Screen
        name="MainApp"
        component={MainApp}

        options={{
          headerShown: false,
        }}
      />

      {/* DETAIL */}
      <Stack.Screen
        name="Detail"
        component={Detail}

        options={{
          headerShown: false,
        }}
      />

      {/* ADD POST */}
      <Stack.Screen
        name="AddPost"
        component={AddPost}

        options={{
          headerShown: false,
          animationEnabled: true,
          gestureEnabled: true,
        }}
      />

      {/* EDIT POST */}
      <Stack.Screen
        name="EditPost"
        component={EditPost}

        options={{
          headerShown: false,
          animationEnabled: true,
          gestureEnabled: true,
        }}
      />

      {/* SEARCH */}
      <Stack.Screen
        name="SearchInput"
        component={SearchInput}

        options={{
          headerShown: false,
          animationEnabled: true,
          gestureEnabled: true,
        }}
      />

    </Stack.Navigator>
  );
}