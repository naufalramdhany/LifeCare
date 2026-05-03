import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import HealthItem from "./HealthItem";
import { useNavigation } from "@react-navigation/native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

export default function HealthList({ data }) {
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight(); // ambil tinggi navbar bawah

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.container,
        {
          flexGrow: 1,
          paddingBottom: tabBarHeight, // biar tidak ketabrak navbar
        },
      ]}
    >
      {data.map((item) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Detail", { item })}
        >
          <HealthItem item={item} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
});