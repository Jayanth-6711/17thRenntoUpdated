// import { Ionicons } from "@expo/vector-icons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import axios from "axios";
// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useState } from "react";
// // Forced refresh to clear stale Metro cache


// import {
//   Dimensions,
//   LayoutAnimation,
//   Platform,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   UIManager,
//   View,
//   ActivityIndicator,
//   Alert,
//   Linking,
// } from "react-native";
// import * as Clipboard from 'expo-clipboard';

// import QRCode from "react-native-qrcode-svg";
// import { SafeAreaView } from "react-native-safe-area-context";
// import BASE_URL from "../../config/Api";
// import COLORS from "../../theme/colors";

// const { width } = Dimensions.get("window");

// if (
//   Platform.OS === "android" &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

// const PaymentScreen = () => {
//   // const [method, setMethod] = useState("upi");
//   // const [property] = useState("Hostel");

//   const [method, setMethod] = useState("upi");
//   const [loading, setLoading] = useState(true);
//   const [paymentData, setPaymentData] = useState(null);

//   const config = {
//     Hostel: { color: COLORS.PRIMARY, label: "HOSTEL UNIT" },
//     Apartment: { color: COLORS.PRIMARY, label: "APARTMENT RESIDENCE" },
//     Commercial: { color: COLORS.PRIMARY, label: "COMMERCIAL SPACE" },
//   };

//   // const currentConfig = config[property];

//   const currentType = (paymentData?.propertyType || "Hostel").charAt(0).toUpperCase() + (paymentData?.propertyType || "Hostel").slice(1).toLowerCase();
//   const currentConfig = config[currentType] || config.Hostel;

//   useEffect(() => {
//     fetchPaymentDetails();
//   }, []);


//   const fetchPaymentDetails = async () => {
//     try {
//       setLoading(true);
//       const email = await AsyncStorage.getItem("tenantEmail");
//       if (!email) {
//         Alert.alert("Error", "User details not found. Please log in again.");
//         return;
//       }

//       const response = await axios.get(`${BASE_URL}/api/payment-details/${encodeURIComponent(email)}/`);
//       setPaymentData(response.data);
//     } catch (error) {
//       console.error("Error fetching payment details:", error);
//       Alert.alert("Error", "Could not fetch payment details. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };



//   const copyToClipboard = async () => {
//     if (paymentData?.upiId) {
//       await Clipboard.setStringAsync(paymentData.upiId);
//       Alert.alert("Success", "UPI ID copied to clipboard. You can now paste it in your UPI app.");
//     }
//   };



//   const handleUPILinking = (app) => {
//     if (!paymentData?.upiId) return;

//     // Use amount without commas and with 2 decimal places
//     const amount = parseFloat(paymentData.rent || 0).toFixed(2);
//     const name = paymentData.ownerName || "Property Owner";
//     const txnRef = paymentData.txnRef || `OTMS${Date.now()}`;
//     const params = `pa=${paymentData.upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR&tr=${txnRef}&mode=02`;

//     // 🚀 DIRECT SCHEMES TO SKIP PICKER
//     const schemes = {
//       PhonePe: `phonepe://pay?${params}`,
//       GPay: `tez://upi/pay?${params}`,
//       Paytm: `paytmmp://pay?${params}`,
//       default: `upi://pay?${params}`
//     };

//     const targetUrl = schemes[app] || schemes.default;

//     Linking.openURL(targetUrl).catch(() => {
//       if (app !== 'default') {
//         // Fallback to generic UPI if specific app fails
//         Linking.openURL(schemes.default).catch(() => {
//           Alert.alert(
//             "Error",
//             `Could not open ${app}. Please copy the UPI ID and pay manually if the app is not opening.`
//           );
//         });
//       } else {
//         Alert.alert("Error", "No UPI apps found on your device.");
//       }
//     });
//   };

//   const renderInput = (label, placeholder, icon, isHalf = false) => (
//     <View style={[styles.inputGroup, isHalf && { flex: 1 }]}>
//       <Text style={styles.inputLabel}>{label}</Text>
//       <View style={styles.inputWrapper}>
//         <Ionicons name={icon} size={18} color="#94A3B8" />
//         <TextInput
//           placeholder={placeholder}
//           style={styles.textInput}
//           placeholderTextColor="#94A3B8"
//         />
//       </View>
//     </View>
//   );



