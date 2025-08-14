import { useFonts,Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { ActivityIndicator,} from 'react-native';
import Routes from "./src/routes/routes.js";
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';





export default function App() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });

  return fontsLoaded ? (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <Routes />
      </SafeAreaView>
    </NavigationContainer>
  ) : (
    <ActivityIndicator />
  );
}

