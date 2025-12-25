import {styles} from "./account.style.js"
import { View, Image, Text } from "react-native";
import icons from "../../constants/icons.js";
import Button from "../../components/button/button.jsx";
import TextBox from "../../components/textbox/textbox.jsx"
import { useState } from "react";


function CreateAccount(){

    const [email, setEmail] = useState("");
    const [nome, setNome] = useState("");
    const [senha, setSenha] = useState("");
    const [senha2, setSenha2] = useState("");


    function CriarConta(){
        // aqui você envia pro backend depois
        console.log({nome, email, senha, senha2});
    }

    return (
        <View style={styles.container}>
            <Image style={styles.logo} source={icons.logo} />
            <Text style={styles.titulo}>Criar nova conta.</Text>

            <View style={styles.Containerinput}>
                <TextBox 
                    placeholder="nome"
                    value={nome}
                    onChangeText={setNome}
                />
            </View>

            <View style={styles.Containerinput}>
                <TextBox 
                    placeholder="email"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <View style={styles.Containerinput}>
                <TextBox 
                    placeholder="Senha"
                    value={senha}
                    onChangeText={setSenha}
                    isPassword={true}
                />
            </View>

            <View style={styles.Containerinput}>
                <TextBox 
                    placeholder="Confirme a senha"
                    value={senha2}
                    onChangeText={setSenha2}
                />
            </View>

            <Button onPress={CriarConta} color="secondary" text="Criar Conta"/>
        </View>
    )
}

export default CreateAccount;