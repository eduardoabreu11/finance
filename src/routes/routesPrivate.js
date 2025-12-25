
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { COLORS } from "../constants/theme.js";


import Perfil from "../screens/perfil/perfil.jsx";
import Categorias from "../screens/categorias/categorias.jsx";
import Home from "../screens/home/home.jsx";
import Lancamentos from "../screens/lancamentos/lancamentos.jsx";
import Senha from "../screens/senha/senha.jsx";
import lacamentoCad from "../screens/lancamento-cad/lancamento-cad.jsx";
import categoriaCad from "../screens/categoria-cad/categoria-cad.jsx"
import { NavigationContainer } from "@react-navigation/native";


const Stack = createNativeStackNavigator();

function RoutesPrivate(){
    
    
    return <NavigationContainer>
        <Stack.Navigator>

        

          <Stack.Screen name="Home" component={Home}
        options={{
            headerShown:false
        }} />

          <Stack.Screen name="Categorias" component={Categorias}
        options={{
             headerTitle: "Categorias",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4
        }} />



        
        
         <Stack.Screen name="Lancamentos" component={Lancamentos}
         options={{
            headerTitle: "lançamentos",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4
        }} />

          <Stack.Screen name="Perfil" component={Perfil}
        options={{
             headerTitle: "Editar Perfil",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4,
            
            
        }} />
       
          <Stack.Screen name="Senha" component={Senha}
        options={{
             headerTitle: "Editar Senha",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4,
            
            
        }} />
       
          <Stack.Screen name="lancamento-cad" component={lacamentoCad}
        options={{
             headerTitle: "Novo Lançamento",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4,
            
            
        }} />
       
          <Stack.Screen name="categoria-cad" component={categoriaCad}
        options={{
             headerTitle: "Nova Categoria",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerTintColor:COLORS.primary4,
            
            
        }} />
       


      

       
       
    </Stack.Navigator>
    </NavigationContainer>
    
    




}


export default RoutesPrivate