//   if (loading) {
//     return (
//       <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
//         <ActivityIndicator size="large" color={COLORS.PRIMARY} />
//         <Text style={{ marginTop: 10, color: COLORS.PRIMARY, fontWeight: '700' }}>Loading bill details...</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" />

//       {/* 1. ZEN PROPERTY SWITCHER (NO TEXT, NO ICONS) */}
//       {/* <View style={styles.propertyHeader}>
//         {["Hostel", "Apartment", "Commercial"].map((type) => (
//           <TouchableOpacity
//             key={type}
//             onPress={() => {
//               LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
//               setProperty(type);
//             }}
//             style={[
//               styles.propertyButton,
//               property === type && {
//                 backgroundColor: config[type].color,
//               },
//             ]}
//           >
//             <Text
//               style={[
//                 styles.propertyText,
//                 property === type && { color: "#fff" },
//               ]}
//             >
//               {type}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View> */}

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         bounces={false}
//         overScrollMode="never"
//         contentContainerStyle={{ paddingBottom: 150 }}
//       >
//         {/* 2. DYNAMIC BILL CARD (CONTEXT REVEALED HERE) */}
//         <View style={styles.cardPadding}>
//           <LinearGradient
//             colors={[currentConfig.color, COLORS.PRIMARY_DARK]}
//             style={styles.billCard}
//           >
//             <View style={styles.cardRow}>
//               <Text style={styles.cardTitle}>{paymentData?.propertyName?.toUpperCase() || currentConfig.label}</Text>
//               <Text style={styles.cardDate}>{new Date().toLocaleString('default', { month: 'short' }).toUpperCase()} {new Date().getFullYear()}</Text>
//             </View>
//             <Text style={styles.mainAmount}>
//               ₹{paymentData?.rent?.toLocaleString() || "0"}
//             </Text>
//             <View style={styles.cardRow}>
//               <Text style={styles.cardSub}>Owner: {paymentData?.ownerName || "N/A"}</Text>
//               <View style={styles.verifiedBadge}>
//                 <Ionicons
//                   name="shield-checkmark"
//                   size={14}
//                   color={COLORS.PRIMARY}
//                 />
//                 <Text style={[styles.verifiedText, { color: COLORS.PRIMARY }]}>
//                   Verified
//                 </Text>
//               </View>
//             </View>
//           </LinearGradient>
//         </View>

//         {/* 3. PAYMENT CATEGORIES */}
//         <View style={styles.methodBar}>
//           {[
//             { id: "upi", icon: "flash", label: "UPI" },
//             { id: "card", icon: "card", label: "Cards" },
//             { id: "net", icon: "business", label: "Bank" },
//             { id: "wallet", icon: "wallet", label: "Wallet" },
//           ].map((item) => (
//             <TouchableOpacity
//               key={item.id}
//               onPress={() => {
//                 LayoutAnimation.configureNext(
//                   LayoutAnimation.Presets.easeInEaseOut,
//                 );
//                 setMethod(item.id);
//               }}
//               style={[
//                 styles.methodTab,
//                 method === item.id && {
//                   borderColor: currentConfig.color,
//                   elevation: 4,
//                 },
//               ]}
//             >
//               <Ionicons
//                 name={item.icon}
//                 size={22}
//                 color={method === item.id ? currentConfig.color : "#94A3B8"}
//               />
//               <Text
//                 style={[
//                   styles.methodTabText,
//                   {
//                     color: method === item.id ? currentConfig.color : "#94A3B8",
//                   },
//                 ]}
//               >
//                 {item.label}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* 4. DYNAMIC FORMS */}
//         <View style={styles.formArea}>
//           {method === "card" && (
//             <View>
//               {renderInput("CARDHOLDER NAME", "Full Name", "person-outline")}
//               {renderInput(
//                 "CARD NUMBER",
//                 "xxxx xxxx xxxx xxxx",
//                 "card-outline",
//               )}
//               <View style={{ flexDirection: "row", gap: 15 }}>
//                 {renderInput("EXPIRY", "MM/YY", "calendar-outline", true)}
//                 {renderInput("CVV", "***", "lock-closed-outline", true)}
//               </View>
//             </View>
//           )}

