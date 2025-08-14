import { TouchableOpacity, View, Image, Text, FlatList } from "react-native";
import {styles} from "./lancamentos.style.js";
import icons from "../../constants/icons.js";
import Lancamento from "../../components/lancamento/lancamento.jsx";
import {lancamentos} from "../../constants/data.js"




function Lancamentos(props){
    return (
    
    <View style={styles.container}>
        <View style={styles.containerNavigation}>
            <TouchableOpacity>
                <Image style={styles.btnNavigation} source={icons.prior}/>
            </TouchableOpacity>

            <View >
                <Text style={styles.textNavigation}>Janeiro</Text>
            </View>


            <TouchableOpacity>
                <Image style={styles.btnNavigation} source={icons.next}/>
            </TouchableOpacity>

        </View>
       

          <FlatList  data={lancamentos}
                    style={{ flex: 1 }}
                  keyExtractor={(item)=> item.id_lancamento}
                  showsVerticalScrollIndicator ={false}
                  contentContainerStyle={styles.List}
                  renderItem={({item})=>{
                    return <Lancamento icone={item.icone}
                                        descricao={item.descricao}
                                        categoria={item.categoria}
                                        valor={item.valor}
                                        data={item.dt_lancamento} />
                  }} />



         <View style={styles.footer}>

            <TouchableOpacity>
                <Image style={styles.add} source={icons.add2}/>
            </TouchableOpacity>
            
            <View>
                <Text style={styles.titleFooter}>Receitas</Text>
                <Text style={styles.valueFooter}>1.000,00</Text>
            </View>
            <View>
                <Text style={styles.titleFooter}>Despesas</Text>
                <Text style={styles.valueFooter}>50,00</Text>
            </View>
            <View>
                <Text style={styles.titleFooter}>Saldo</Text>
                <Text style={styles.valueFooter}>200,00</Text>
            </View>
         </View>

        

    </View>
    )
}



export default Lancamentos