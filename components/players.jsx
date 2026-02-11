import {useState, useContext} from "react";
import { StyleSheet, Text, View } from "react-native";
import { PlayersContext, PlayersProvider } from "../app-example/context/context";

export default function Players(){

const {players, setPlayers} = useContext(PlayersContext)

return(
    <View style={style.container}>
        <Text>Jogadores: {players.length}</Text>
    </View>
)
}

const style = StyleSheet.create({

    container:{
        
    }
})