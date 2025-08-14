import {styles} from "./onboarding.style.js"
import { View, Image, Text } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";


function Onboarding(){


    function Login(){

    }

    function CreateAccount(){

    }






    return <View style={styles.container} >
        <Image style={styles.logo} source={icons.logo} />
        <Text style={styles.titulo}>Bem-vindo(a) ao Finance</Text>
        <Text style={styles.subtitulo} >Gerenciar seu dinheiro nunca foi tão simples e fácil.</Text>


        <Button onPress={Login} color="secondary" text="acessar minha conta"/>
        <Button onPress={CreateAccount} color="primary" text="acessar minha conta"/>

       
        </View> 
}



export default Onboarding;