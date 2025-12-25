import { styles } from "./lancamento-cad.style.js";
import { View,Text,TouchableOpacity,Image, Alert} from "react-native";
import TextBox from "../../components/textbox/textbox.jsx"
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import icons from "../../constants/icons.js";
import {Picker} from '@react-native-picker/picker';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS } from "../../constants/theme.js";
import categoria from "../../services/categoria.js";
import api from "../../constants/api.js";
import CurrencyInput from 'react-native-currency-input';


function LancamentoCad(props){
    const [dtLancamento, setdtLancamento] = useState(new Date());
    const [showData, setShowData] = useState(false);
    const [tipoLancamento, settipoLancamento] = useState(0);
    const [descricao, setDescricao] = useState("");
    const [valor, setValor] = useState(0);
    const nav = useNavigation();
    const [idCategoria, setidCategoria] = useState(null);
    const [categorias, setCategorias] = useState([]);


    const id_lancamento = props.route.params.id_lancamento;

    



    const onChangeData = (event, selectedDate) => {
    
    setShowData(false);
    setdtLancamento(selectedDate);
  };


  async function ClickSalvar(){
    const dados = {
        descricao,
        valor,
        id_categoria: idCategoria,
        tipo: tipoLancamento == 0 ? "R" : "D",
        dt_lancamento: dtLancamento.toISOString().substring(0, 10)
    }

    try{
        let response;
        
        if (id_lancamento > 0) {
            response = await api.put(`/lancamentos/${id_lancamento}`, dados);
        } else {
            response = await api.post("/lancamentos", dados);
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
        
        
        
       const  response = await api.delete("/lancamentos/" + id_lancamento);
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


async function DadosLancamento() {

        if(id_lancamento <= 0)
            return;

         try{
              
            const response = await api.get("/lancamentos/" + id_lancamento);
            
          
          
            if(response.data){
                
                
              setDescricao(response.data.descricao);
              setValor(response.data.valor);
              settipoLancamento(response.data.tipo == "R" ? 0 : 1);
              setidCategoria(response.data.id_categoria);
              setdtLancamento(new Date(response.data.dt_lancamento + "T00:00:00"));

            
              
                
            }
        }
        catch(error){
            
            if(error.response?.data.error)
                Alert.alert( error.response?.data.error)
            else
                Alert.alert( "Ocorreu um erro, tente novamente mais tarde")
        }
}

async function CarregarCategorias(){
  try {
    const lista = await categoria.Listar();
    setCategorias(lista);

    // Só carrega os dados do lançamento depois que as categorias chegaram
    if (id_lancamento > 0) {
      DadosLancamento();
    }

  } catch(error) {
    Alert.alert(error);
  }
}
    

    useEffect(()=>{
        nav.setOptions({
            headerRight:()=>{
              return <TouchableOpacity onPress={ClickSalvar}>
                  <Image source={icons.save} style={{width:40, height:40}}/>
              </TouchableOpacity>
              
            },
            headerTitle: id_lancamento > 0 ? "Editar Lançamento" : "Novo Lançamento"
        });

        
    },[descricao,valor, tipoLancamento, idCategoria, dtLancamento])

    useEffect(()=>{

        CarregarCategorias()
    },[]);

    return <>
    
    
    <View style={styles.container} >
       


         <View style={styles.Containerinput}>
             <Text style={styles.titulo}>Descrição</Text>
            <TextBox placeholder="Ex: Ingresso pro teatro"
                     value={descricao}
                     onChangeText={(text) => setDescricao(text)} />
        </View>
        
        
        <View style={styles.containerRow}>
            <View style={styles.valor} >
                <Text style={styles.titulo}>Valor</Text>
                <CurrencyInput value={valor} onChangeValue={setValor}
                style={styles.input} />
            </View>

            <View style={styles.tipoLancamento}>
                <SegmentedControl
                style={styles.segment}
                fontStyle={{color:COLORS.primary4}}
                values={['Receita', 'Despesa']}
                activeFontStyle={{color:COLORS.secondary}}
                selectedIndex={tipoLancamento}
                onChange={(event) => {
                //this.setState({selectedIndex: event.nativeEvent.selectedSegmentIndex});
                settipoLancamento(event.nativeEvent.selectedSegmentIndex)
                }}
            />
                                    
            </View>

            
        </View>


        <View style={styles.Containerinput}>
                <Text style={styles.titulo}>Categoria</Text>
                <Picker
                    style={styles.picker}
                    selectedValue={idCategoria}
                    onValueChange={(itemValue, itemIndex) =>
                        setidCategoria(itemValue)
                    }>
                              <Picker.Item label="Selecione..." value={null} />
                        
                        {
                            categorias.map((cat)=>{
                                return <Picker.Item key={cat.id_categoria} label={cat.categoria} value={cat.id_categoria}  />
                            })
                    
                        }
                    </Picker>
        </View>


        <View style={styles.Containerinput}>
            <Text style={styles.titulo}>Data</Text>
             <TouchableOpacity style= {styles.datePicker} onPress={()=>{
                setShowData(true)
             }}>
                <Text style={styles.titulo}>{dtLancamento.toLocaleDateString()}</Text>
             </TouchableOpacity>
             {

    showData &&  <DateTimePicker
                testID="dateTimePicker"
                value={dtLancamento}
                mode="date"
                is24Hour={true}
                onChange={onChangeData}
                
                />
             }
           
        </View>

        
        
         
        
       
        </View> 

             {
                id_lancamento>0 && <View style={styles.footer}>
        
                    <TouchableOpacity onPress={()=>{
                        Alert.alert("Exclusão","confirma exclusão do lançamento?",
                            [{
                                text: "Sim",
                                onPress:()=>  ClickDelete()
                            },
                            {
                                text: "Não"
                            }
                        
                        ]
                        )
                    }}  >
                        <Image style={styles.add} source={icons.remove}/>
                    </TouchableOpacity>
                    
                    
                 </View>
             }
         

        </>
}



export default LancamentoCad