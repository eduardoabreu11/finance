import { styles } from "./senha.style.js";
import { View,Text,TouchableOpacity,Image, Alert} from "react-native";
import TextBox from "../../components/textbox/textbox.jsx"
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import icons from "../../constants/icons.js";
import api from "../../constants/api.js";


function Perfil(props){

   
    const [senha, setSenha] = useState("");
    const [senha2, setSenha2] = useState("");
    const nav = useNavigation();




    

 async   function ClickSalvar(){


        if( !senha){
            Alert.alert("informe uma senha");
            return;}
        
        if( senha != senha2){
            Alert.alert("As senhas não conferem. Digite novamente");
            return;}


       try{

        
        
        const   response = await api.put("/usuarios/password",{
            senha: senha
       });
      
            

        if(response.data){
            props.navigation.goBack()
        }
    }
    catch(error){
        if(error.response?.data.error)
            Alert.alert(error.response?.data.error)
        else
            Alert.alert("Ocorreu um erro, tente novamente mais tarde")
    }
    }

    useEffect(()=>{
        nav.setOptions({
            headerRight:()=>{
              return <TouchableOpacity onPress={ClickSalvar}>
                  <Image source={icons.save} style={{width:40, height:40}}/>
              </TouchableOpacity>
              
            },
        })
    },[senha, senha2])

    return <View style={styles.container} >
       


         <View style={styles.Containerinput}>
             <Text style={styles.titulo}>Nova senha</Text>
            <TextBox placeholder=""
                     value={senha}
                     onChangeText={(text)=>setSenha(text)} />
        </View>
        
        
        <View style={styles.Containerinput}>
            <Text style={styles.titulo}>Confirmar nova senha</Text>
            <TextBox placeholder=""
                     value={senha2}
                     onChangeText={(text)=>setSenha2(text)} />
        </View>

        
        

       
        </View> 
}



export default Perfil