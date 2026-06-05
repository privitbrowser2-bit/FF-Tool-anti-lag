import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const ADMOB_PUBLISHER_ID = 'ca-app-pub-6718038985057828';
const BANNER_ID = 'ca-app-pub-6718038985057828/5364644957';

const adHtml = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADMOB_PUBLISHER_ID}" crossorigin="anonymous"></script>
</head>
<body style="margin:0;padding:0;background:transparent;">
<ins class="adsbygoogle"
  style="display:block"
  data-ad-client="${ADMOB_PUBLISHER_ID}"
  data-ad-slot="5364644957"
  data-ad-format="auto"
  data-full-width-responsive="true"></ins>
<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</body>
</html>
`;

export default function AdBanner() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ html: adHtml }}
        style={styles.webview}
        scrollEnabled={false}
        javaScriptEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 60, marginVertical: 4, overflow: 'hidden' },
  webview: { flex: 1, backgroundColor: 'transparent' },
});
