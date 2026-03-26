import {useEffect, useRef} from "react";
import {router} from "expo-router";
import { View, Text, Animated } from "react-native"

export default function Splash() {
    const opacity = useRef(new Animated.Value(1)).current;
    useEffect(() => {
        Animated.timing(opacity, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start();
        setTimeout(() => {
        router.replace("/(tabs)");
    }, 3000);

}, []);

return (
   < Animated.View style={{ flex: 1, justifyContent: "center", alignItems: "center", opacity }}>
    <View>
        <Text>Splash Tela-SENAI</Text>
    </View>
    </ Animated.View>
);
}
