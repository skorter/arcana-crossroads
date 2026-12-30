import { Link } from "expo-router";
import { View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href="/card-test" style={{ fontSize: 20, padding: 16 }}>
        Card test
      </Link>
      <Link href="/speech-test" style={{ fontSize: 20, padding: 16 }}>
        Speech test
      </Link>
    </View>
  );
}
