import Onboarding from "../screens/onboarding/onboarding.jsx";
import Login from "../screens/login/login.jsx";
import createAccount from "../screens/account/acount.jsx";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

function RoutesOpen(){
    
    
    return <Stack.Navigator>
        <Stack.Screen name="Onboarding" component={Onboarding}
        options={{
            headerShown:false
        }} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="CreateAccount" component={createAccount} />
    </Stack.Navigator>




}


export default RoutesOpen