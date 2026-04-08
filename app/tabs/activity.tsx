import { router } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { db } from "../../firebaseConfig";

export default function Activity() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    async function loadActivities() {
      const querySnapshot = await getDocs(collection(db, "Activity"));

      const list = [];

      querySnapshot.forEach((doc) => {
        list.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setActivities(list);
    }

    loadActivities();
  }, []);
  const [search, setSearch] = useState("");

  const filteredActivities = activities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>Activities</Text>

      <TextInput
        placeholder="Search activities..."
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      <FlatList
        data={filteredActivities}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <View style={{ flex: 1, margin: 5 }}>
            <TouchableOpacity
              onPress={() => router.push(`/activity/${item.id}`)}
            >
              <Image
                source={{ uri: item.image_url }}
                style={{ width: "100%", height: 140, borderRadius: 10 }}
              />
            </TouchableOpacity>

            <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 12 }}>
              {item.city}
            </Text>
          </View>
        )}
      />
    </ScrollView>
  );
}
