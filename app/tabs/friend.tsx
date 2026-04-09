import { collection, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../../firebaseConfig";

export default function Activity() {
  const [friends, setFriends] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadFriends() {
      const querySnapshot = await getDocs(collection(db, "User"));

      const list = [];
      querySnapshot.forEach((doc) => {
        list.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setFriends(list);
    }

    loadFriends();
  }, []);

  const showList = search.trim().length > 0;

  const filteredFriends = friends.filter((item) =>
    item.first_name.toLowerCase().includes(search.toLowerCase()) ||
    item.last_name.toLowerCase().includes(search.toLowerCase()) ||
    item.city.toLowerCase().includes(search.toLowerCase())
  );

  const dataToShow = showList ? filteredFriends : [];

  const addFriend = (id) => {
    console.log("Add friend:", id);
  };

  return (
    <View style={{ flex: 1, padding: 16, marginTop: 30 }}>

      <Text style={{ fontSize: 24, marginBottom: 10 }}>
        Friends
      </Text>

      <TextInput
        placeholder="Search friends..."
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
        data={dataToShow}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          showList
            ? () => (
              <Text style={{ textAlign: "center", marginTop: 20, color: "#666" }}>
                No friends found
              </Text>
            )
            : () => (
              <Text style={{ textAlign: "center", marginTop: 20, color: "#666" }}>
                Start typing to search friends...
              </Text>
            )
        }
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 12,
              borderBottomWidth: 1,
              borderBottomColor: "#eee",
            }}
          >
            {/* Name */}
            <View>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                {item.first_name}
              </Text>
              <Text style={{ fontSize: 12, color: "#666" }}>
                {item.last_name}
              </Text>
            </View>

            {/* Add button */}
            <TouchableOpacity
              onPress={() => addFriend(item.id)}
              style={{
                backgroundColor: "black",
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: "white" }}>Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}