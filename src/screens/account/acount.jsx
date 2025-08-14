import {styles} from "./account.style.js"
import { View, Image, Text } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";
import TextBox from "../../components/textbox/textbox.jsx"


function CreateAccount(){


    function CriarConta(){

    }

    function ChangeText(){

    }



    
  



    return <View style={styles.container} >
        <Image style={styles.logo} source={icons.logo} />
        <Text style={styles.titulo}>Criar nova conta.</Text>


         <View style={styles.Containerinput}>
            <TextBox placeholder="Nome"
                     value=""
                     onChangeText={ChangeText} />
        </View>
        
        
        <View style={styles.Containerinput}>
            <TextBox placeholder="E-mail"
                     value=""
                     onChangeText={ChangeText} />
        </View>

        <View style={styles.Containerinput}>


            <TextBox placeholder="Senha"
                     value=""
                     onChangeText={ChangeText}
                     isPassword={true} />
            
        </View>

        <View style={styles.Containerinput}>
            <TextBox placeholder="Confirme a senha"
                     value=""
                     onChangeText={ChangeText} />
        </View>

            <Button onPress={CriarConta} color="secondary" text="Criar Conta"/>
        

       
        </View> 
}



export default CreateAccount;