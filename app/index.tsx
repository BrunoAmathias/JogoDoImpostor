import { useState } from "react";
import {StyleSheet, Text, View } from "react-native";
import  TipsWord  from "../components/tipsWord";
import AddNewPlayer from "../components/addNewPlayer";
import { PlayersProvider } from "../app-example/context/context";
import Players from "../components/players";  

export default function Index() {

const word =[{
  word : "clique aqui"
},{
    word : "Nao clique"
}]

const [state, setState] =  useState(word[0])

  function pressableButton(){

    if(state === word[0]){
setState(A =>  A = word[1])
    }else{
      setState(A =>  A = word[0])

    }


  }


  return (
    <PlayersProvider>
    <View style={style.container}>
<TipsWord/>
<AddNewPlayer/>
<Players/>
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
    </PlayersProvider>
  );
}

const style = StyleSheet.create({

  container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
  }

})