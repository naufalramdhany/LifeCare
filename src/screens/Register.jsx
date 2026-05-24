import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import {
  Eye,
  EyeOff,
} from "lucide-react-native";

import { colors } from "../../assets/theme";
import { supabase }
from "../libs/supabase";

const Register = () => {
  const navigation = useNavigation();

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const [
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [isDisabled, setIsDisabled] =
    useState(true);

  useEffect(() => {
    if (
      fullName.trim() &&
      email.trim() &&
      password.trim() &&
      confirmPassword.trim()
    ) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [
    fullName,
    email,
    password,
    confirmPassword,
  ]);
  const handleRegister = async () => {

  let errorMessage = "";

  if (password !== confirmPassword) {
    errorMessage =
      "Password dan konfirmasi password tidak cocok.";

  } else if (password.length < 8) {

    errorMessage =
      "Panjang kata sandi harus minimal 8 karakter.";

  } else {

    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d).+$/;

    if (!passwordRegex.test(password)) {

      errorMessage =
        "Password harus mengandung kombinasi huruf dan angka.";
    }
  }

  if (errorMessage) {
    Alert.alert("Error", errorMessage);
    return;
  }

  setLoading(true);

  try {

    const {
      data: authData,
      error: signUpError,
    } =
      await supabase.auth.signUp({
        email,
        password,
      });

    if (signUpError)
      throw signUpError;

    const { error: insertError } =
      await supabase
        .from("users")
        .upsert({
          id: authData.user.id,
          full_name: fullName,
          email: email,
          photo_url:
            "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=2680&q=80",

          followers_count: 0,
          following_count: 0,
          total_post: 0,
          created_at:
            new Date().toISOString(),
        });

    if (insertError)
      throw insertError;

    setLoading(false);

    navigation.navigate("Login");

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

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <TouchableWithoutFeedback
          onPress={Keyboard.dismiss}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              styles.container
            }
          >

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
                Create{"\n"}Account ✨
              </Text>

              <Text style={styles.subtitle}>
                Start your healthy life
                journey today.
              </Text>

              {/* FORM */}
              <View style={styles.form}>

                {/* FULLNAME */}
                <View>
                  <Text style={styles.label}>
                    FULL NAME
                  </Text>

                  <TextInput
                    placeholder="Enter your full name"
                    placeholderTextColor="#B6B6B6"
                    value={fullName}
                    onChangeText={setFullName}
                    style={styles.inputBox}
                  />
                </View>

                {/* EMAIL */}
                <View>
                  <Text style={styles.label}>
                    EMAIL
                  </Text>

                  <TextInput
                    placeholder="Enter your email"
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
                      styles.inputBoxStyle,
                      styles.passwordBox,
                    ]}
                  >
                    <TextInput
                      placeholder="Enter password"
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

                {/* CONFIRM PASSWORD */}
                <View>
                  <Text style={styles.label}>
                    CONFIRM PASSWORD
                  </Text>

                  <View
                    style={[
                      styles.inputBoxStyle,
                      styles.passwordBox,
                    ]}
                  >
                    <TextInput
                      placeholder="Re-enter password"
                      placeholderTextColor="#B6B6B6"
                      value={confirmPassword}
                      onChangeText={
                        setConfirmPassword
                      }
                      secureTextEntry={
                        !confirmPasswordVisible
                      }
                      style={[
                        styles.input,
                        { flex: 1 },
                      ]}
                    />

                    <TouchableOpacity
                      onPress={() =>
                        setConfirmPasswordVisible(
                          !confirmPasswordVisible
                        )
                      }
                    >
                      {confirmPasswordVisible ? (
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

              </View>
            </View>

            {/* BUTTON */}
            <View>

              <TouchableOpacity
                disabled={isDisabled}
                onPress={handleRegister}
                style={[
                  styles.button,
                  {
                    opacity:
                      isDisabled ? 0.6 : 1,
                  },
                ]}
              >
                {loading ? (
                  <ActivityIndicator
                    color={colors.white()}
                  />
                ) : (
                  <Text
                    style={styles.buttonText}
                  >
                    SIGN UP
                  </Text>
                )}
              </TouchableOpacity>

              {/* FOOTER */}
              <View style={styles.footer}>
                <Text
                  style={styles.footerText}
                >
                  Already have an account?
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(
                      "Login"
                    )
                  }
                >
                  <Text style={styles.login}>
                    Log In
                  </Text>
                </TouchableOpacity>
              </View>

            </View>

          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;

const GREEN = "#2F7D4E";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAF7",
  },


  container: {
  flexGrow: 1,
  paddingHorizontal: 24,
  paddingTop: 20,
  paddingBottom: 30,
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
    marginTop: 30,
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

    fontSize: 13,
    color: colors.black(),
    fontFamily: "Poppins-Regular",
  },

  inputBoxStyle: {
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

  button: {
    height: 58,
    backgroundColor: GREEN,
    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 35,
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

  login: {
    fontSize: 12,
    fontFamily: "Poppins-Bold",
    color: GREEN,
  },
});