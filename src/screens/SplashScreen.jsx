import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import AsyncStorage
from "@react-native-async-storage/async-storage";

const SplashScreen = () => {
  const navigation = useNavigation();

useEffect(() => {
  checkToken();
}, []);

const checkToken = async () => {

  try {

    const userDataJSON =
      await AsyncStorage.getItem(
        "userData"
      );

    if (userDataJSON) {

      const userData =
        JSON.parse(userDataJSON);

      const {
        token,
        expires,
      } = userData;

      const currentTime =
        new Date().getTime();

      if (token && currentTime <= expires) {

        navigation.replace(
          "MainApp"
        );

      } else {

        navigation.replace(
          "Login"
        );
      }

    } else {

      navigation.replace(
        "Login"
      );
    }

  } catch (error) {

    navigation.replace(
      "Login"
    );
  }
};
  return (
    <SafeAreaView style={styles.container}>
      
      {/* STATUS BAR */}
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.title}>
          LifeCare
        </Text>

        <Text style={styles.subtitle}>
          Healthy Living Better Future
        </Text>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        Health & Lifestyle Application
      </Text>

    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    alignItems: "center",
  },

  title: {
    fontSize: 48,
    fontFamily: "Poppins-ExtraBold",
    color: colors.green(),
    letterSpacing: 1,
  },

  subtitle: {
    marginTop: -8,
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.grey(0.7),
  },

  footer: {
    position: "absolute",
    bottom: 35,
    fontSize: 12,
    fontFamily: "Poppins-Medium",
    color: colors.grey(0.5),
  },
});