//           {method === "upi" && (
//             <View>
//               <View style={styles.qrContainer}>
//                 <Text style={styles.qrTitle}>Scan to Pay Owner</Text>
//                 <View style={styles.qrWrapper}>
//                   <QRCode
//                     value={`upi://pay?pa=${paymentData?.upiId}&pn=${encodeURIComponent(paymentData?.ownerName || "Owner")}&am=${parseFloat(paymentData?.rent || 0).toFixed(2)}&cu=INR&tr=${paymentData?.txnRef || "OTMSQR"}&mode=02`}
//                     size={160}
//                     color={COLORS.PRIMARY}
//                     backgroundColor="white"
//                   />
//                 </View>
//                 <TouchableOpacity onPress={copyToClipboard} style={styles.vpaRow}>
//                   <Text style={styles.upiIdText}>{paymentData?.upiId || "N/A"}</Text>
//                   <Ionicons name="copy-outline" size={14} color={COLORS.PRIMARY} />
//                 </TouchableOpacity>
//               </View>

//               {parseFloat(paymentData?.rent || 0) > 2000 && (
//                 <View style={styles.limitNotice}>
//                   <Ionicons name="information-circle" size={16} color={COLORS.WARNING} />
//                   <Text style={styles.limitNoticeText}>
//                     Payments  ₹2, 000 may be blocked by UPI apps. If the link fails, please Copy UPI ID and pay manually.
//                   </Text>
//                 </View>
//               )}

//               <Text style={styles.orText}>OR PAY USING</Text>

//               <View style={styles.upiGrid}>
//                 {/* PhonePe */}
//                 <TouchableOpacity
//                   onPress={() => handleUPILinking('PhonePe')}
//                   style={[styles.upiBtn, { borderColor: "#5f259f" }]}
//                 >
//                   <View style={styles.phonePeIcon}>
//                     <Text style={styles.phonePeText}>पे</Text>
//                   </View>
//                   <Text style={[styles.upiBtnText, { color: "#5f259f" }]}>
//                     PhonePe
//                   </Text>
//                 </TouchableOpacity>

//                 {/* Google Pay */}
//                 <TouchableOpacity
//                   onPress={() => handleUPILinking('GPay')}
//                   style={[styles.upiBtn, { borderColor: "#4285F4" }]}
//                 >
//                   <Ionicons name="logo-google" size={22} color="#4285F4" />
//                   <Text style={[styles.upiBtnText, { color: "#4285F4" }]}>
//                     GPay
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           )}
//         </View>
//       </ScrollView>

//       {/* 5. STICKY FOOTER */}
//       <View style={styles.footer}>
//         <View style={styles.footerDetails}>
//           <Text style={styles.footerLabel}>Grand Total</Text>
//           <Text style={styles.footerTotal}>
//             ₹{paymentData?.rent?.toLocaleString() || "0"}
//           </Text>
//         </View>
//         <TouchableOpacity
//           onPress={() => {
//             if (method === 'upi') {
//               handleUPILinking('default');
//             } else {
//               Alert.alert("Coming Soon", "Card and Bank payments will be enabled soon. Please use UPI for now.");
//             }
//           }}
//           style={[styles.payNowBtn, { backgroundColor: currentConfig.color }]}
//         >
//           <Text style={styles.payNowText}>Pay Now</Text>
//           <Ionicons name="shield-checkmark" size={20} color="#fff" />
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#F8FAFC" },

//   // ZEN HEADER STYLES
//   propertyHeader: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",

//     paddingTop: Platform.OS === "ios" ? 10 : 40,
//   },
//   colorPill: {
//     height: 12,
//     borderRadius: 6,
//   },
//   activePill: {
//     width: 40,
//     opacity: 1,
//     elevation: 10,
//     shadowColor: "#fff",
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//   },
//   inactivePill: {
//     width: 12,
//     opacity: 0.3,
//   },

