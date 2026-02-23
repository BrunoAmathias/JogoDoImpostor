import { useState } from "react";
import {ScrollView, StyleSheet, Text, View } from "react-native";
import  TipsWord  from "../components/tipsWord";
import AddNewPlayer from "../components/addNewPlayer";
import { PlayersProvider } from "../context/context";
import GameHeader from "../components/gameHeader";
import Players from "../components/players";  

export default function Index({}) {





  return (
      <ScrollView>
      <View style={style.container}>
        <GameHeader/>
        <TipsWord />
        <AddNewPlayer />
        <Players/>
      </View>
      </ScrollView>
  );
}

const style = StyleSheet.create({

  container:{
        backgroundColor:"#F1F5F9",
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        gap: 20,
        paddingTop: 20,
  }

})