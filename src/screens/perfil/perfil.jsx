import { styles } from "./perfil.style.js";
import { View,Text,TouchableOpacity,Image, Alert} from "react-native";
import TextBox from "../../components/textbox/textbox.jsx"
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import icons from "../../constants/icons.js";
import api from "../../constants/api.js"


function Perfil(props){

    const [email, setEmail] = useState("");
    const [nome, setNome] = useState("");
    const nav = useNavigation();


   
async  function ClickSalvar(){
        const dados ={
            nome: nome,
            email: email,
            
        };

        console.log("Dados que serão enviados:", dados);

       try{

        console.log("Dados que serão enviados:", dados);
        const   response = await api.put("/usuarios", dados);
      
            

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

        async function DadosPerfil() {

         try{
              
            const response = await api.get("/usuarios");

          
            if(response.data){
                console.log("CHAMOU DadosPerfil");
                console.log("RETORNO PERFIL", response.data);
            
                setNome(response.data.nome)
                setEmail(response.data.email)
                

            
              
                
            }
        }
        catch(error){
            
            if(error.response?.data.error)
                Alert.alert( error.response?.data.error)
            else
                Alert.alert( "Ocorreu um erro, tente novamente mais tarde")
        }

};


    useEffect(()=>{
        nav.setOptions({
            headerRight:()=>{
              return <TouchableOpacity onPress={ClickSalvar}>
                  <Image source={icons.save} style={{width:40, height:40}}/>
              </TouchableOpacity>
              
            },
        })
    },[nome,email]);

    useEffect(()=>{
        DadosPerfil()
        console.log("useEffect Perfil rodou");
    },[])

    return <View style={styles.container} >
       


         <View style={styles.Containerinput}>
             <Text style={styles.titulo}>Nome</Text>
            <TextBox onChangeText={(text)=>setNome(text)} placeholder="Digite seu nome"
                     value={nome}
                      />
        </View>
        
        
        <View style={styles.Containerinput}>
            <Text style={styles.titulo}>Email</Text>
            <TextBox placeholder="Digite seu email"
                     value={email}
                     onChangeText={(text)=>setEmail(text)} />
        </View>

        
        

       
        </View> 
}



export default Perfil