// import React, { useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Animated,
//   StyleSheet,
//   Image,
//   Dimensions,
//   StatusBar,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import COLORS from "../../theme/colors";

// const { width, height } = Dimensions.get("window");

// export default function WelcomeScreen({ route, navigation }) {
//   const propertyName = route?.params?.propertyName || "Your Property";

//   // Animation values
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideAnim = useRef(new Animated.Value(50)).current;
//   const scaleAnim = useRef(new Animated.Value(0.9)).current;
//   const imageFloatAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     // Main entry animation
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 1000,
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 1000,
//         useNativeDriver: true,
//       }),
//       Animated.spring(scaleAnim, {
//         toValue: 1,
//         friction: 6,
//         useNativeDriver: true,
//       }),
//     ]).start();

//     // Subtle floating animation for the image
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(imageFloatAnim, {
//           toValue: -15,
//           duration: 2500,
//           useNativeDriver: true,
//         }),
//         Animated.timing(imageFloatAnim, {
//           toValue: 0,
//           duration: 2500,
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   }, []);

//   const handleGetStarted = async () => {
//     try {
//       await AsyncStorage.setItem("welcomeSeen", "true");
//       navigation.replace("TenantNavigation");
//     } catch (error) {
//       console.error("Error saving welcome status:", error);
//       navigation.replace("TenantNavigation");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar barStyle="light-content" />

//       {/* Dynamic Background */}
//       <LinearGradient
//         colors={[COLORS.PRIMARY, COLORS.PRIMARY_DARK, "#2D0A4E"]}
//         style={styles.gradient}
//       />

//       <Animated.View
//         style={[
//           styles.contentWrapper,
//           {
//             opacity: fadeAnim,
//             transform: [
//               { translateY: slideAnim },
//               { scale: scaleAnim }
//             ],
//           },
//         ]}
//       >
//         {/* Illustration Section */}
//         <Animated.View
//           style={[
//             styles.imageContainer,
//             { transform: [{ translateY: imageFloatAnim }] }
//           ]}
//         >
//           <Image
//             source={require("../../../assets/images/welcome_home.png")}
//             style={styles.illustration}
//             resizeMode="contain"
//           />
//         </Animated.View>

//         {/* Glassmorphism Card */}
//         <View style={styles.glassCard}>
//           <View style={styles.badge}>
//             <Ionicons name="sparkles" size={16} color={COLORS.GOLD} />
//             <Text style={styles.badgeText}>CONGRATULATIONS</Text>
//           </View>

//           <Text style={styles.title}>
//             Welcome to{"\n"}
//             <Text style={styles.propertyName}>{propertyName}</Text>
//           </Text>

//           <Text style={styles.subtitle}>
//             Your request has been accepted. You're now a verified member of this premium community.
//           </Text>

//           <TouchableOpacity
//             style={styles.button}
//             activeOpacity={0.8}
//             onPress={handleGetStarted}
//           >
//             <LinearGradient
//               colors={[COLORS.PRIMARY_LIGHT, COLORS.PRIMARY]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.buttonGradient}
//             >
//               <Text style={styles.buttonText}>Get Started</Text>
//               <Ionicons name="arrow-forward" size={20} color={COLORS.WHITE} />
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>

//         {/* Footer subtle text */}
//         <Text style={styles.footerText}>Ready to start your journey?</Text>
//       </Animated.View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.PRIMARY_DARK,
//   },
//   gradient: {
//     position: "absolute",
//     left: 0,
//     right: 0,
//     top: 0,
//     height: height,
//   },
//   contentWrapper: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 25,
//   },
//   imageContainer: {
//     width: width * 0.8,
//     height: height * 0.3,
//     marginBottom: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   illustration: {
//     width: "100%",
//     height: "100%",
//   },
//   glassCard: {
//     width: "100%",
//     backgroundColor: "rgba(255, 255, 255, 0.12)",
//     borderRadius: 32,
//     padding: 30,
//     borderWidth: 1,
//     borderColor: "rgba(255, 255, 255, 0.18)",
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.3,
//     shadowRadius: 20,
//     elevation: 8,
//   },
//   badge: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "rgba(212, 175, 55, 0.15)",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 20,
//     marginBottom: 16,
//     gap: 6,
//   },
//   badgeText: {
//     color: COLORS.GOLD,
//     fontSize: 12,
//     fontWeight: "800",
//     letterSpacing: 1.2,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "800",
//     color: COLORS.WHITE,
//     textAlign: "center",
//     lineHeight: 36,
//   },
//   propertyName: {
//     color: COLORS.GOLD,
//     fontSize: 32,
//     fontWeight: "900",
//   },
//   subtitle: {
//     fontSize: 16,
//     color: "rgba(255, 255, 255, 0.7)",
//     marginTop: 15,
//     textAlign: "center",
//     lineHeight: 24,
//     paddingHorizontal: 10,
//   },
//   button: {
//     width: "100%",
//     marginTop: 35,
//     borderRadius: 18,
//     overflow: "hidden",
//     shadowColor: COLORS.PRIMARY,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   buttonGradient: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 18,
//     gap: 10,
//   },
//   buttonText: {
//     color: COLORS.WHITE,
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   footerText: {
//     color: "rgba(255, 255, 255, 0.4)",
//     marginTop: 25,
//     fontSize: 14,
//     fontWeight: "500",
//   },
// });









import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import COLORS from "../../theme/colors";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen({ route, navigation }) {
  const propertyName = route?.params?.propertyName || "Your Property";

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const imageFloatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Main entry animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    // Subtle floating animation for the image
    Animated.loop(
      Animated.sequence([
        Animated.timing(imageFloatAnim, {
          toValue: -15,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(imageFloatAnim, {
          toValue: 0,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem("welcomeSeen", "true");
      navigation.replace("TenantNavigation");
    } catch (error) {
      console.error("Error saving welcome status:", error);
      navigation.replace("TenantNavigation");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Animated.View
        style={[
          styles.contentWrapper,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
              { scale: scaleAnim }
            ],
          },
        ]}
      >
        {/* Glassmorphism Card */}
        <View style={styles.glassCard}>
          <View style={styles.badge}>
            <Ionicons name="sparkles" size={16} color={COLORS.GOLD} />
            <Text style={styles.badgeText}>CONGRATULATIONS</Text>
          </View>

          <Text style={styles.title}>
            Welcome to{"\n"}
            <Text style={styles.propertyName}>{propertyName}</Text>
          </Text>

          <Text style={styles.subtitle}>
            Your request has been accepted. You're now a verified member of this premium community.
          </Text>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={handleGetStarted}
          >
            <LinearGradient
              colors={[COLORS.PRIMARY_LIGHT, COLORS.PRIMARY]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.WHITE} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Footer subtle text */}
        <Text style={styles.footerText}>Ready to start your journey?</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  glassCard: {
    width: "100%",
    backgroundColor: COLORS.WHITE,
    borderRadius: 32,
    padding: 30,
    borderWidth: 1,
    borderColor: "rgba(95, 37, 159, 0.1)",
    alignItems: "center",
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(212, 175, 55, 0.1)",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.2)",
  },
  badgeText: {
    color: COLORS.GOLD,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.PRIMARY,
    textAlign: "center",
    lineHeight: 38,
  },
  propertyName: {
    color: COLORS.GOLD,
    fontSize: 32,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 20,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  button: {
    width: "100%",
    marginTop: 40,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 10,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: "bold",
  },
  footerText: {
    color: COLORS.TEXT_LIGHT,
    marginTop: 30,
    fontSize: 14,
    fontWeight: "600",
  },
});
