import {COLORS, FONT_SIZE, FONT_FAMILY} from "../../constants/theme.js";


export const styles = {
   container:{
    flex:1,
    backgroundColor: COLORS.primary1,
    alignItems: "center",
    paddingRight:30,
    paddingLeft:30
   },
   Containerinput:{
    width:"100%",
    marginBottom:40,
    
   
   },
   text:{
      color:COLORS.primary5,
      fontSize:FONT_SIZE.md
   },

   
   List:{
    
    backgroundColor:COLORS.primary1
},
icone:{
   width:50,
   height:50,
   margin:10
},

    footer:{
   backgroundColor:COLORS.secondary,
   flexDirection:"row",
   justifyContent: "center",
   height:90,
  
   alignItems:"center"
   },
   excluir:{
      width:55,
      height:55
   },
   iconContainer:{
      flexDirection:"row",
      justifyContent:"center",
      width:"25%",
      marginBottom:10,
      marginTop:10
   },
   selecionado:{
      padding:8,
      borderWidth:1,
      borderRadius:10,
      borderColor:COLORS.primary3
   },
   naoselecionado:{
      padding:8,
      borderWidth:1,
      borderRadius:10,
      borderColor:COLORS.primary1
   }
   
   
  
}


