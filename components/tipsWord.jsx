import { useContext, useState } from "react";
import { Pressable,Image ,StyleSheet, Text, View, Switch } from "react-native";
import { PlayersContext } from "../context/context";



export default function tipsWord(){



const changeText = [{

    text: "Modo de jogo facil - Impostor recebe ajuda",
    icon: require("../assets/images/verificar.png")
},
{
    text: "Modo de jogo dificil - Impostor não recebe ajuda",
    icon: require("../assets/images/cancelar.png")
}]

const {changeSwitch, setChangeSwitch} = useContext(PlayersContext)
const [text, setText] = useState(changeText[0].text)
const [icon, setIcon] = useState(changeText[0].icon)    

function handleChangeSwitch() {
    
    setChangeSwitch(!changeSwitch)
    if(changeSwitch){
        setText(changeText[1].text)
        setIcon(changeText[1].icon)
    }else{
        setText(changeText[0].text)
        setIcon(changeText[0].icon)
    }

}


return(
<View style={style.container}>
    <View><Image style={style.containerImageIdeia} source={require("../assets/images/ideia.png")}/></View>
    <View style={style.containerFlex}>
        <View style={style.containerTextWithImage}>
            <Image style={style.containerImage} source={require("../assets/images/lampada.png")}></Image>
            <Text style={style.textTitle}>Dica para impostor</Text></View>
        <View style={style.containerTextWithImage}>
            <Image style={style.containerImage} source={icon}></Image>
            <Text style={style.defaultText}>{text}</Text></View>
    </View>
    <View> <Switch onValueChange={handleChangeSwitch} value={changeSwitch}/></View>
</View>
)   
;
}


const style = StyleSheet.create({

    container:{
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"row",
        backgroundColor:"#fff",
        width:"90%",
        paddingVertical:15,
        borderRadius: 12,
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,


    },
    containerImage:{
        width:16,
        height:16,
    },
    containerImageIdeia:{
        width:36,
        height:36,
    },
    containerFlex:{
        justifyContent:"center",
        alignItems:"center",        
    },
    containerTextWithImage:{
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"row",
    },
    textTitle:{
        fontSize: 16,
        fontWeight: "bold",
        color: "#1d1c1c",
    },
    defaultText:{
        fontSize: 14,
        color: "#3c3b3b",
        width:"60%",
        textAlign:"center",
    }
})
