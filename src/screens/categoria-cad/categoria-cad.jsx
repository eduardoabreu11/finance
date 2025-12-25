import { styles } from "../categoria-cad/categoria-cad-style.js";
import { View, Text,TouchableOpacity, Image,FlatList, Alert } from "react-native";
import icons from "../../constants/icons";

import TextBox from "../../components/textbox/textbox";
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import api from "../../constants/api.js"


function CategoriaCad(props){
    const nav = useNavigation();
    const [iconSelecao, setIconSelecao] = useState("");
    const [categoria, setCategoria] = useState("");
    const [icones, setIcones] = useState([]);
    
    
     const id_categoria = props.route.params.id_categoria;

  async  function ClickSalvar(){
        const dados ={
            categoria: categoria,
            icone: iconSelecao
        };

       try{

        var response;

        
        if (id_categoria > 0) {
            response = await api.put("/categorias/"+ id_categoria, dados);
        } else {
            response = await api.post("/categorias", dados);
        }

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

    async function ClickDelete(id) {
         

    try{
        
        
        
       const  response = await api.delete("/categorias/" + id_categoria);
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
    
   
    async function DadosCategoria() {

        if(id_categoria <= 0)
            return;

         try{
              
            const response = await api.get("/categorias/" + id_categoria);
            
          
          
            if(response.data){
                setCategoria(response.data.categoria)
                setIconSelecao(response.data.icone);
              

            
              
                
            }
        }
        catch(error){
            
            if(error.response?.data.error)
                Alert.alert( error.response?.data.error)
            else
                Alert.alert( "Ocorreu um erro, tente novamente mais tarde")
        }
};

async function  ListarIcones(){

     

         try{
              
            const response = await api.get("/categorias/icones");

          
            if(response.data){
            
                setIcones(response.data);
                

            
              
                
            }
        }
        catch(error){
            
            if(error.response?.data.error)
                Alert.alert( error.response?.data.error)
            else
                Alert.alert( "Ocorreu um erro, tente novamente mais tarde")
        }


}



      useEffect(()=>{
            nav.setOptions({
                headerRight:()=>{
                  return <TouchableOpacity onPress={ClickSalvar}>
                      <Image source={icons.save} style={{width:40, height:40}}/>
                  </TouchableOpacity>
                  
                },
                headerTitle: id_categoria > 0 ? "Editar Categoria" : "Nova Categoria"
            })
        },[iconSelecao, categoria]);

        useEffect(()=>{
        ListarIcones();
        
    },[]);

   


useEffect(() => {
    if (icones.length > 0) {
        DadosCategoria();
    }
}, [icones]);

        



    return <>
        <View style={styles.container}>
              <View style={styles.Containerinput}>
                    <Text style={styles.titulo}>Nome Cateegoria</Text>
                    <TextBox placeholder="Ex: Ingresso pro teatro"
                             onChangeText={(text)=> setCategoria(text)}
                             value={categoria} />
            </View>
            <Text style={styles.text}>Icones:</Text>

             <FlatList data={icones}
                  keyExtractor={(item)=> item.id_icone}
                  showsVerticalScrollIndicator ={false}
                  contentContainerStyle={styles.List}
                  numColumns={4}
                  renderItem={({item})=>{

                       
                        

                    return <TouchableOpacity style={styles.iconContainer} onPress={()=>setIconSelecao(item.icone)}>
                        <View style={ item.icone == iconSelecao ? styles.selecionado : styles.naoselecionado}>

                             <Image 
                                source={{ uri: item.icone }} 
                                style={styles.icone }
                                    />
                        </View>
                    </TouchableOpacity>
                  }} />
        </View>


          {
                id_categoria > 0 &&

                    <View style={styles.footer}>

                
            
                    
                                <TouchableOpacity onPress={()=>{
                            Alert.alert("Exclusão","confirma exclusão da Categoria?",
                                [{
                                    text: "Sim",
                                    onPress:()=>  ClickDelete()
                                },
                                {
                                    text: "Não"
                                }
                            
                            ]
                            )
                        }} >

                        
                                    <Image style={styles.add} source={icons.remove}/>
                                </TouchableOpacity>
                                
                                
                            </View>
            }

         
        
    </>
}


export default CategoriaCad