import AsyncStorage from '@react-native-async-storage/async-storage';

async function SaveUsuario(usuario){
    try{
        await AsyncStorage.setItem("usuario-finance",JSON.stringify(usuario))
    } catch(error){
        console.log("error ao salvar no storage")
    }
}

async function LoadUsuario(){
    try{
        const storage = await AsyncStorage.getItem("usuario-finance");
        return storage ? JSON.parse(storage) : {};
       
    } catch(error){
        console.log("error ao ler dados no storage")
    }
}

export {SaveUsuario, LoadUsuario}