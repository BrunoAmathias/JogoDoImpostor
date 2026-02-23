import {View, Text, StyleSheet} from "react-native"
import { PlayersContext, PlayersProvider } from "../context/context";
import { useContext } from "react";



export default function LengthGame(){


const {players, setPlayers} = useContext(PlayersContext)


return(
    <View style={style.container}>
        <Text style={style.container.title}>Descubra o Impostor!</Text>
        <Text>{players.length} Jogadores</Text>
    </View>
)

}


const style = StyleSheet.create({
container:{
    
    width: "90%",
    paddingVertical: 10,
    backgroundColor: "#fff",
    alignItems:"center",
    borderRadius:10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    gap:10,
    title:{
    fontSize: 18,
    fontWeight: "bold",
    color:"#1d1c1c"
    }
}

})