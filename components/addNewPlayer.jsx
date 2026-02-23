import {View, Text, Image, TextInput, Pressable} from "react-native";
import { StyleSheet } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';
import { useState, useContext } from "react";
import { PlayersContext } from "../context/context";



export default function AddNewPlayer(){

const [playerName, setPlayerName] = useState("")
const {players, setPlayers, addPlayer, msgValidation, setMsgValidation} = useContext(PlayersContext)




function handleAddPlayer(){
    // lógica para adicionar jogador

    if(playerName.trim() === ""){
        setMsgValidation( a =>  "Nome do participante é obrigatório")
        return
    }if(players.includes(playerName)){
        setMsgValidation(a => "Nome do participante já existe")
        return
    }if(playerName.length <= 2){
        setMsgValidation(a => "Nome do participante deve conter no mínimo 3 caracteres")
        return
    }

    const updatedPlayers = [...players, playerName]
    setPlayers(updatedPlayers)
    setPlayerName("")
    setMsgValidation("")
    console.log(updatedPlayers);
    addPlayer(playerName)
}

    return(
        <View style={style.container}>
            <View style={style.containerTitle}>
                <Image style={style.imageNewPlayer} source={require("../assets/images/icons8-add-user-male-48.png")}></Image>
                <Text style={style.title}>Adicionar participante</Text>
            </View >
                
            <View>
                <View style={style.containerInput}>
            <MaterialIcons name="person-add" size={24} color="#939090" />
                <TextInput 
                style={[style.inputText]} 
                placeholder="Nome do participante"
                value={playerName}
                onChangeText={setPlayerName}></TextInput>
            </View> 
            <View style={style.containerValidation}> 
                <Text style={style.textValidation}> {msgValidation}</Text>
            </View> 

            </View>
            
            <View>
            <Pressable 
            onPress={handleAddPlayer} 
            style={[style.containerButton, playerName === "" && style.buttonDisabled]}
            disabled={playerName === ""}
            >
                <MaterialIcons name="person" size={24} color="#ffffff" />
                <Text  style={style.textButton}>Adicionar Jogador</Text>
            </Pressable>
            </View>
            
            <View></View>   
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingVertical: 10,
        gap: 20,
        width: "90%",
        backgroundColor: "#fff",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    containerTitle:{
        alignSelf: "center",
        alignItems: "center",
        textAlign: "center",
        flexDirection: "row",
        fontSize: 16,
        fontWeight: "bold",
        gap: 10,
    },

    containerInput:{
        borderWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        borderColor: "#939090",
        borderRadius: 4,
        paddingHorizontal: 10,
    },

    containerButton:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent:"center",
        paddingHorizontal: 10,
        gap: 10,
        backgroundColor: "#1f96f2",
        borderRadius: 20,
        width: "100%",
        padding:20,
        gap:20,
    },
    containerValidation:{
    },
    textValidation:{
        fontSize: 14,
        color: "#ff3b3b",
        paddingHorizontal: 5,
    },

    button:{
        fontSize: 14,
        color: "#333333",
        borderRadius: 20,
        width: "100%",
    },
    title:{
        fontSize: 16,
        fontWeight: "bold",
        color: "#1d1c1c",
    },

    imageNewPlayer:{
        width:32,
        height:32,
    },
    inputText:{
        alignItems: "center",
        fontSize:14,
        margin:10,
        padding:8,
        flex: 1,
        placeholderTextColor:"#9E9E9E",
        color: '#333333',
    },
    textButton:{
        fontSize: 14,
        color: "#ffffff",
    },
    buttonDisabled:{
        backgroundColor: "#A9A9A9",
    }

})