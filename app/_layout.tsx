import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import React from "react";

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const [loaded] = useFonts({
		Roboto: require("../assets/fonts/Roboto-Regular.ttf"),
	});

	if (!loaded) {
		// Async font loading only occurs in development.
		return null;
	}

	return (
		<React.Fragment>
			<Stack
				screenOptions={{
					headerStyle: {
						backgroundColor: "#141D2B", // Set header background
					},
				}}
			>
				<Stack.Screen name="(tabs)" options={{ headerShown: true }} />
				<Stack.Screen name="+not-found" />
			</Stack>
			<StatusBar style="light" backgroundColor="#141D2B" />
		</React.Fragment>
	);
}
