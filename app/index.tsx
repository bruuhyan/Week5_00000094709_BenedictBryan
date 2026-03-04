import { Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Card, Text, Button, Avatar } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function App() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "User List",
          headerTitleAlign: "center",
        }}
      />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {userData.map((users, index) => (
          <Card key={index} style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <Avatar.Image
                size={70}
                source={{ uri: users.photo_url }}
              />

              <View style={styles.textContainer}>
                <Text variant="titleMedium" style={styles.nameText}>
                  {users.name}
                </Text>

                <Text variant="bodyMedium" style={styles.emailText}>
                  {users.email}
                </Text>

                <Button
                  mode="contained" 
                  buttonColor="#cccccc"
                  textColor="#000000"
                  style={styles.button}
                  onPress={() => console.log("View Profile")}
                >
                  View Profile
                </Button>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </>
  );
}