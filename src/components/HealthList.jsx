import React from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import HealthItem from "./HealthItem";

export default function HealthList({ data }) {
  return (
    <ScrollView>
      <View style={styles.container}>
        {data.map((item) => (
          <HealthItem key={item.id} item={item} />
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