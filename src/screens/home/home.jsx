import { Image,View,Text, TouchableOpacity, FlatList, Alert,RefreshControl } from "react-native";
import icons from "../../constants/icons.js";
import {styles} from "./home.style.js";
import Lancamento from "../../components/lancamento/lancamento.jsx";
import Modal from "react-native-modal";
import { useState, useContext, useEffect,useCallback } from "react";
import { AuthContext } from "../../contexts/auth.js";
import api from "../../constants/api.js";
import { SaveUsuario } from "../../constants/storage.js";
import { useFocusEffect } from "@react-navigation/native";


function Home(props){
    const [showMenu, setShowMenu] = useState(false);
    const {setUser} = useContext(AuthContext);
    const [receita, setReceita] = useState(0);
    const [despesa, setDespesa] = useState(0);
    const [saldo, setSaldo] = useState(0);
    const [lancamentos, setlancamentos] = useState([]);
    const [refreshing, setRefreshing] = useState(false);


    function AbrirMenu(){
        setShowMenu(!showMenu)
    }

  async  function ClickDesconectar(){
         api.defaults.headers.common['Authorization'] = " "
        setShowMenu(false)
        await SaveUsuario({})
        setUser({})
    }
    function ClickCategorias(){
        setShowMenu(false)
        props.navigation.navigate("Categorias");
    }

    function ClickLancamentos(){
        setShowMenu(false)
        props.navigation.navigate("Lancamentos");
    }

    
    function ClickPerfil(){
        setShowMenu(false)
        props.navigation.navigate("Perfil");
    }

    function ClickSenha(){
        setShowMenu(false)
        props.navigation.navigate("Senha");
    }

    function ClickLancamentoCad(){
        setShowMenu(false)

        props.navigation.navigate("lancamento-cad", {
            id_lancamento: 0
        });
    }


   async function CarregarDados(){
        


        try{
               setRefreshing(true);
            const response = await api.get("/lancamentos/resumo");
            setRefreshing(false);
          
            
            console.log(response.data);
            
            if(response.data){
              setReceita(response.data.totais.receitas);
              setDespesa(response.data.totais.despesas);
              setSaldo(response.data.totais.receitas - response.data.totais.despesas);
             setlancamentos(response.data.lancamentos);
               
               
                
                
            }
        }
        catch(error){
            setRefreshing(false)
            if(error.response?.data.error)
                Alert.alert(error.response?.data.error)
            else
                Alert.alert("Ocorreu um erro, tente novamente mais tarde")
        }
    }


    function onClickLancamento(id){
         props.navigation.navigate("lancamento-cad", {
            id_lancamento: id
        });
    }


useEffect(()=>{
    CarregarDados()
},[]);

useFocusEffect(useCallback(()=>{
        CarregarDados()
},[]));



return    (


<View style={styles.container}>

        <Modal isVisible={showMenu} style={styles.menu}
                onBackdropPress={()=> setShowMenu(false)}
                animationIn="slideInLeft"
                animationOut="slideOutLeft">


            <View style={styles.backgourndMenu}>
                <Image style={styles.logoMenu} source={icons.logo}  />
                <View>
                    <TouchableOpacity onPress={ClickPerfil} style={styles.itemMenu}>
                        <Text style={styles.textMenu}>Meu perfil</Text>

                    </TouchableOpacity>
                    
                    <TouchableOpacity onPress={ClickLancamentos} style={styles.itemMenu}>
                        <Text style={styles.textMenu}>Lançamentos</Text>

                    </TouchableOpacity>
                    
                    <TouchableOpacity onPress={ClickCategorias} style={styles.itemMenu}>
                        <Text style={styles.textMenu}>Categoria</Text>

                    </TouchableOpacity>

                    <TouchableOpacity onPress={ClickSenha} style={styles.itemMenu}>
                        <Text style={styles.textMenu}>Alterar Senha</Text>

                    </TouchableOpacity>
                    
                    
                </View>

                <View>
                    <TouchableOpacity onPress={ClickDesconectar} style={styles.itemMenu}>
                        <Text style={styles.textMenuLogout}>Desconectar</Text>

                    </TouchableOpacity>
                    
                </View>
            </View>
        </Modal>

       
        <View style={styles.header}>
            <TouchableOpacity style={styles.btnMenu} onPress={AbrirMenu}>
                 <Image style={styles.iconMenu} source={icons.menu} />
            </TouchableOpacity>

            <Image style={styles.logo} source={icons.finance} />
           
        </View>

        <View style={styles.containerSaldo}>
            <Text style={styles.titulo}>SALDO ATUAL</Text>
            <Text style={styles.saldo}>{
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(saldo)
               }</Text>
        </View>

        <View style={styles.containerValores}>

            <View style={styles.containerReceita}>
                <Image source={icons.receita} style={styles.iconReceita}/>
                <View style={styles.containerValor}>
                    <Text style={styles.textReceita}>Receitas</Text>
                    <Text style={styles.valorReceita}>{
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(receita)
               }</Text>
                </View>
            </View>


            <View style={styles.containerReceita}>
                <Image source={icons.despesa} style={styles.iconReceita}/>
                <View style={styles.containerValor}>
                    <Text style={styles.textReceita}>Despesas</Text>
                    <Text style={styles.valorReceita}>{
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(despesa)
               }</Text>
                </View>
            </View>
        </View>


        <View style={styles.headerList}>
            <Text style={styles.textUltimo}>Últimos lançamentos</Text>
            <TouchableOpacity onPress={ClickLancamentos} >
                <Text style={styles.textTodos}>Ver todos</Text>
            </TouchableOpacity>
        </View>

        
        <FlatList data={lancamentos}
                 style={{ flex: 1 }}
                  keyExtractor={(item) => item.id_lancamento}
                  showsVerticalScrollIndicator ={false}
                  contentContainerStyle={styles.List}
                  refreshControl={<RefreshControl 
                                        refreshing={refreshing}
                                        onRefresh={CarregarDados}
                                        colors={[styles.refresh]}
                                        progressBackgroundColor={styles.refreshBg}

                    />}
                  renderItem={({item})=>{
                    return <Lancamento icone={item.icone}
                                        descricao={item.descricao}
                                        tipo={item.tipo}
                                        categoria={item.categoria}
                                        valor={item.valor}
                                        data={item.dt_lancamento}
                                        id_lancamento={item.id_lancamento}
                                        onClick={onClickLancamento} />
                  }} />

        <View style={styles.containerFooter}>
            <TouchableOpacity onPress={ClickLancamentoCad}>
                <Image style={styles.btnAdd} source={icons.add}  />
            </TouchableOpacity>
        </View>



    </View>

                )

}


export default Home