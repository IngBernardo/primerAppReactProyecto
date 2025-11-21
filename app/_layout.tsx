import { Stack } from "expo-router";
import { stackRouterOverride } from "expo-router/build/layouts/StackClient";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name = "index"/>
      <Stack.Screen name = "register"/>
      <Stack.Screen name = "home"/>
   </Stack>
    );
  }
