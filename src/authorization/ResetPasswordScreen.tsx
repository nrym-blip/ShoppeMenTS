import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "ResetPassword"
>;

export default function ResetPasswordScreen({
  navigation,
  route,
}: Props) {
  const { resetPassword } = useAuth();
  const { email } = route.params;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    setError("");

    if (password.length < 6) {
      setError("Password must have at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const result = await resetPassword(email, password);

    setLoading(false);

    if (result) {
      setSuccess(true);
    } else {
      setError("Unable to complete password recovery.");
    }
  };

  if (success) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.successContent}>
          <Ionicons
            name="checkmark-circle"
            size={100}
            color={COLORS.success}
          />

          <Text style={styles.title}>
            Recovery Complete!
          </Text>

          <Text style={styles.subtitle}>
            Demo password recovery completed successfully.
          </Text>

          <CustomButton
            title="Back to Sign In"
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Login" }],
              })
            }
            style={{ width: "100%", maxWidth: 350 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Reset Password" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name="key-outline"
            size={60}
            color={COLORS.secondary}
          />
        </View>

        <Text style={styles.title}>New Password</Text>

        <Text style={styles.subtitle}>
          Create a new password for your account.
        </Text>

        <CustomInput
          label="New Password"
          placeholder="Enter new password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        <CustomInput
          label="Confirm Password"
          placeholder="Repeat new password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Reset Password"
          onPress={handleReset}
          loading={loading}
        />

        <Text style={styles.note}>
          Demo mode: no real account password is changed.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 25,
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
  },
  iconBox: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginVertical: 30,
  },
  title: {
    fontSize: 29,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 12,
    marginBottom: 30,
  },
  error: {
    color: COLORS.error,
    marginBottom: 15,
  },
  note: {
    fontSize: 12,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 20,
  },
  successContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    gap: 20,
  },
});