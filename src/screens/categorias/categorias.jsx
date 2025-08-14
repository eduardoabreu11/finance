import { styles } from "./categoria.style.js";
import { View, Alert, FlatList, Image, Text, TouchableOpacity } from "react-native";
import { categorias } from "../../constants/data.js";
import icons from "../../constants/icons.js"


function Categorias(props){


    function click(id){
        Alert.alert("Clicou no id: " + id);
    }


    return <View style={styles.container}>

        <FlatList  data={categorias}
                  
                  keyExtractor={(item)=> item.id_categoria}
                  showsVerticalScrollIndicator ={false}
                  contentContainerStyle={styles.List}
                  renderItem={({item})=>{
                    return<TouchableOpacity style={styles.Categoria} onPress={() => click(item.id_categoria)}>
                        <Image  source={{ uri: item.icone }} style={{ width: 50, height: 50 }}/>
                        <Text style={styles.texto}>{item.categoria}</Text>
                    </TouchableOpacity>
                  }} />

        <View style={styles.containerFooter} >
            <TouchableOpacity  >
                <Image style={styles.btnAdd} source={icons.add2}  />

            </TouchableOpacity>

            <Text style={styles.txtFooter}>8 categorias</Text>
        </View>


    </View>
}


export default Categorias