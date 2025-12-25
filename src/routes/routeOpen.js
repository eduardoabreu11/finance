import Onboarding from "../screens/onboarding/onboarding.jsx";
import Login from "../screens/login/login.jsx";
import createAccount from "../screens/account/acount.jsx";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

function RoutesOpen(){
    
    
    return <NavigationContainer>

        <Stack.Navigator>
            <Stack.Screen name="Onboarding" component={Onboarding}
            options={{
                headerShown:false
            }} />
            <Stack.Screen name="Login" component={Login}
             options={{
                headerShown:false
            }} />
            <Stack.Screen name="CreateAccount" component={createAccount}
             options={{
                headerShown:false
            }} />
        </Stack.Navigator>
        
    </NavigationContainer>
    




}


export default RoutesOpen