import { TouchableOpacity, View, Image, Text, FlatList, Alert } from "react-native";
import {styles} from "./lancamentos.style.js";
import icons from "../../constants/icons.js";
import Lancamento from "../../components/lancamento/lancamento.jsx";
import api from "../../constants/api.js"
import { useEffect, useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";




function Lancamentos(props){
      
     const [rec, setRec] = useState(0);
     const [desp, setDesp] = useState(0);
     const [saldo, setSaldo] = useState(0);


      const [showMenu, setShowMenu] = useState(false);
      const [lancamentos, setlancamentos] = useState([]);

      

      const [data, setData] = useState(PrimeiroDiaMes());
       
    function PrimeiroDiaMes(){
        const hoje = new Date();
        return new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    }

    function MesExtenso(dt){
        const meses = [
            "Janeiro", "Fevereiro", "Março", "Abril","Maio", "Junho", "Julho", "Agosto",
            "Setembro", "Outubro", "Novembro", "Dezembro"
        ];

        return meses[dt.getMonth()] + "/" + dt.getFullYear();
    }

    function AddMonth(parms){
        const novaData = new Date(data);
        novaData.setMonth(novaData.getMonth() + parms);
        setData(novaData);
    }

    async function ListarLancamentos() {

       

        try{
               
            const response = await api.get("/lancamentos/", {
                params:{
                     dt_filtro: data.toISOString().substring(0, 10)
                }
            });
            
        
            if(response.data){
              
             setlancamentos(response.data);
             CalculaSaldo(response.data)
               
               
                
                
            }
        }
        catch(error){
            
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

    useFocusEffect(useCallback(()=>{
            ListarLancamentos()
    },[]));

    useEffect(()=>{

        ListarLancamentos();

    }, [data]);

   function CalculaSaldo(lanc){

   

        let  somaRec = 0;
        let  somaDesp = 0;


        lanc.forEach((item)=>{
            if (item.tipo == "D")
                somaDesp = somaDesp + item.valor
            else 
                somaRec = somaRec + item.valor
        });

        setDesp(somaDesp);
        setRec(somaRec);
        setSaldo(somaRec - somaDesp);

    }


      function clickLancamento(){
        
        props.navigation.navigate("lancamento-cad", {
            id_lancamento: 0
        });
    }



    return (
    
    <View style={styles.container}>
        <View style={styles.containerNavigation}>
            <TouchableOpacity onPress={()=> AddMonth(-1)}>
                <Image style={styles.btnNavigation} source={icons.prior}/>
            </TouchableOpacity>

            <View >
                <Text style={styles.textNavigation}>{MesExtenso(data)}</Text>
            </View>


            <TouchableOpacity onPress={()=> AddMonth(+1)}>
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
                                       tipo={item.tipo}
                                        descricao={item.descricao}
                                        categoria={item.categoria}
                                        valor={item.valor}
                                        data={item.dt_lancamento}
                                        id_lancamento={item.id_lancamento}
                                        onClick={onClickLancamento} />
                  }} />



         <View style={styles.footer}>

            <TouchableOpacity onPress={clickLancamento}>
                <Image style={styles.add} source={icons.add2}/>
            </TouchableOpacity>
            
            <View>
                <Text style={styles.titleFooter}>Receitas</Text>
                    <Text style={styles.valueFooter}> {
                    new Intl.NumberFormat("pt-BR",
                        {style:"currency", currency:"BRL"}).format(rec)
                } </Text>
            </View>
            <View>
                <Text style={styles.titleFooter}>Despesas</Text>
                <Text style={styles.valueFooter}> {
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(desp)
               } </Text>
            </View>
            <View>
                <Text style={styles.titleFooter}>Saldo</Text>
                <Text style={styles.valueFooter}> {
                new Intl.NumberFormat("pt-BR",
                    {style:"currency", currency:"BRL"}).format(saldo)
               } </Text>
            </View>
         </View>

        

    </View>
    )
}



export default Lancamentos