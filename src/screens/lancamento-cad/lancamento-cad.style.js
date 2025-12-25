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
   containerRow:{
      width:"100%",
    marginBottom:25,
     flexDirection: "row",
     
     
   },
   titulo:{
    color:COLORS.primary4,
    fontSize:FONT_SIZE.md,
    marginBottom:5
   },
   valor:{
      flex:1
   },
   tipoLancamento:{
      width:160,
      marginTop:25,
      
   },

   segment:{height:50, 
     
      marginLeft:10

   },
   picker:{
      backgroundColor:COLORS.primary2,
       borderRadius:5,
       color:COLORS.primary5,
       fontFamily:FONT_FAMILY.regular
   },

   datePicker:{
       backgroundColor:COLORS.primary2,
       borderRadius:5,
       color:COLORS.primary5,
       fontFamily:FONT_FAMILY.regular,
       padding:10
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
   input:{
        backgroundColor:COLORS.primary2,
        flex:1,
        padding:10,
        color:COLORS.primary5,
        borderRadius:4,
        fontFamily:FONT_FAMILY.regular,
        maxHeight:50,
        minHeight:50
        
    }
   
  
}