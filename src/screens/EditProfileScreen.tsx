import React, { useState } from "react";
import { Text, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "EditProfile">;

export default function EditProfileScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const save = async () => {
    if (!name.trim() || !email.includes("@")) {
      setError("Please enter valid information.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await updateProfile({
        name: name.trim(),
        email: email.trim(),
      });
      navigation.goBack();
    } catch {
      setError("Unable to save profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Edit Profile" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Personal Information</Text>
        <Text style={styles.subtitle}>
          Update your account details.
        </Text>

        <CustomInput
          label="Full Name"
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          icon="person-outline"
        />

        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          icon="mail-outline"
        />

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton
          title="Save Changes"
          onPress={save}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 24, width: "100%", maxWidth: 600, alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  subtitle: { color: COLORS.textLight, marginBottom: 30 },
  error: { color: COLORS.error, marginBottom: 15 },
});