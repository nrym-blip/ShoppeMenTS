import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import EmptyState from "../components/EmptyState";

const initialNotifications = [
  {
    id: "1",
    title: "Welcome to Shoppe Men!",
    message: "Discover our premium men's fashion collection.",
    time: "Just now",
    icon: "bag-handle-outline" as const,
    read: false,
  },
  {
    id: "2",
    title: "Special Offer",
    message: "Explore discounts on selected products.",
    time: "Today",
    icon: "pricetag-outline" as const,
    read: false,
  },
  {
    id: "3",
    title: "Free Delivery",
    message: "Enjoy free delivery on orders from 30,000 ₸.",
    time: "Today",
    icon: "car-outline" as const,
    read: false,
  },
  {
    id: "4",
    title: "New Collection",
    message: "New jackets, sneakers and accessories are available.",
    time: "Today",
    icon: "shirt-outline" as const,
    read: true,
  },
];

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unread = notifications.filter((item) => !item.read).length;

  const markAll = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Notifications" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{unread} unread</Text>
          <TouchableOpacity onPress={markAll}>
            <Text style={styles.action}>Mark all as read</Text>
          </TouchableOpacity>
        </View>

        {notifications.length === 0 ? (
          <EmptyState
            icon="notifications-outline"
            title="No Notifications"
            message="You're all caught up!"
          />
        ) : (
          notifications.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, !item.read && styles.unread]}
              onPress={() =>
                setNotifications((previous) =>
                  previous.map((notification) =>
                    notification.id === item.id
                      ? { ...notification, read: true }
                      : notification
                  )
                )
              }
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={25} color={COLORS.white} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>

              {!item.read && <View style={styles.dot} />}
            </TouchableOpacity>
          ))
        )}

        {notifications.length > 0 && (
          <TouchableOpacity onPress={() => setNotifications([])}>
            <Text style={styles.clear}>Clear All Notifications</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 700, alignSelf: "center" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "bold" },
  action: { color: COLORS.secondary, fontWeight: "600" },
  card: { flexDirection: "row", alignItems: "center", padding: 16, gap: 14, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, marginBottom: 14 },
  unread: { backgroundColor: COLORS.surface },
  iconBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: "center", justifyContent: "center" },
  name: { fontSize: 16, fontWeight: "bold" },
  message: { fontSize: 14, color: COLORS.textLight, lineHeight: 21, marginTop: 6 },
  time: { fontSize: 12, color: COLORS.secondary, marginTop: 8 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.secondary },
  clear: { color: COLORS.error, textAlign: "center", padding: 20 },
});