import { View, Text, StyleSheet, Animated, Pressable } from "react-native";
import { useContext, useRef, useState } from "react";
import { PlayersContext } from "../context/context";
import FinishViewCard from "../components/FinishViewCard";


export default function CardPlayer(){

const [isFlipped, setIsFlipped] = useState(false)
const [indexPlayer, setIndexPlayer] = useState(0)
const [playerSeeWord, setPlayerSeeWord] = useState(false)
const [showFinish, setShowFinish] = useState(false)
const flipAnimation = useRef(new Animated.Value(0)).current
const { playerAndWord, playerStart, setPlayerStart } = useContext(PlayersContext)
const isLastPlayer = indexPlayer === playerAndWord.length - 1


// Frente
const frontInterpolate = flipAnimation.interpolate({
    inputRange:[0, 180],
    outputRange:["0deg", "180deg"]
});

// Verso
const backInterpolate = flipAnimation.interpolate({
    inputRange:[0, 180],
    outputRange:["180deg", "360deg"]
});

const flipCard = () =>{
    Animated.spring(flipAnimation,{
        toValue: 180,
        friction:8,
        tension:10,
        useNativeDriver:true,
    }).start()

    setIsFlipped(!isFlipped)
    setPlayerSeeWord(true)
}

const handleNextPlayer = ()=>{
 if (indexPlayer < playerAndWord.length - 1) {
    setIndexPlayer((prev) => prev + 1)
  }
setIsFlipped(false);
flipAnimation.setValue(0);
setPlayerSeeWord(false)
}

const handleFinishGame = ()=>{
  setShowFinish(true)
const randomIndex = Math.floor(Math.random() * playerAndWord.length)
const startplayer = playerAndWord[randomIndex]
console.log(startplayer);

setPlayerStart(startplayer)
}

return(
    <>
    {!showFinish? (<View style={style.containerToSpend}>
        <Text style={style.icon}>👋</Text>
        <Text style={style.spendText}>Passe para <Text style={style.nameText}>{playerAndWord[indexPlayer].jogador}</Text> e toque no card</Text>
    </View>):(<></>)}
    
    {showFinish ? (
  <FinishViewCard />
) :(
    <Pressable onPress={flipCard} style={{width:"100%", alignItems:"center"}}>
        <View style={style.wrapper}>

            {/* =================== FRENTE =================== */}
            <Animated.View style={[
                style.container,
                { transform:[{rotateY:frontInterpolate}] }
            ]}>

                <View style={style.ContainerName}>
                    <View style={style.ContainerLetra}>            
                        <Text style={style.LetraText}>
                            {playerAndWord[indexPlayer]?.jogador?.[0]}
                        </Text>
                    </View>

                    <Text style={style.title}>
                        {playerAndWord[indexPlayer]?.jogador}
                    </Text>
                </View>

                <View style={style.ContainerHoldCard}>
                    <Text style={style.icon}>👆</Text>
                    <Text style={[style.text, style.textBold]}>
                        Toque para revelar
                    </Text>
                </View>

            </Animated.View>

            {/* =================== VERSO =================== */}

           {playerAndWord[indexPlayer]?.impostor ?(

            // =================== Card Impostor ===================

            <Animated.View style={[
                style.container,
                style.backCard,
                { transform:[{rotateY:backInterpolate}] }
            ]}>

                <View style={style.ContainerName}>
                    <View style={style.ContainerWordIs}>            
                        <Text style={style.WordIS}>
                            SUA PALAVRA É
                        </Text>
                    </View>

                    <Text style={style.impostorWord}>
                        ???
                    </Text>
                {playerAndWord[indexPlayer]?.DicaHabilitada ?(
                    <View style={style.containerTips}>
                        <View><Text>💡</Text></View>
                        <View style={style.containerTipsWord}>
                            <Text style={style.textTips}>
                            Sua dica secreta
                            </Text>
                            <Text>
                            A palavra dos outros é relacionada a: <Text style={style.textTips}>{playerAndWord[indexPlayer].dica}</Text>
                            </Text>
                        </View>
                    </View>
                ):(<></>)}

                </View>

                <View style={style.ContainerImpostor}>
                    <Text style={style.iconAttention}>⚠</Text>
                    <Text style={style.textImpostor}>
                        Você é o IMPOSTOR
                    </Text>
                </View>

            </Animated.View>
           ): 
         

           (
                // =================== Card Membro ===================

            <Animated.View style={[
                style.container,
                style.backCard,
                { transform:[{rotateY:backInterpolate}] }
            ]}>

                <View style={style.ContainerName}>
                    <View style={style.ContainerWordIs}>            
                        <Text style={style.WordIS}>
                            SUA PALAVRA É 
                        </Text>
                    </View>

                    <Text style={style.title}>
                        {playerAndWord[indexPlayer]?.palavra}
                    </Text>
                </View>

                <View style={style.ContainerGroupMember}>
                    <Text style={style.iconCheck}>✓</Text>
                    <Text style={style.textGroupMember}>
                        Membro do grupo
                    </Text>
                </View>

            </Animated.View>
           )}
            

        </View>
    </Pressable>
    )}
{playerSeeWord && !showFinish && (
  isLastPlayer ? (
    // 🔥 Último jogador
    
    <Pressable 
      style={style.buttonNextPlayer}
      onPress={handleFinishGame}
    >
      <Text style={style.TextNextPlayer}>🎮</Text>
      <Text style={style.TextNextPlayer}>
        Ir para votação
      </Text>
    </Pressable>
  ) : (
    // 👉 Jogadores intermediários
    <Pressable 
      style={style.buttonNextPlayer}
      onPress={handleNextPlayer}
    >
      <Text style={style.TextNextPlayer}>▶</Text>
      <Text style={style.TextNextPlayer}>
        Próximo Jogador
      </Text>
    </Pressable>
  )
)}

</>
)
}



