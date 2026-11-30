import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS } from "../theme/colors";
import ScreenHeader from "../components/ScreenHeader";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

const questions = [
  {
    question: "How can I place an order?",
    answer: "Choose a product, select its size and color, add it to your cart and complete checkout.",
  },
  {
    question: "How long does delivery take?",
    answer: "Standard delivery takes approximately 2–5 business days in this demo store.",
  },
  {
    question: "What payment methods are available?",
    answer: "The app supports demo Kaspi, bank card and cash on delivery options.",
  },
  {
    question: "Can I cancel my order?",
    answer: "You can cancel a processing order from the My Orders section.",
  },
  {
    question: "Is this a real online store?",
    answer: "Shoppe Men is an educational mobile application. No real payments or deliveries are processed.",
  },
];

export default function SupportScreen() {
  const [opened, setOpened] = useState<number | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const send = async () => {
    if (!subject.trim() || !message.trim()) {
      setSuccess(false);
      setStatus("Please complete all fields.");
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("shoppe_support");
      const requests = stored ? JSON.parse(stored) : [];

      requests.push({
        id: Date.now().toString(),
        subject,
        message,
        date: new Date().toISOString(),
      });

      await AsyncStorage.setItem("shoppe_support", JSON.stringify(requests));

      setSubject("");
      setMessage("");
      setSuccess(true);
      setStatus("Your demo support request has been saved locally.");
    } catch {
      setSuccess(false);
      setStatus("Unable to save request.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Help & Support" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Ionicons name="headset-outline" size={60} color={COLORS.white} />
          <Text style={styles.bannerTitle}>How can we help?</Text>
          <Text style={styles.bannerText}>Shoppe Men Customer Support</Text>
        </View>

        <Text style={styles.title}>Frequently Asked Questions</Text>

        {questions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => setOpened(opened === index ? null : index)}
          >
            <View style={styles.row}>
              <Text style={styles.question}>{item.question}</Text>
              <Ionicons
                name={opened === index ? "chevron-up" : "chevron-down"}
                size={20}
              />
            </View>

            {opened === index && (
              <Text style={styles.answer}>{item.answer}</Text>
            )}
          </TouchableOpacity>
        ))}

        <Text style={styles.title}>Contact Us</Text>

        <CustomInput
          label="Subject"
          placeholder="Enter subject"
          value={subject}
          onChangeText={setSubject}
        />

        <CustomInput
          label="Message"
          placeholder="Describe your problem"
          value={message}
          onChangeText={setMessage}
          multiline
        />

        {!!status && (
          <Text style={{ color: success ? COLORS.success : COLORS.error, marginBottom: 15 }}>
            {status}
          </Text>
        )}

        <CustomButton title="Save Support Request" onPress={send} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 20, width: "100%", maxWidth: 700, alignSelf: "center" },
  banner: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 30, alignItems: "center" },
  bannerTitle: { fontSize: 26, fontWeight: "bold", color: COLORS.white, marginTop: 15 },
  bannerText: { color: "#CCCCCC", marginTop: 8 },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 25 },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 18, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  question: { flex: 1, fontSize: 15, fontWeight: "600" },
  answer: { color: COLORS.textLight, lineHeight: 23, marginTop: 15 },
});