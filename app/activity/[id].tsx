import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

import {
    Button, Image,
    Pressable,
    Text, View
} from "react-native";
import { db } from "../../firebaseConfig";


export default function ActivityDetail() {
    const { id } = useLocalSearchParams();
    const [activity, setActivity] = useState(null);

    useEffect(() => {
        async function fetchActivity() {
            const ref = doc(db, "Activity", id);
            const snap = await getDoc(ref);

            if (snap.exists()) {
                setActivity(snap.data());
            }
        }

        fetchActivity();
    }, [id]);

    if (!activity) {
        return (
            <View>
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={{ padding: 10, marginTop: 30 }}>
            <Pressable
                onPress={() => router.push("/tabs/activity")}
                style={{ marginBottom: 10 }}
            >
                <Ionicons name="arrow-back" size={24} color="black" />
            </Pressable>

            <Image
                source={{ uri: activity.image_url }}
                style={{
                    width: "100%", height: 200, borderRadius: 10, marginBottom: 10
                }}
            />

            <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 5 }}>
                {activity.name}
            </Text>
            <Text style={{ fontWeight: "bold", marginBottom: 5 }}>{activity.day} {activity.start_time}-{activity.end_time}</Text>
            <Text><Ionicons name="location" size={15} />{activity.city}</Text>
            <Text style={{ marginBottom: 10 }}><Ionicons name="people" size={15} /> Aantal plekken: {activity.max_capacity}</Text>

            <View
                style={{
                    height: 1,
                    backgroundColor: "#ccc",
                    marginVertical: 10,
                    marginHorizontal: -10,
                }}
            />
            <Text style={{ marginBottom: 30 }}>{activity.description}</Text>

            <Button title="Apply" color="black" onPress={() => router.push("/tabs/activity")} />
        </View>
    );
}