const style = StyleSheet.create({

container:{
    alignItems: "center",
    justifyContent:"center",
    width:"100%",
    height:"100%",
    backgroundColor:"#fff",
    padding:10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    gap:40,
    position:"absolute",
    alignItems:"center",
    justifyContent:"center",
    backgroundColor:"#fff",
    borderRadius:10,
    backfaceVisibility:"hidden",

},
ContainerLetra:{
  justifyContent:"center",
  alignItems:"center",
  borderRadius:40,
  backgroundColor:"#3B82F6",
  width:80,
  height:80,



},
ContainerHoldCard:{
        backgroundColor:"#EFF6FF",
        flexDirection: "row",
        justifyContent:"center",
        alignItems: "center",
        gap:10,
        padding:10,
        borderRadius:99,
        borderWidth:1,
        borderColor:"#377cf459",
      
},

ContainerGroupMember:{
    flexDirection: "row",
    justifyContent:"center",
    alignItems: "center",
    backgroundColor:"#DCFCE7",
    padding:10,
    borderRadius:99,
    borderWidth: 1,          
    borderColor:"#16a34a59",
    gap:5

},
 ContainerName:{
        justifyContent:"center",
        alignItems: "center",
        gap:30,
    },
ContainerImpostor:{
    flexDirection: "row",
    justifyContent:"center",
    alignItems: "center",
    backgroundColor:"#FEE2E2",
    padding:10,
    borderRadius:99,
    borderWidth: 1,          
    borderColor:"#ef44446e",
    gap:5
},
containerTips:{
    flex:1,
    width:"100%",
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    gap:10,
    padding:10,
    backgroundColor:"#FFFBEB",
    borderWidth: 1,          
    borderColor:"#FDE68A",
    borderRadius:10


},
containerTipsWord:{
flex:1,
gap:5,
},
buttonNextPlayer:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent:"center",
        paddingHorizontal: 10,
        gap: 10,
        backgroundColor: "#377CF4",
        borderRadius: 10,
        width: "90%",
        padding:20,
        gap:20,
    },
containerToSpend:{
    width:"90%",
    flexDirection:"row",
    gap:10,
    backgroundColor:"#fff",
    padding:15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,

},


ContainerWordIs:{
},
WordIS:{
    color:"#94A3B8",
    fontFamily:"sans-serif",
    fontWeight:"bold",
    letterSpacing:2
},
title:{
    fontSize: 32,
    fontWeight: "bold",
    color: "#1E293B",
    fontFamily:"sans-serif",
    lineHeight: 1.5

    },

text:{
    fontSize: 15,
    color: "#1E293B",
    fontFamily:"sans-serif",
    color: "#3B82F6",
    fontWeight: "bold",


    textBold:{
        fontSize: 14,
        fontFamily:"sans-serif",

        
    }
    },
LetraText:{
    fontSize:48,
    fontFamily:"sans-serif",
    color:"#fff",
    textAlign: "center",
    lineHeight: 48,
    margin:0,
    padding:0
},
textGroupMember:{
    color:"#16A34A",
    fontFamily:"sans-serif",
    fontWeight: "bold",

},
icon:{
    fontSize: 16
},
iconCheck:{
    fontSize: 16,
    color:"#16A34A",

},
wrapper:{
    width:"90%",
    height:350,
    perspective:1000,
},
impostorWord:{
    fontFamily:"Arial Black",
    fontWeight: "bold",
    fontSize: 40,
    color: "#EF4444"

},
iconAttention:{
    color: "#EF4444"
},
textImpostor:{
    color: "#EF4444",
    fontFamily:"sans-serif",
    fontWeight: "bold",
},
textTips:{
    color: "#92400E",
    fontFamily:"sans-serif",
    fontWeight: "bold",
    flexWrap:"wrap"
},
TextNextPlayer:{
    fontSize: 16,
    fontWeight: "bold",
    fontFamily:"sans-serif",
    color:"#fff"
},
spendText:{
    fontSize: 15,
    fontWeight: "bold",
    fontFamily:"sans-serif",
    color:"#475569",
},
nameText:{
    color: "#3B82F6",
}




})