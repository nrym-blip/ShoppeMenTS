import React, { useEffect, useState } from "react";
import {
  View, Text, ScrollView, Switch, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "Settings">;

export default function SettingsScreen({ navigation }: Props) {
  const { logout } = useAuth();

  const [notifications, setNotifications] = useState(true);
  const [offers, setOffers] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("shoppe_settings")
      .then((value) => {
        if (value) {
          const data = JSON.parse(value);
          setNotifications(data.notifications);
          setOffers(data.offers);
          setEmailUpdates(data.emailUpdates);
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        "shoppe_settings",
        JSON.stringify({ notifications, offers, emailUpdates })
      ).catch(() => {});
    }
  }, [notifications, offers, emailUpdates, ready]);

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Settings" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Preferences</Text>

        {[
          { title: "Notifications", value: notifications, change: setNotifications },
          { title: "Special Offers", value: offers, change: setOffers },
          { title: "Email Updates", value: emailUpdates, change: setEmailUpdates },
        ].map((item) => (
          <View key={item.title} style={styles.row}>
            <Text style={styles.label}>{item.title}</Text>
            <Switch
              value={item.value}
              onValueChange={item.change}
              trackColor={{ false: COLORS.border, true: COLORS.secondary }}
            />
          </View>
        ))}

        <Text style={styles.title}>General</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Language</Text>
          <Text style={styles.value}>English</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Currency</Text>
          <Text style={styles.value}>KZT ₸</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>App Version</Text>
          <Text style={styles.value}>1.0.0</Text>
        </View>

        <Text style={styles.title}>Account</Text>

        <CustomButton
          title="Edit Profile"
          variant="outline"
          onPress={() => navigation.navigate("EditProfile")}
        />

        {confirm ? (
          <View style={styles.confirm}>
            <Text style={styles.warning}>Do you want to log out?</Text>
            <CustomButton title="Yes, Log Out" onPress={handleLogout} />
            <CustomButton
              title="Cancel"
              variant="outline"
              onPress={() => setConfirm(false)}
            />
          </View>
        ) : (
          <CustomButton
            title="Log Out"
            variant="outline"
            onPress={() => setConfirm(true)}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 700, alignSelf: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 20 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { fontSize: 16, fontWeight: "500" },
  value: { color: COLORS.textLight, fontSize: 15 },
  confirm: { backgroundColor: COLORS.surface, padding: 18, borderRadius: 14, marginTop: 15 },
  warning: { color: COLORS.error, marginBottom: 15 },
});