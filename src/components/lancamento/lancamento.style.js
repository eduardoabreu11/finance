import {COLORS, FONT_SIZE, FONT_FAMILY} from "../../constants/theme.js";


export const styles = {
    lancamento:{
        width: "100%",
       
        flexDirection:"row",
        borderBottomWidth:1,
        borderBottomColor:COLORS.primary3,
        padding:8
        
        
        
    },
    icone:{
        width:50,
        height:50,
        marginLeft:5
        

    },
    descricao:{
        color:COLORS.primary4,
        fontSize:FONT_SIZE.md
    },
    categoria:{
        color:COLORS.primary3,
        fontSize:FONT_SIZE.sm,
        marginLeft:5
        
    },
    valor:{
        color:COLORS.primary4,
        fontSize:FONT_SIZE.md,
        textAlign:"center",
        
    },
    containerValor:{
        marginRight:5
    },
    data:{
        color:COLORS.primary3,
        fontSize:FONT_SIZE.sm,
        textAlign:"right"
    },
    descricao:{
        color:COLORS.primary4,
        fontSize:FONT_SIZE.md,
        marginLeft:5
    },
    containerTexto:{
       flex:1,
       marginLeft:8,
       marginRight:8,
        
    }

}


