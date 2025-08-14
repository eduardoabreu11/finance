import {styles} from "./login.style.js"
import { View, Image, Text } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";
import TextBox from "../../components/textbox/textbox.jsx"
import Lancamento from "../../components/lancamento/lancamento.jsx";


function Login(){


    function ProcessarLogin(){

    }

    function ChangeEmail(){

    }

    
    function ChangePassword(){

    }

    



    return <View style={styles.container} >
        <Image style={styles.logo} source={icons.logo} />
        <Text style={styles.titulo}>Acessar sua conta</Text>
        
        
        <View style={styles.Containerinput}>
            <TextBox placeholder="E-mail"
                     value=""
                     onChangeText={ChangeEmail} />
        </View>

        <View style={styles.Containerinput}>


            <TextBox placeholder="Senha"
                     value=""
                     onChangeText={ChangePassword}
                     isPassword={true} />
            
        </View>

            <Button onPress={ProcessarLogin} color="secondary" text="Acessar"/>
        
           
        </View> 
}



export default Login;