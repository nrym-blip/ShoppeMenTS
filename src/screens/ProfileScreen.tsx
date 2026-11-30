import React from "react";
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../theme/colors";

export default function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { user } = useAuth();

  const menus = [
    { title: "Edit Profile", icon: "person-outline", screen: "EditProfile" },
    { title: "My Orders", icon: "receipt-outline", screen: "Orders" },
    { title: "My Addresses", icon: "location-outline", screen: "Address" },
    { title: "Notifications", icon: "notifications-outline", screen: "Notifications" },
    { title: "Settings", icon: "settings-outline", screen: "Settings" },
    { title: "Help & Support", icon: "headset-outline", screen: "Support" },
    { title: "About Us", icon: "information-circle-outline", screen: "About" },
  ] as const;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Profile</Text>

        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.initial}>
              {(user?.name || "Guest").charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || "Guest"}</Text>
          <Text style={styles.email}>{user?.email || "Welcome to Shoppe Men"}</Text>
          <TouchableOpacity
            style={styles.edit}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {menus.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={styles.row}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={styles.icon}>
              <Ionicons name={item.icon} size={23} color={COLORS.primary} />
            </View>
            <Text style={styles.label}>{item.title}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        ))}

        <Text style={styles.version}>SHOPPE MEN • Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 700, alignSelf: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  profile: { backgroundColor: COLORS.surface, borderRadius: 22, padding: 25, alignItems: "center", marginBottom: 25 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: COLORS.primary, alignItems: "center", justifyContent: "center" },
  initial: { fontSize: 38, color: COLORS.white, fontWeight: "bold" },
  name: { fontSize: 23, fontWeight: "bold", marginTop: 15 },
  email: { color: COLORS.textLight, marginTop: 7 },
  edit: { backgroundColor: COLORS.primary, paddingHorizontal: 25, paddingVertical: 12, borderRadius: 12, marginTop: 18 },
  editText: { color: COLORS.white, fontWeight: "600" },
  row: { flexDirection: "row", alignItems: "center", gap: 15, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  icon: { width: 45, height: 45, borderRadius: 12, backgroundColor: COLORS.surface, alignItems: "center", justifyContent: "center" },
  label: { flex: 1, fontSize: 16, fontWeight: "500" },
  version: { textAlign: "center", color: COLORS.textLight, marginTop: 30 }
});