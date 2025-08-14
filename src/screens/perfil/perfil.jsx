import { styles } from "./perfil.style.js";
import { View,Text,TouchableOpacity,Image} from "react-native";
import TextBox from "../../components/textbox/textbox.jsx"
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import icons from "../../constants/icons.js";


function Perfil(){

    const [email, setEmail] = useState("");
    const [nome, setNome] = useState("");
    const nav = useNavigation();


    function ChangeText(){
        console.log("ae")
    }
    function ClickSalvar(){
        console.log("ae")
    }

    useEffect(()=>{
        nav.setOptions({
            headerRight:()=>{
              return <TouchableOpacity onPress={ClickSalvar}>
                  <Image source={icons.save} style={{width:40, height:40}}/>
              </TouchableOpacity>
              
            },
        })
    },[])

    return <View style={styles.container} >
       


         <View style={styles.Containerinput}>
             <Text style={styles.titulo}>Criar nova conta.</Text>
            <TextBox placeholder="Digite seu nome"
                     value=""
                     onChangeText={ChangeText} />
        </View>
        
        
        <View style={styles.Containerinput}>
            <Text style={styles.titulo}>Criar nova conta.</Text>
            <TextBox placeholder="Digite seu email"
                     value=""
                     onChangeText={ChangeText} />
        </View>

        
        

       
        </View> 
}



export default Perfil