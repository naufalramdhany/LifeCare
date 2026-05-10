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

  const handleLogin = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.replace("MainApp");
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white()}
      />

      <TouchableWithoutFeedback
        onPress={Keyboard.dismiss}
      >
        <View style={styles.container}>

          {/* HEADER */}
          <View>
            <Text style={styles.title}>
              Welcome Back
            </Text>

            <Text style={styles.subtitle}>
              Login to continue using
              LifeCare.
            </Text>

            {/* FORM */}
            <View style={styles.form}>

              {/* EMAIL */}
              <View>
                <Text style={styles.label}>
                  Email
                </Text>

                <View style={styles.inputBox}>
                  <TextInput
                    placeholder="Enter your email"
                    placeholderTextColor={colors.grey(0.5)}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    style={styles.input}
                  />
                </View>
              </View>

              {/* PASSWORD */}
              <View>
                <Text style={styles.label}>
                  Password
                </Text>

                <View
                  style={[
                    styles.inputBox,
                    styles.passwordBox,
                  ]}
                >
                  <TextInput
                    placeholder="Enter password"
                    placeholderTextColor={colors.grey(0.5)}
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
                        size={20}
                        color={colors.grey(0.6)}
                      />
                    ) : (
                      <EyeOff
                        size={20}
                        color={colors.grey(0.6)}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

            </View>
          </View>

          {/* BUTTON */}
          <View>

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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 50,
    justifyContent: "space-between",
    backgroundColor: colors.white(),
  },

  title: {
    fontSize: 20,
    fontFamily: "Poppins-ExtraBold",
    color: colors.green(),
  },

  subtitle: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.grey(0.7),
    marginBottom: 30,
  },

  form: {
    gap: 20,
  },

  label: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: colors.black(),
    marginBottom: 8,
  },

  inputBox: {
    height: 56,
    backgroundColor: "#F5F7FA",
    borderRadius: 16,

    justifyContent: "center",
    paddingHorizontal: 16,
  },

  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  input: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
    paddingVertical: 0,
  },

  button: {
    height: 56,
    backgroundColor: colors.green(),
    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 15,
    fontFamily: "Poppins-Bold",
    color: colors.white(),
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 22,
    gap: 5,
  },

  footerText: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: colors.grey(0.7),
  },

  signup: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: colors.green(),
  },
});