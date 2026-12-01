// Metro ist der Bundler von Expo. Für die Web-Version von expo-sqlite muss er .wasm-Dateien
// als Asset kennen. Auf dem Android-Handy wird dies nicht gebraucht, schadet dort aber nicht.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push('wasm');

module.exports = config;
