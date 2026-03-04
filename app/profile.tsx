import { Link, useLocalSearchParams } from "expo-router";
import { Button, View } from "react-native";
import { Avatar, Text } from "react-native-paper";
import styles from "./AppStyles";

export default function home() {
  const { userName, userEmail, photo } = useLocalSearchParams<{
    userName: string;
    userEmail: string;
    photo: string;
  }>();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Avatar.Image size={70} source={{ uri: photo }} />
      <Text variant="titleMedium" style={styles.nameText}>
        {userName}&apos;s Profile
      </Text>
      <Text variant="bodyMedium" style={styles.emailText}>
        {userEmail}
      </Text>
      <Link href="/home" push asChild>
        <Button title="Go to Home Screen" />
      </Link>
    </View>
  );
}
