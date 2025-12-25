import api from "../constants/api";


async function Listar() {
    try{
              
            const response = await api.get("/categorias");
            
          
          
            if(response.data){
              return response.data
                
            }else{
                return [];
            }
        }
        catch(error){
            
            if(error.response?.data.error)
                throw error.response?.data.error
            else
                throw "Ocorreu um erro, tente novamente mais tarde"
        }
}


export default {Listar}