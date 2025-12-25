import { styles } from "./categoria.style.js";
import { View, Alert, FlatList, Image, Text, TouchableOpacity,  } from "react-native";
import api from "../../constants/api.js";
import icons from "../../constants/icons.js";
import { useEffect, useState, useCallback } from "react";
import cat from "../../services/categoria.js"
import { useFocusEffect } from "@react-navigation/native";


function Categorias(props){

    const [showMenu, setShowMenu] = useState(false);
    const [categorias, setCategorias] = useState([])


    function click(id){
        
        props.navigation.navigate("categoria-cad",{
            id_categoria:id
        });
    }

      function ClickCategoria(){
        setShowMenu(false)
        props.navigation.navigate("categoria-cad",{
            id_categoria:0
        });
    }

    async function ListarCategoria() {

       setCategorias(await cat.Listar())
    



    }


    useEffect(()=>{
        ListarCategoria()
    },[categorias]);


     useFocusEffect(useCallback(()=>{
                ListarCategoria()
        },[]));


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
            <TouchableOpacity onPress={ClickCategoria} >
                
                <View>
                  <Image style={styles.btnAdd} source={icons.add2}  />
                </View>
                

            </TouchableOpacity>

            <Text style={styles.txtFooter}>{categorias.length} categorias</Text>
        </View>


    </View>
}


export default Categorias