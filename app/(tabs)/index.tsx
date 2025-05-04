import { colors } from "@/constants";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
	return (
		<View style={styles.container}>
			<View>
				<Text>Search</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#141D2B",
	},
	searchBox: {
		backgroundColor: colors.background,
	},
});
