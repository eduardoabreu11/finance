import {styles} from "./onboarding.style.js"
import { View, Image, Text } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";
import { useContext, useEffect, useState } from "react";
import {  LoadUsuario } from "../../constants/storage.js";
import api from "../../constants/api.js";
import { AuthContext } from "../../contexts/auth.js";


function Onboarding(props){
const [showMenu, setShowMenu] = useState(false);
const {setUser} = useContext(AuthContext)

    function Login(){
        setShowMenu(false)
        props.navigation.navigate("Login");
    }



    function CreateAccount(){
        
        setShowMenu(false)
        props.navigation.navigate("CreateAccount");
    }

   async function VerificarUsuario(){
        try{
            const usuario = await LoadUsuario();

            if (usuario.token){
                api.defaults.headers.common['Authorization'] = "Bearer " + usuario.token
                setUser(usuario)
            }
        }catch(error){
            
        }
    }
    




useEffect(()=>{
    VerificarUsuario()
}, [])



    return <View style={styles.container} >
        <Image style={styles.logo} source={icons.logo} />
        <Text style={styles.titulo}>Bem-vindo(a) ao Finance</Text>
        <Text style={styles.subtitulo} >Gerenciar seu dinheiro nunca foi tão simples e fácil.</Text>


        <Button onPress={Login} color="secondary" text="acessar minha conta"/>
        <Button onPress={CreateAccount} color="primary" text="criar conta"/>

       
        </View> 
}



export default Onboarding;