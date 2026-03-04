import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
    display: "flex",
  },

  scrollContainer: {
    padding: 16,
  },

  card: {
    width: 325,
    alignSelf: "center",
    marginBottom: 16,
    borderRadius: 16,
    elevation: 4,
    backgroundColor: "#ffffff",
  },

  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  textContainer: {
    flex: 1,
  },

  button: {
    marginTop: 8,
    alignSelf: "flex-start",
  },
  nameText: {
    fontWeight: "bold",
    color: "#000000",
  },
  emailText: {
    color: "#6e6e6e",
  },
});

export default styles;
