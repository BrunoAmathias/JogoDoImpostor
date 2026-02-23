import {MaterialIcons}  from "@expo/vector-icons"
import { View, Text } from "react-native";
import { StyleSheet } from "react-native";



export default function GameHeader(){





    return(
        <View style={style.container}>
            <View>
                 <Text style={style.container.icon}>✦</Text>
            
            </View>
            <View style={style.containerTitle}>
                <Text style={style.title}>Jogo do Impostor</Text>
                 <View style={style.containerDiversao}>
                    <Text>🎮</Text>
                    <Text style={style.text}>Diversão Garantida</Text>
                </View>
            </View>
            <View>
                <Text style={style.container.icon}>✦</Text>
            </View>
        </View>
    )


}

const style = StyleSheet.create({

    container:{     
        backgroundColor: "#fff",
        width: "90%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        gap: 15,
        borderRadius:10,
        padding: 10,
        paddingVertical:15,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,

        icon:{
            color:"#CBD5E1",
            fontSize:30
        }
    },
    containerTitle:{
        gap: 10
    },

    containerDiversao:{
        flexDirection: "row",
        alignItems:"center",
        justifyContent: "center",
        gap: 6,
        backgroundColor:"#1f96f2",
        paddingHorizontal: 2,
        paddingVertical: 4,
        borderRadius: 99
    },
    title:{
        fontSize: 24,
        fontWeight: "bold",
        color: "#1E293B",
        fontFamily:"sans-serif"

    },
    text:{
        color:"#FFF",
        fontSize: 13,
        fontWeight:"bold",
        fontFamily:"sans-serif"


    }
})