//   cardPadding: { padding: 20, marginTop: -10 },
//   billCard: {
//     height: 200,
//     borderRadius: 32,
//     padding: 25,
//     justifyContent: "space-between",
//     elevation: 12,
//   },
//   cardRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   cardTitle: {
//     color: "rgba(255,255,255,0.6)",
//     fontWeight: "900",
//     fontSize: 11,
//     letterSpacing: 1.5,
//   },
//   cardDate: { color: "#fff", fontSize: 12, fontWeight: "700" },
//   mainAmount: { color: "#fff", fontSize: 42, fontWeight: "800" },
//   cardSub: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
//   verifiedBadge: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#fff",
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 12,
//   },
//   verifiedText: {
//     color: "#10B981",
//     fontSize: 12,
//     fontWeight: "900",
//     marginLeft: 5,
//   },
//   phonePeIcon: {
//     width: 25,
//     height: 25,
//     borderRadius: 14,
//     backgroundColor: "#5f259f", // PhonePe purple
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 6,
//   },

//   phonePeText: {
//     color: "#fff",
//     fontSize: 14,
//     fontWeight: "bold",
//   },

//   methodBar: {
//     flexDirection: "row",
//     paddingHorizontal: 20,
//     justifyContent: "space-between",
//     marginBottom: 20,
//   },
//   methodTab: {
//     alignItems: "center",
//     width: (width - 60) / 4,
//     paddingVertical: 14,
//     borderRadius: 22,
//     backgroundColor: "#fff",
//     borderWidth: 1.5,
//     borderColor: "#F1F5F9",
//   },
//   methodTabText: { fontSize: 11, fontWeight: "800", marginTop: 8 },

//   formArea: { paddingHorizontal: 20 },
//   inputGroup: { marginBottom: 18 },
//   inputLabel: {
//     fontSize: 11,
//     fontWeight: "900",
//     color: "#64748B",
//     marginBottom: 8,
//     letterSpacing: 1,
//   },
//   inputWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#fff",
//     borderWidth: 1.5,
//     borderColor: "#E2E8F0",
//     borderRadius: 20,
//     paddingHorizontal: 16,
//   },
//   textInput: {
//     flex: 1,
//     height: 55,
//     marginLeft: 12,
//     color: "#1E293B",
//     fontWeight: "700",
//   },

//   upiGrid: { flexDirection: "row", gap: 12 },
//   upiBtn: {
//     flex: 1,
//     backgroundColor: "#fff",
//     paddingVertical: 18,
//     borderRadius: 22,
//     alignItems: "center",
//     borderWidth: 1.5,
//   },
//   upiBtnText: { marginTop: 6, fontSize: 12, fontWeight: "800" },

//   qrContainer: {
//     backgroundColor: '#fff',
//     borderRadius: 32,
//     padding: 25,
//     alignItems: 'center',
//     marginBottom: 25,
//     borderWidth: 1.5,
//     borderColor: '#F1F5F9',
//     elevation: 2,
//   },
//   qrTitle: {
//     fontSize: 16,
//     fontWeight: '800',
//     color: '#1E293B',
//     marginBottom: 20,
//     letterSpacing: 0.5,
//   },
//   qrWrapper: {
//     padding: 15,
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#F1F5F9',
//   },
//   vpaRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     marginTop: 15,
//     backgroundColor: '#F8FAFC',
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 12,
//   },
//   upiIdText: {
//     fontSize: 14,
//     color: '#64748B',
//     fontWeight: '700',
//   },
//   limitNotice: {
//     flexDirection: "row",
//     backgroundColor: "#FFF8E1",
//     padding: 12,
//     borderRadius: 12,
//     marginHorizontal: 5,
//     marginBottom: 20,
//     alignItems: "center",
//     gap: 10,
//     borderWidth: 1,
//     borderColor: "#FFECB3",
//   },
//   limitNoticeText: {
//     fontSize: 12,
//     color: "#856404",
//     flex: 1,
//     lineHeight: 18,
//     fontWeight: "600",
//   },
//   orText: {
//     textAlign: 'center',
//     fontSize: 11,
//     fontWeight: '900',
//     color: '#94A3B8',
//     marginBottom: 20,
//     letterSpacing: 2,
//   },

//   footer: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "#fff",
//     padding: 25,
//     flexDirection: "row",
//     alignItems: "center",
//     borderTopWidth: 1,
//     borderColor: "#F1F5F9",
//     paddingBottom: 40,
//   },
//   footerDetails: { flex: 1 },
//   footerLabel: { fontSize: 13, color: "#64748B", fontWeight: "700" },
//   footerTotal: { fontSize: 26, fontWeight: "900", color: "#1E293B" },
//   payNowBtn: {
//     flex: 1.5,
//     height: 65,
//     borderRadius: 22,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: 12,
//     elevation: 10,
//   },
//   payNowText: { color: "#fff", fontSize: 18, fontWeight: "900" },
// });

