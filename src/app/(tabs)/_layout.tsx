import { Tabs } from "expo-router/tabs";

import { TabBar } from "@/components/TabBar";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen name="today" />
      <Tabs.Screen name="grimoire" />
      <Tabs.Screen name="read" />
      <Tabs.Screen name="learn" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}
