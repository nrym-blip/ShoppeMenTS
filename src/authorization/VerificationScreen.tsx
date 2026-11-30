import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import CustomButton from "../components/CustomButton";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Verification"
>;

export default function VerificationScreen({
  navigation,
  route,
}: Props) {
  const { email } = route.params;

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds(seconds - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const verify = () => {
    if (code !== "123456") {
      setError("Incorrect verification code.");
      return;
    }

    navigation.replace("ResetPassword", { email });
  };

  const resend = () => {
    setSeconds(60);
    setCode("");
    setError("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Verification" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name="shield-checkmark-outline"
            size={60}
            color={COLORS.secondary}
          />
        </View>

        <Text style={styles.title}>Enter Your Code</Text>

        <Text style={styles.subtitle}>
          Password recovery for
        </Text>

        <Text style={styles.email}>{email}</Text>

        <TextInput
          style={styles.codeInput}
          value={code}
          onChangeText={(value) => {
            setCode(value.replace(/\D/g, "").slice(0, 6));
            setError("");
          }}
          placeholder="000000"
          placeholderTextColor="#CCCCCC"
          keyboardType="number-pad"
          maxLength={6}
          textAlign="center"
        />

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Verify Code"
          onPress={verify}
          disabled={code.length !== 6}
        />

        <TouchableOpacity
          onPress={resend}
          disabled={seconds > 0}
        >
          <Text style={styles.resend}>
            {seconds > 0
              ? `Resend in ${seconds}s`
              : "Resend Code"}
          </Text>
        </TouchableOpacity>

        <View style={styles.demo}>
          <Text style={styles.demoText}>
            Demo verification code: 123456
          </Text>
        </View>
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
    textAlign: "center",
    color: COLORS.textLight,
    fontSize: 15,
    marginTop: 15,
  },
  email: {
    fontWeight: "600",
    textAlign: "center",
    fontSize: 15,
    marginTop: 8,
  },
  codeInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    height: 75,
    fontSize: 30,
    fontWeight: "bold",
    letterSpacing: 10,
    marginVertical: 30,
    color: COLORS.primary,
  },
  error: {
    color: COLORS.error,
    textAlign: "center",
    marginBottom: 15,
  },
  resend: {
    textAlign: "center",
    color: COLORS.secondary,
    fontWeight: "600",
    marginTop: 20,
  },
  demo: {
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  demoText: {
    textAlign: "center",
    color: COLORS.textLight,
    fontSize: 13,
  },
});