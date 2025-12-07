/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, Text, useColorScheme, View } from 'react-native';
import { NitroMath, Camera } from 'react-native-math';
// import { callback } from 'react-native-nitro-modules';
import {
  // SafeAreaProvider,
  SafeAreaView,
  // useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  // const ref = useRef<typeof Camera>(null);
  return (
    <SafeAreaView>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View
        style={{
          margin: 20,
        }}
      >
        <Text>Nitro Module : {NitroMath.add(300, 384)}</Text>
      </View>
      <Camera enableFlash={true} />
    </SafeAreaView>
  );
}

export default App;
