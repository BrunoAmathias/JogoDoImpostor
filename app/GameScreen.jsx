import { PlayersProvider } from "../context/context";
import {View, Text, StyleSheet, ScrollView} from "react-native"
import LengthGame from "../components/lengthGame"
import CardPlayer from "../components/CardPlayer"
import GameHeader from "../components/gameHeader";

export default function gamescreen(){
    return(
       <>
        <View style={style.container}>
            <GameHeader/>
            <CardPlayer/>
        </View>
    </>
    )
}

const style = StyleSheet.create({

    container:{
        backgroundColor:"#F1F5F9",
        height:"100%",
        alignItems: "center",
        paddingVertical: 10,
        gap: 20
    }
})