// export default PaymentScreen;


import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  LayoutAnimation,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  UIManager,
  View,
  Clipboard,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import BASE_URL from "../../config/Api";
import COLORS from "../../theme/colors";

const { width } = Dimensions.get("window");

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const PaymentScreen = () => {
  const [method, setMethod] = useState("upi");
  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState(null);

  const config = {
    hostel: { color: COLORS.PRIMARY, label: "HOSTEL UNIT" },
    apartment: { color: COLORS.PRIMARY, label: "APARTMENT RESIDENCE" },
    commercial: { color: COLORS.PRIMARY, label: "COMMERCIAL SPACE" },
  };

  const currentType = paymentData?.propertyType || "hostel";
  const currentConfig = config[currentType] || config.hostel;

  useEffect(() => {
    fetchPaymentDetails();
  }, []);

  const fetchPaymentDetails = async () => {
    try {
      setLoading(true);
      const email = await AsyncStorage.getItem("tenantEmail");
      if (!email) {
        Alert.alert("Error", "User details not found. Please log in again.");
        return;
      }

      const response = await axios.get(`${BASE_URL}/api/payment-details/${encodeURIComponent(email)}/`);
      setPaymentData(response.data);
    } catch (error) {
      console.error("Error fetching payment details:", error);
      Alert.alert("Error", "Could not fetch payment details. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (paymentData?.upiId) {
      Clipboard.setString(paymentData.upiId);
      Alert.alert("Success", "UPI ID copied to clipboard. You can now paste it in your UPI app.");
    }
  };

  const handleUPILinking = (app) => {
    if (!paymentData?.upiId) return;

    // Use amount without commas and with 2 decimal places
    const amount = parseFloat(paymentData.rent || 0).toFixed(2);
    const name = paymentData.ownerName || "Property Owner";
    const txnRef = paymentData.txnRef || `OTMS${Date.now()}`;
    const params = `pa=${paymentData.upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR&tr=${txnRef}&mode=02`;

    // 🚀 DIRECT SCHEMES TO SKIP PICKER
    const schemes = {
      PhonePe: `phonepe://pay?${params}`,
      GPay: `tez://upi/pay?${params}`,
      Paytm: `paytmmp://pay?${params}`,
      default: `upi://pay?${params}`
    };

    const targetUrl = schemes[app] || schemes.default;

    Linking.openURL(targetUrl).catch(() => {
      if (app !== 'default') {
        // Fallback to generic UPI if specific app fails
        Linking.openURL(schemes.default).catch(() => {
          Alert.alert(
            "Error",
            `Could not open ${app}. Please copy the UPI ID and pay manually if the app is not opening.`
          );
        });
      } else {
        Alert.alert("Error", "No UPI apps found on your device.");
      }
    });
  };

  const renderInput = (label, placeholder, icon, isHalf = false) => (
    <View style={[styles.inputGroup, isHalf && { flex: 1 }]}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Ionicons name={icon} size={18} color="#94A3B8" />
        <TextInput
          placeholder={placeholder}
          style={styles.textInput}
          placeholderTextColor="#94A3B8"
        />
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text style={{ marginTop: 10, color: COLORS.PRIMARY, fontWeight: '700' }}>Loading bill details...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        {/* 2. DYNAMIC BILL CARD */}
        <View style={styles.cardPadding}>
          <LinearGradient
            colors={[currentConfig.color, COLORS.PRIMARY_DARK]}
            style={styles.billCard}
          >
            <View style={styles.cardRow}>
              <Text style={styles.cardTitle}>{paymentData?.propertyName?.toUpperCase() || currentConfig.label}</Text>
              <Text style={styles.cardDate}>{new Date().toLocaleString('default', { month: 'short' }).toUpperCase()} {new Date().getFullYear()}</Text>
            </View>
            <Text style={styles.mainAmount}>
              ₹{paymentData?.rent?.toLocaleString() || "0"}
            </Text>
            <View style={styles.cardRow}>
              <Text style={styles.cardSub}>Owner: {paymentData?.ownerName || "N/A"}</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons
                  name="shield-checkmark"
                  size={14}
                  color={COLORS.PRIMARY}
                />
                <Text style={[styles.verifiedText, { color: COLORS.PRIMARY }]}>
                  Verified
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* 3. PAYMENT CATEGORIES */}
        <View style={styles.methodBar}>
          {[
            { id: "upi", icon: "flash", label: "UPI" },
            { id: "card", icon: "card", label: "Cards" },
            { id: "net", icon: "business", label: "Bank" },
            { id: "wallet", icon: "wallet", label: "Wallet" },
          ].map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                LayoutAnimation.configureNext(
                  LayoutAnimation.Presets.easeInEaseOut,
                );
                setMethod(item.id);
              }}
              style={[
                styles.methodTab,
                method === item.id && {
                  borderColor: currentConfig.color,
                  elevation: 4,
                },
              ]}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={method === item.id ? currentConfig.color : "#94A3B8"}
              />
              <Text
                style={[
                  styles.methodTabText,
                  {
                    color: method === item.id ? currentConfig.color : "#94A3B8",
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. DYNAMIC FORMS */}
        <View style={styles.formArea}>
          {method === "card" && (
            <View>
              {renderInput("CARDHOLDER NAME", "Full Name", "person-outline")}
              {renderInput(
                "CARD NUMBER",
                "xxxx xxxx xxxx xxxx",
                "card-outline",
              )}
              <View style={{ flexDirection: "row", gap: 15 }}>
                {renderInput("EXPIRY", "MM/YY", "calendar-outline", true)}
                {renderInput("CVV", "***", "lock-closed-outline", true)}
              </View>
            </View>
          )}

          {method === "upi" && (
            <View>
              <View style={styles.qrContainer}>
                <Text style={styles.qrTitle}>Scan to Pay Owner</Text>
                <View style={styles.qrWrapper}>
                  <QRCode
                    value={`upi://pay?pa=${paymentData?.upiId}&pn=${encodeURIComponent(paymentData?.ownerName || "Owner")}&am=${parseFloat(paymentData?.rent || 0).toFixed(2)}&cu=INR&tr=${paymentData?.txnRef || "OTMSQR"}&mode=02`}
                    size={160}
                    color={COLORS.PRIMARY}
                    backgroundColor="white"
                  />
                </View>
                <TouchableOpacity onPress={copyToClipboard} style={styles.vpaRow}>
                  <Text style={styles.upiIdText}>{paymentData?.upiId || "N/A"}</Text>
                  <Ionicons name="copy-outline" size={14} color={COLORS.PRIMARY} />
                </TouchableOpacity>
              </View>

              {parseFloat(paymentData?.rent || 0) > 2000 && (
                <View style={styles.limitNotice}>
                  <Ionicons name="information-circle" size={16} color={COLORS.WARNING} />
                  <Text style={styles.limitNoticeText}>
                    Payments {">"} ₹2,000 may be blocked by UPI apps. If the link fails, please Copy UPI ID and pay manually.
                  </Text>
                </View>
              )}

              <Text style={styles.orText}>OR PAY USING</Text>

              <View style={styles.upiGrid}>
                {/* PhonePe */}
                <TouchableOpacity
                  onPress={() => handleUPILinking('PhonePe')}
                  style={[styles.upiBtn, { borderColor: "#5f259f" }]}
                >
                  <View style={styles.phonePeIcon}>
                    <Text style={styles.phonePeText}>पे</Text>
                  </View>
                  <Text style={[styles.upiBtnText, { color: "#5f259f" }]}>
                    PhonePe
                  </Text>
                </TouchableOpacity>

                {/* Google Pay */}
                <TouchableOpacity
                  onPress={() => handleUPILinking('GPay')}
                  style={[styles.upiBtn, { borderColor: "#4285F4" }]}
                >
                  <Ionicons name="logo-google" size={22} color="#4285F4" />
                  <Text style={[styles.upiBtnText, { color: "#4285F4" }]}>
                    GPay
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* 5. STICKY FOOTER */}
      <View style={styles.footer}>
        <View style={styles.footerDetails}>
          <Text style={styles.footerLabel}>Grand Total</Text>
          <Text style={styles.footerTotal}>
            ₹{paymentData?.rent?.toLocaleString() || "0"}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            if (method === 'upi') {
              handleUPILinking('default');
            } else {
              Alert.alert("Coming Soon", "Card and Bank payments will be enabled soon. Please use UPI for now.");
            }
          }}
          style={[styles.payNowBtn, { backgroundColor: currentConfig.color }]}
        >
          <Text style={styles.payNowText}>Pay Now</Text>
          <Ionicons name="shield-checkmark" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },

  // ZEN HEADER STYLES
  propertyHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    paddingTop: Platform.OS === "ios" ? 10 : 40,
  },
  colorPill: {
    height: 12,
    borderRadius: 6,
  },
  activePill: {
    width: 40,
    opacity: 1,
    elevation: 10,
    shadowColor: "#fff",
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  inactivePill: {
    width: 12,
    opacity: 0.3,
  },

  cardPadding: { padding: 20, marginTop: -10 },
  billCard: {
    height: 200,
    borderRadius: 32,
    padding: 25,
    justifyContent: "space-between",
    elevation: 12,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: "rgba(255,255,255,0.6)",
    fontWeight: "900",
    fontSize: 11,
    letterSpacing: 1.5,
  },
  cardDate: { color: "#fff", fontSize: 12, fontWeight: "700" },
  mainAmount: { color: "#fff", fontSize: 42, fontWeight: "800" },
  cardSub: { color: "rgba(255,255,255,0.8)", fontSize: 12 },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  verifiedText: {
    color: "#10B981",
    fontSize: 12,
    fontWeight: "900",
    marginLeft: 5,
  },
  phonePeIcon: {
    width: 25,
    height: 25,
    borderRadius: 14,
    backgroundColor: "#5f259f", // PhonePe purple
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },

  phonePeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  methodBar: {
    flexDirection: "row",
    paddingHorizontal: 20,
    justifyContent: "space-between",
    marginBottom: 20,
  },
  methodTab: {
    alignItems: "center",
    width: (width - 60) / 4,
    paddingVertical: 14,
    borderRadius: 22,
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#F1F5F9",
  },
  methodTabText: { fontSize: 11, fontWeight: "800", marginTop: 8 },

  formArea: { paddingHorizontal: 20 },
  inputGroup: { marginBottom: 18 },
  inputLabel: {
    fontSize: 11,
    fontWeight: "900",
    color: "#64748B",
    marginBottom: 8,
    letterSpacing: 1,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 20,
    paddingHorizontal: 16,
  },
  textInput: {
    flex: 1,
    height: 55,
    marginLeft: 12,
    color: "#1E293B",
    fontWeight: "700",
  },

  upiGrid: { flexDirection: "row", gap: 12 },
  upiBtn: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: "center",
    borderWidth: 1.5,
  },
  upiBtnText: { marginTop: 6, fontSize: 12, fontWeight: "800" },

  qrContainer: {
    backgroundColor: '#fff',
    borderRadius: 32,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1.5,
    borderColor: '#F1F5F9',
    elevation: 2,
  },
  qrTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  qrWrapper: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  vpaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 15,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  upiIdText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '700',
  },
  limitNotice: {
    flexDirection: "row",
    backgroundColor: "#FFF8E1",
    padding: 12,
    borderRadius: 12,
    marginHorizontal: 5,
    marginBottom: 20,
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#FFECB3",
  },
  limitNoticeText: {
    fontSize: 12,
    color: "#856404",
    flex: 1,
    lineHeight: 18,
    fontWeight: "600",
  },
  orText: {
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '900',
    color: '#94A3B8',
    marginBottom: 20,
    letterSpacing: 2,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 25,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#F1F5F9",
    paddingBottom: 40,
  },
  footerDetails: { flex: 1 },
  footerLabel: { fontSize: 13, color: "#64748B", fontWeight: "700" },
  footerTotal: { fontSize: 26, fontWeight: "900", color: "#1E293B" },
  payNowBtn: {
    flex: 1.5,
    height: 65,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    elevation: 10,
  },
  payNowText: { color: "#fff", fontSize: 18, fontWeight: "900" },
});

export default PaymentScreen;
