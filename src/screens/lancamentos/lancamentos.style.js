import {COLORS, FONT_SIZE, FONT_FAMILY,} from "../../constants/theme.js";


export const styles = {
   container:{
    flex:1,
    backgroundColor: COLORS.primary1,
    
   },

   containerNavigation:{
      flexDirection: "row",
      justifyContent:"space-between",
      marginLeft:10,
      marginRight:10,
      alignItems:"center",
      borderBottomWidth:1,
      borderBottomColor: COLORS.primary2,
      paddingBottom:20
      
      
     
   },
   btnNavigation:{
      height:40,
      width:40
     
   },
   textNavigation:{
      fontSize: FONT_SIZE.md,
      color:COLORS.primary1,
      backgroundColor:COLORS.secondary,
      padding:7,
      borderRadius:20,
      width:140,
      textAlign:"center"
   },
   List:{
    
    backgroundColor:COLORS.primary1,
      
   },
   footer:{
   backgroundColor:COLORS.secondary,
   flexDirection:"row",
   justifyContent: "space-between",
   padding:10,
   paddingRight:20,
  
   alignItems:"center"
   },
   add:{
      width:55,
      height:55
   },
   titleFooter:{
      color:COLORS.primary1,
      fontSize:FONT_SIZE.sm,
   
   },
   valueFooter:{
      color:COLORS.primary1,
      fontSize:FONT_SIZE.sm,
      fontFamily: FONT_FAMILY.bold
   }
}


