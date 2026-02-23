import { View, Text, StyleSheet, Animated, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useContext, useRef, useState } from "react";
import { PlayersContext } from "../context/context";



export default function FinishViewCard(){
const router = useRouter();
const { playerAndWord, playerStart, setPlayerStart } = useContext(PlayersContext)

  const colors = [
    "#2196F3", // 1
    "#9C27B0", // 2
    "#4CAF50", // 3
    "#FF9800", // 4
    "#E91E63", // 5
    "#2196F3", // 6
    "#9C27B0", // 7
    "#4CAF50", // 8
    "#FF9800", // 9
    "#E91E63", // 10
    "#2196F3", // 11
    "#9C27B0", // 12
    "#4CAF50", // 13
    "#FF9800", // 14
    "#E91E63", // 15
    "#2196F3", // 16
    "#9C27B0", // 17
    "#4CAF50", // 18
    "#FF9800", // 19
    "#E91E63", // 20
    "#2196F3", // 21
    "#9C27B0", // 22
    "#4CAF50", // 23
    "#FF9800", // 24
    "#E91E63", // 25
    "#2196F3", // 26
    "#9C27B0", // 27
    "#4CAF50", // 28
    "#FF9800", // 29
    "#E91E63", // 30
  ];



  const HandleRestardGame = ()=>{
      router.push("/")  

  }
    return(
        <>
        
        <View style={style.container}>
            <Text style={style.icon}>🕵️</Text>
            <Text style={style.title}>O jogo começa!</Text>
            <Text style={style.text}>Todos já viram suas palavras.</Text>
            <Text style={style.text}><Text style={style.nameText}>{playerStart.jogador}</Text> começa o jogo</Text>
        <View style={style.containerMap}>
            {playerAndWord.map((playerName, index)=>
            <View style={style.containerNomeJogadores}>
            <Text style={[style.playersCount, { backgroundColor: colors[index] }]}>{index + 1}</Text>
            <Text>👤</Text>
            <Text style={style.textNome}>
                {playerName.jogador}
            </Text>
            </View>)}
        </View>
        <View></View>
<Pressable 
      style={style.buttonPlayAgain}
      onPress={HandleRestardGame}
    >
      <Text style={style.TextPlayAgain}>🔄</Text>
      <Text style={style.TextPlayAgain}>
            Jogar Novamente
      </Text>
    </Pressable>        </View>
       
        </>
    )
}

const style = StyleSheet.create({
    container:{
        alignItems:"center",
        width:"90%",
        backgroundColor:"#fff",
        borderRadius:10,
        padding:10,
        paddingBottom:15,
        gap:10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    containerNomeJogadores:{
        flexDirection:"row",
        alignItems:"center",
        gap:10,
        width:"100%",
        backgroundColor:"#fff",
        elevation: 2,
        borderRadius:10,
        shadowColor: "#888888",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        padding:15
    },
    containerMap:{
    width:"100%",
    gap:10
    },

    buttonPlayAgain:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent:"center",
        gap: 10,
        backgroundColor: "#377CF4",
        borderRadius: 10,
        width: "100%",
        padding:20,
        gap:20,
    },
    playersCount: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ffffff",
    borderRadius: 50,
    borderColor: "#1f96f2",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
    title:{
       fontSize: 32,
        fontWeight: "bold",
        color: "#1E293B",
        fontFamily:"sans-serif",
    },
    text:{
    color:  "#64748B",
    fontSize: 14,
    fontWeight: "500",
    
    },
    textNome:{
    color:  "#64748B",
    fontSize: 14,
    fontWeight: "bold",
    },
    icon:{
        fontSize:60
    },
    TextPlayAgain:{
    fontSize: 16,
    fontWeight: "bold",
    fontFamily:"sans-serif",
    color:"#fff"
},
nameText:{
    color: "#3B82F6",
    fontWeight:"700"
}
})