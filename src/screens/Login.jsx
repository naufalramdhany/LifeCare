import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import {
  Eye,
  EyeOff,
} from "lucide-react-native";

import { colors } from "../../assets/theme";
import AsyncStorage
from "@react-native-async-storage/async-storage";

import { supabase }
from "../libs/supabase";

const Login = () => {
  const navigation = useNavigation();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const [isLoginDisabled, setLoginDisabled] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (email.trim() && password.trim()) {
      setLoginDisabled(false);
    } else {
      setLoginDisabled(true);
    }
  }, [email, password]);

  const handleLogin = async () => {

  setLoading(true);

  try {

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {

      Alert.alert(
        "Error",
        "Email atau Password salah"
      );

      return;
    }

    const currentTime =
      new Date().getTime();

    await AsyncStorage.setItem(
      "userData",

      JSON.stringify({
        token:
          data.session.access_token,

        expires:
          currentTime +
          data.session.expires_in * 1000,
      })
    );

    setLoading(false);

    navigation.navigate("MainApp");

  } catch (error) {

    setLoading(false);

    Alert.alert(
      "Error",
      error.message
    );
  }
};

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAF7"
      />

      <TouchableWithoutFeedback
        onPress={Keyboard.dismiss}
      >
        <View style={styles.container}>

          {/* BACKGROUND */}
          <View style={styles.circle1} />
          <View style={styles.circle2} />
          <View style={styles.circle3} />
          <View style={styles.dot} />

          {/* HEADER */}
          <View>

            {/* LOGO */}
            <View style={styles.logoBox}>
              <View style={styles.logoDot} />

              <Text style={styles.logoText}>
                LifeCare
              </Text>
            </View>

            {/* TITLE */}
            <Text style={styles.title}>
              Welcome{"\n"}Back 👋
            </Text>

            <Text style={styles.subtitle}>
              Login to continue your healthy
              life journey.
            </Text>

            {/* FORM */}
            <View style={styles.form}>

              {/* EMAIL */}
              <View>
                <Text style={styles.label}>
                  EMAIL
                </Text>

                <TextInput
                  placeholder="john@email.com"
                  placeholderTextColor="#B6B6B6"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  style={styles.activeInput}
                />
              </View>

              {/* PASSWORD */}
              <View>
                <Text style={styles.label}>
                  PASSWORD
                </Text>

                <View
                  style={[
                    styles.inputBox,
                    styles.passwordBox,
                  ]}
                >
                  <TextInput
                    placeholder="••••••••"
                    placeholderTextColor="#B6B6B6"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={
                      !passwordVisible
                    }
                    style={[
                      styles.input,
                      { flex: 1 },
                    ]}
                  />

                  <TouchableOpacity
                    onPress={() =>
                      setPasswordVisible(
                        !passwordVisible
                      )
                    }
                  >
                    {passwordVisible ? (
                      <Eye
                        size={18}
                        color="#A8A8A8"
                      />
                    ) : (
                      <EyeOff
                        size={18}
                        color="#A8A8A8"
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* FORGOT */}
              <TouchableOpacity>
                <Text style={styles.forgot}>
                  Forgot password?
                </Text>
              </TouchableOpacity>

            </View>
          </View>

          {/* BUTTON */}
          <View style={{ marginTop: 20 }}>

            <TouchableOpacity
              disabled={isLoginDisabled}
              onPress={handleLogin}
              style={[
                styles.button,
                {
                  opacity:
                    isLoginDisabled ? 0.6 : 1,
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator
                  color={colors.white()}
                />
              ) : (
                <Text style={styles.buttonText}>
                  LOG IN
                </Text>
              )}
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don’t have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate(
                    "Register"
                  )
                }
              >
                <Text style={styles.signup}>
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

          </View>

        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Login;

const GREEN = "#2F7D4E";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAF7",
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 50,
    justifyContent: "flex-start",
    backgroundColor: "#F8FAF7",
  },

  // BACKGROUND
  circle1: {
    width: 190,
    height: 190,
    borderRadius: 999,
    backgroundColor: "#DDEDDD",
    position: "absolute",
    top: -60,
    left: -50,
  },

  circle2: {
    width: 110,
    height: 110,
    borderRadius: 999,
    backgroundColor: "#A9CFB1",
    position: "absolute",
    top: 0,
    right: 20,
  },

  circle3: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: "#A9CFB1",
    position: "absolute",
    top: 90,
    left: 70,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: GREEN,
    position: "absolute",
    top: 145,
    right: 65,
  },

  // LOGO
  logoBox: {
    backgroundColor: GREEN,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 30,
    gap: 6,
    marginTop: 50,
  },

  logoDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#C6F0D1",
  },

  logoText: {
    color: colors.white(),
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
  },

  title: {
    fontSize: 38,
    lineHeight: 42,
    fontFamily: "Poppins-ExtraBold",
    color: "#102117",
    marginTop: 18,
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 22,
    fontFamily: "Poppins-Regular",
    color: "#6E7B74",
    marginTop: 10,
    marginBottom: 28,
  },

  form: {
    gap: 18,
  },

  label: {
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
    color: GREEN,
    fontFamily: "Poppins-Bold",
  },

  activeInput: {
    height: 56,
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 16,
    backgroundColor: colors.white(),
    paddingHorizontal: 16,

    fontSize: 13,
    color: colors.black(),
    fontFamily: "Poppins-Regular",
  },

  inputBox: {
    height: 56,
    borderWidth: 1,
    borderColor: "#D9DED9",
    borderRadius: 16,
    backgroundColor: colors.white(),
    paddingHorizontal: 16,

    justifyContent: "center",
  },

  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  input: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    paddingVertical: 0,
  },

  forgot: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: GREEN,
    fontFamily: "Poppins-SemiBold",
  },

  button: {
    height: 58,
    backgroundColor: GREEN,
    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.white(),
    letterSpacing: 1,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
    gap: 5,
  },

  footerText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#7C7C7C",
  },

  signup: {
    fontSize: 12,
    fontFamily: "Poppins-Bold",
    color: GREEN,
  },
});