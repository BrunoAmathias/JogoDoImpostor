import { Stack } from "expo-router";
import { PlayersProvider } from "../context/context";

export default function RootLayout() {

  return (
    <PlayersProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </PlayersProvider>
  );
}
