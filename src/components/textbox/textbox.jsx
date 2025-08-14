import {styles} from "./textbox.style.js";
import { TextInput } from "react-native";


function Textbox(props){
    return <TextInput style={styles.input} 
                      placeholder={props.placeholder}
                      //value={props.value}
                      onChangeText ={(text) => props.onChangeText(text)}
                      secureTextEntry={props.isPassword}/>
}


export default Textbox