import { useFonts,Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { ActivityIndicator,} from 'react-native';
import Routes from "./src/routes/routes.js";

import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthProvider } from './src/contexts/auth.js';





export default function App() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });

  return<AuthProvider>
    {
    fontsLoaded ? (
    

    

      <SafeAreaView style={{ flex: 1 }}>
        <Routes />
      </SafeAreaView>
    
  ) : (
    <ActivityIndicator />
  )
}
  </AuthProvider>
}

