import React from "react";
import {
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import HealthItem from "./HealthItem";
import { useNavigation } from "@react-navigation/native";

export default function HealthList({ data }) {
  const navigation = useNavigation();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {data.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Detail", { item })}
          >
            <HealthItem item={item} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
});