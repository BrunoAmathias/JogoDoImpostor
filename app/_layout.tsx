import { Stack } from "expo-router";
import { PlayersProvider } from "../app-example/context/context";

export default function RootLayout() {

  return (
    <PlayersProvider>
      <Stack />
    </PlayersProvider>
  );
}
