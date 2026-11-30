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
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "ForgotPassword"
>;

export default function ForgotPasswordScreen({
  navigation,
}: Props) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleContinue = () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");

    navigation.navigate("Verification", {
      email: email.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Forgot Password" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name="lock-open-outline"
            size={60}
            color={COLORS.secondary}
          />
        </View>

        <Text style={styles.title}>Forgot Password?</Text>

        <Text style={styles.subtitle}>
          Enter your email address to continue with password recovery.
        </Text>

        <CustomInput
          label="Email Address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="mail-outline"
          error={error}
        />

        <CustomButton
          title="Continue"
          onPress={handleContinue}
        />

        <CustomButton
          title="Back to Sign In"
          variant="outline"
          onPress={() => navigation.navigate("Login")}
        />

        <Text style={styles.note}>
          Demo mode: no real email will be sent.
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
    marginVertical: 35,
  },
  title: {
    fontSize: 29,
    fontWeight: "bold",
    textAlign: "center",
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textLight,
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 35,
  },
  note: {
    color: COLORS.textLight,
    textAlign: "center",
    fontSize: 12,
    marginTop: 20,
  },
});