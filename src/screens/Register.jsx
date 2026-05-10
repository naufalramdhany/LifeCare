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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import { Eye, EyeOff } from "lucide-react-native";

const Register = () => {
  const navigation = useNavigation();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [passwordVisible, setPasswordVisible] =
    useState(false);

  const [
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  ] = useState(false);

  const [loading, setLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);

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
  }, [fullName, email, password, confirmPassword]);

  const handleRegister = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.replace("MainApp");
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            {/* HEADER */}
            <View style={styles.headerContainer}>
              <Text style={styles.title}>
                Create Account
              </Text>

              <Text style={styles.subtitle}>
                Register and start your healthy life journey.
              </Text>
            </View>

            {/* FORM */}
            <View style={styles.form}>

              {/* FULLNAME */}
              <View>
                <Text style={styles.label}>
                  Full Name
                </Text>

                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="Enter your full name"
                    placeholderTextColor={colors.grey(0.5)}
                    value={fullName}
                    onChangeText={setFullName}
                    style={styles.input}
                  />
                </View>
              </View>

              {/* EMAIL */}
              <View>
                <Text style={styles.label}>
                  Email
                </Text>

                <View style={styles.inputContainer}>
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

                <View style={styles.passwordContainer}>
                  <TextInput
                    placeholder="Enter password"
                    placeholderTextColor={colors.grey(0.5)}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!passwordVisible}
                    style={[styles.input, { flex: 1 }]}
                  />

                  <TouchableOpacity
                    onPress={() =>
                      setPasswordVisible(!passwordVisible)
                    }
                  >
                    {passwordVisible ? (
                      <Eye
                        size={20}
                        color={colors.grey(0.7)}
                      />
                    ) : (
                      <EyeOff
                        size={20}
                        color={colors.grey(0.7)}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>

              {/* CONFIRM PASSWORD */}
              <View>
                <Text style={styles.label}>
                  Confirm Password
                </Text>

                <View style={styles.passwordContainer}>
                  <TextInput
                    placeholder="Re-enter password"
                    placeholderTextColor={colors.grey(0.5)}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={
                      !confirmPasswordVisible
                    }
                    style={[styles.input, { flex: 1 }]}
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
                        size={20}
                        color={colors.grey(0.7)}
                      />
                    ) : (
                      <EyeOff
                        size={20}
                        color={colors.grey(0.7)}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* BUTTON */}
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={isDisabled}
              onPress={handleRegister}
              style={[
                styles.button,
                {
                  opacity: isDisabled ? 0.5 : 1,
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator
                  color={colors.white()}
                />
              ) : (
                <Text style={styles.buttonText}>
                  SIGN UP
                </Text>
              )}
            </TouchableOpacity>

            {/* LOGIN */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Already have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Login")
                }
              >
                <Text style={styles.loginText}>
                  Log In
                </Text>
              </TouchableOpacity>
            </View>

          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 50,
  },

  headerContainer: {
    marginBottom: 20,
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
    marginTop: 8,
    lineHeight: 22,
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

  inputContainer: {
    backgroundColor: "#F5F7FA",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
    justifyContent: "center",
  },

  passwordContainer: {
    backgroundColor: "#F5F7FA",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: colors.black(),
  },

  button: {
    backgroundColor: colors.green(),
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
  },

  buttonText: {
    color: colors.white(),
    fontSize: 15,
    fontFamily: "Poppins-Bold",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
    marginTop: 24,
  },

  footerText: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: colors.grey(0.7),
  },

  loginText: {
    fontSize: 13,
    fontFamily: "Poppins-Bold",
    color: colors.green(),
  },
});