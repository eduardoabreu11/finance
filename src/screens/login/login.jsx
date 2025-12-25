import {styles} from "./login.style.js"
import { View, Image, Text, Alert } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";
import TextBox from "../../components/textbox/textbox.jsx"
import Lancamento from "../../components/lancamento/lancamento.jsx";
import { useState, useContext } from "react";
import api from "../../constants/api.js";
import { AuthContext } from "../../contexts/auth.js";
import { SaveUsuario} from "../../constants/storage.js";


function Login(){


     const [email, setEmail] = useState("");
     const [senha, setSenha] = useState("");

     const {user, setUser} = useContext(AuthContext);


  async  function ProcessarLogin(){
        try{
               
            const response = await api.post("/usuarios/login", {email,senha});
          
            
            
            
            if(response.data){
              
                api.defaults.headers.common['Authorization'] = "Bearer " + response.data.token;
                await  SaveUsuario(response.data)
                setUser(response.data);
            }
        }
        catch(error){
            if(error.response?.data.error)
                Alert.alert(error.response?.data.error)
            else
                Alert.alert("Ocorreu um erro, tente novamente mais tarde")
        }
    }

    

    



    return <View style={styles.container} >
        <Image style={styles.logo} source={icons.logo} />
        <Text style={styles.titulo}>Acessar sua conta</Text>
        
        
        <View style={styles.Containerinput}>
            <TextBox placeholder="E-mail"
                     value={email}
                     onChangeText={(text)=> setEmail(text)} />
        </View>

        <View style={styles.Containerinput}>


            <TextBox placeholder="Senha"
                     value={senha}
                     onChangeText={(text)=> setSenha(text)}
                     isPassword={true} />
            
        </View>

            <Button onPress={ProcessarLogin} color="secondary" text="Acessar"/>
        
           
        </View> 
}



export default Login;