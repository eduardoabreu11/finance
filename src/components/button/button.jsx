import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "./button.style.js";



function Button(props){
        return <TouchableOpacity onPress={props.onPress}
                                     style={[styles.btn, 
                                      props.color == "primary" ? styles.btnPrimary : styles.btnSecondary  ]}>

                <Text style={props.color =="primary" ? styles.textPrimary : styles.textSecondary}>{props.text}</Text>
                               
                    
        </TouchableOpacity>
}


export default Button