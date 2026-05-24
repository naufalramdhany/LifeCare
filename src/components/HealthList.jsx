import React, { useState, useCallback } from "react";

import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import HealthItem from "./HealthItem";

import { supabase } from "../libs/supabase";

export default function HealthList({ data = [] }) {
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      contentContainerStyle={[
        styles.container,
        { flexGrow: 1, paddingBottom: tabBarHeight },
      ]}
    >
      {data.map((item, index) => (
        <TouchableOpacity
          key={`${item?.id ?? "no-id"}-${index}`}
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