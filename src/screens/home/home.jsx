import { Image,View,Text, TouchableOpacity, FlatList } from "react-native";
import icons from "../../constants/icons.js";
import {styles} from "./home.style.js";
import Button from "../../components/button/button.jsx";
import{lancamentos} from "../../constants/data.js";
import Lancamento from "../../components/lancamento/lancamento.jsx";
import Modal from "react-native-modal";
import { useState } from "react";


function Home(props){
    const [showMenu, setShowMenu] = useState(false);

    function AbrirMenu(){
        setShowMenu(!showMenu)
    }

    function ClickDesconectar(){
        setShowMenu(false)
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

                    <TouchableOpacity style={styles.itemMenu}>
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
            <Text style={styles.saldo}>2.500,00</Text>
        </View>

        <View style={styles.containerValores}>

            <View style={styles.containerReceita}>
                <Image source={icons.receita} style={styles.iconReceita}/>
                <View style={styles.containerValor}>
                    <Text style={styles.textReceita}>ReceitasL</Text>
                    <Text style={styles.valorReceita}>5.500,00</Text>
                </View>
            </View>


            <View style={styles.containerReceita}>
                <Image source={icons.despesa} style={styles.iconReceita}/>
                <View style={styles.containerValor}>
                    <Text style={styles.textReceita}>Despesas</Text>
                    <Text style={styles.valorReceita}>2.500,00</Text>
                </View>
            </View>
        </View>


        <View style={styles.headerList}>
            <Text style={styles.textUltimo}>Últimos lançamentos</Text>
            <TouchableOpacity >
                <Text style={styles.textTodos}>Ver todos</Text>
            </TouchableOpacity>
        </View>

        <FlatList data={lancamentos}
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

        <View style={styles.containerFooter}>
            <TouchableOpacity onPress={ClickLancamentos}>
                <Image style={styles.btnAdd} source={icons.add}  />
            </TouchableOpacity>
        </View>



    </View>

                )

}


export default Home