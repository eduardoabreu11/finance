import { TouchableOpacity, View, Image, Text } from "react-native"
import {styles} from "./lancamento.style.js"



function Lancamento(props){

    const dt = new Date(props.data + "T00:00:00")


    return <TouchableOpacity style={styles.lancamento} onPress={()=>{props.onClick(props.id_lancamento)}}>
        <View>
            <Image source={{uri:props.icone}} style={styles.icone}/>
        </View>

        <View style={styles.containerTexto}>
            <Text style={styles.descricao}>{props.descricao}</Text>
            <Text style={styles.categoria}>{props.categoria}</Text>
        </View>

        <View style={styles.containerValor}>
            <Text style={styles.valor}>
                {
                    props.tipo =="D" ? "- " : "+ "
                }
               {
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(props.valor)
               } 
                </Text>

            <Text style={styles.data}>{dt.toLocaleDateString()}</Text>
        </View>
    </TouchableOpacity>
}


export default Lancamento