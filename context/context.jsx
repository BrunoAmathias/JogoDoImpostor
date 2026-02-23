import React, { createContext, useState } from "react";

export const PlayersContext = createContext();


export const PlayersProvider = ({ children }) => {

const [players, setPlayers] = useState([]);
const [changeSwitch, setChangeSwitch] = useState(true)
const [msgValidation, setMsgValidation] = useState("")
const [word, setWord] = useState()
const [playerStart, setPlayerStart] = useState([])
const [playerAndWord, setPlayerAndWord] = useState([])



 const addPlayer = (name) => {
    //setPlayers((prev) => [...prev, name]);
    console.log("Player added no context:", name);
    
    
  };

return (
    <PlayersContext.Provider value={{ players, setPlayers, addPlayer, changeSwitch, setChangeSwitch, msgValidation, setMsgValidation, word, setWord, playerAndWord, setPlayerAndWord, playerStart, setPlayerStart}}>
        {children}
    </PlayersContext.Provider>
);

}