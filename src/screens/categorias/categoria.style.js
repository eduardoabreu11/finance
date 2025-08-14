import {COLORS, FONT_SIZE, FONT_FAMILY,} from "../../constants/theme.js";


export const styles = {
   container:{
    flex:1,
    backgroundColor: COLORS.primary1,
    
   },

 Categoria:{
   flexDirection:"row",
   padding:15,
   alignItems:"center",
   borderBottomWidth:1,
   borderBottomColor:COLORS.primary3,
  
 },
 texto:{
  fontSize: FONT_SIZE.md,
  marginLeft:10,
  fontFamily:FONT_FAMILY.regular,
  
    
 },
 containerFooter:{
  
  backgroundColor:COLORS.secondary,
  justifyContent:'space-between',
  padding:15,
  flexDirection: "row",
   alignItems:"center"
  

 },
 txtFooter:{
  color:COLORS.primary1
 }
}


