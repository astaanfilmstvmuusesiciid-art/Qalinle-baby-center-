import React from "react";
import { View, ActivityIndicator, BackHandler, Platform } from "react-native";
import { WebView } from "react-native-webview";
import { StatusBar } from "expo-status-bar";

const STORE_URL = "https://raw.githubusercontent.com/astaanfilmstvmuusesiciid-art/Qalinle-baby-center-/main/index.html";

export default function App() {
  const webView = React.useRef(null);
  React.useEffect(() => {
    if (Platform.OS !== "android") return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (webView.current) { webView.current.goBack(); return true; }
      return false;
    });
    return () => sub.remove();
  }, []);
  return (
    <View style={{ flex: 1, backgroundColor: "#0E0D10" }}>
      <StatusBar style="light" backgroundColor="#0E0D10" />
      <WebView
        ref={webView}
        source={{ uri: STORE_URL }}
        style={{ flex: 1, backgroundColor: "#0E0D10" }}
        javaScriptEnabled
        domStorageEnabled
        setSupportMultipleWindows={false}
        originWhitelist={["https://*"]}
        startInLoadingState
        renderLoading={() => <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#0E0D10" }}><ActivityIndicator size="large" color="#FF7AB8" /></View>}
      />
    </View>
  );
}
