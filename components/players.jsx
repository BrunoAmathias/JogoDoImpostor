import { useState, useContext } from "react";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View, Modal, TextInput } from "react-native";
import { PlayersContext } from "../context/context";
import { MaterialIcons } from "@expo/vector-icons";
import Feather from '@expo/vector-icons/Feather';

export default function Players() {

  const colors = [
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
    "#2196F3","#9C27B0","#4CAF50","#FF9800","#E91E63",
  ];

  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [playerEdit, setPlayerEdit] = useState("");
  const [playerTemp, setPlayerTemp] = useState("");

  // Novos estados para palavra aleatória
  const [usedWordIds, setUsedWordIds] = useState([]);
  const [currentWord, setCurrentWord] = useState(null);

  const { players, setPlayers, msgValidation, setMsgValidation, changeSwitch, setPlayerAndWord } = useContext(PlayersContext);

  // --- Funções de edição/deleção de jogador ---
  function handleOpenModal(playerName) {
    setModalVisible(true);
    setPlayerEdit(playerName);
  }

  function handleEditPlayer() {
    const newName = playerTemp.trim();

    if (!newName) {
      setMsgValidation("Nome do participante é obrigatório");
      return;
    }
    if (newName.length <= 2) {
      setMsgValidation("Nome do participante deve conter no mínimo 3 caracteres");
      return;
    }
    if (players.includes(newName) && newName !== playerEdit) {
      setMsgValidation("Nome do participante já existe");
      return;
    }

    setPlayers(players.map(player => player === playerEdit ? newName : player));
    setModalVisible(false);
    setMsgValidation("");
  }

  function handleDeletePlayer(playerName) {
    setPlayers(players.filter(player => player !== playerName));
  }

  // --- Função para buscar palavra aleatória ---
 async function handleConfigWords() {
  try {
const validIds = usedWordIds.filter(id => id && id.length > 0);
const url = validIds.length > 0 
    ? `${process.env.EXPO_PUBLIC_API_PLAYERS}/palavra/random?exclude=${validIds.join(",")}`
    : `${process.env.EXPO_PUBLIC_API_PLAYERS}/palavra/random`;

const response = await fetch(url);   
if (!response.ok) {
      if (response.status === 404) {
        console.log("Todas as palavras já foram usadas!");
        return;
      }
      throw new Error("Erro ao buscar palavra");
    }

    const palavra = await response.json();
    console.log(palavra);
    
    // Marca palavra como usada
    setUsedWordIds(prev => [...prev, palavra._id]);
    setCurrentWord(palavra);

    // Define impostor e atualiza jogador
    const randomIndexImpostor = Math.floor(Math.random() * players.length);

    const listImpostor = players.map((player, index) => ({
      jogador: player,
      impostor: index === randomIndexImpostor,
      palavra: palavra.nome,
      dica: palavra.descricao,
      DicaHabilitada: changeSwitch,
      id: palavra._id
    }));

    setPlayerAndWord(listImpostor);

    // Navega para a tela do jogo
    router.push("/GameScreen");
  } catch (error) {
    console.error(error.message);
  }
}

  // --- JSX ---
  return (
    <View style={style.container}>
      {/* Modal de edição de jogador */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={style.containerModal}>
          <View style={style.containerEditModal}>
            <View style={style.containerTextAndIconEdit}>
              <MaterialIcons name="edit" size={24} color="#1f96f2" />
              <Text style={style.titleModal}>Editar Jogador</Text>
            </View>
            <View style={style.containerInput}>
              <MaterialIcons name="person-add" size={24} color="#939090" />
              <TextInput
                style={style.inputText}
                onChangeText={setPlayerTemp}
              />
            </View>
            <View style={style.containerValidation}>
              <Text style={style.textValidation}>{msgValidation}</Text>
            </View>
            <View style={style.containerButtonModal}>
              <Pressable style={[style.button.Success, style.button]} onPress={handleEditPlayer}>
                <MaterialIcons name="check" size={24} color="#ffffff" />
                <Text style={style.button.text}>Confirmar</Text>
              </Pressable>
              <Pressable style={[style.button.Cancel, style.button]} onPress={() => setModalVisible(false)}>
                <MaterialIcons name="cancel" size={24} color="#ffffff" />
                <Text style={style.button.text}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Lista de jogadores */}
      {players.length === 0 ? (
        <Text>Nenhum jogador cadastrado</Text>
      ) : (
        <>
          <View style={style.containerTitle}>
            <View style={style.containerTitleText}>
              <MaterialIcons name="person" size={24} color="black" />
              <Text style={style.titleText}>JOGADORES CADASTRADOS</Text>
            </View>
            <View style={style.containerPlayersCount}>
              <Text style={style.playersCount}>{players.length}</Text>
            </View>
          </View>

          <View style={style.containerPlayer}>
            {players.map((player, index) => (
              <View style={style.containerPlayerItemAndIcon} key={index}>
                <View style={style.containerPlayerItem}>
                  <Text style={[style.playersCount, { backgroundColor: colors[index] }]}>{index + 1}</Text>
                  <MaterialIcons name="person" size={24} color={colors[index]} />
                  <Text>{player}</Text>
                </View>

                <View style={style.containerEditAndDeleteIcon}>
                  <MaterialIcons
                    onPress={() => handleOpenModal(player)}
                    name="edit"
                    size={20}
                    color="#eec337"
                  />
                  <MaterialIcons
                    onPress={() => handleDeletePlayer(player)}
                    name="delete"
                    size={20}
                    color="#ec5c43"
                  />
                </View>
              </View>
            ))}
          </View>

          {/* Botão iniciar jogo */}
          <View style={style.containerButtonStart}>
            <Pressable
              onPress={handleConfigWords}
              disabled={players.length <= 2}
              style={[style.buttonStart, players.length <= 2 && style.buttonDisabled]}
            >
              <Feather name="play" size={24} color="#fff" />
              <Text style={style.buttonStart.text}>Iniciar Jogo</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}

const style = StyleSheet.create({

  container: {
    width: "90%",
    gap: 15,
  },
  containerTitle: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 5,
  },
  containerTitleText: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,

  },
  containerPlayersCount: {
    paddingHorizontal: 10,

  },
  containerPlayerItemAndIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  containerPlayer: {
    gap: 10,
    paddingVertical: 5,
  },
  containerPlayerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  containerEditAndDeleteIcon: {
    flexDirection: "row",
    gap: 15,
    alignItems: "center",

  },
  containerStartGame: {
    backgroundColor: "#ffffff",
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },
  ContainerPressableStartGame: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "#1f96f2",
    width: "100%",
    borderRadius: 20,
    padding: 20,
    gap: 20,
  },

  containerInput: {
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    borderColor: "#939090",
    borderRadius: 4,
    paddingHorizontal: 10,
  },

  containerModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  containerEditModal: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    gap: 12
  },
  containerButtonModal: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    gap: 15
  },
  containerTextAndIconEdit: {
    flexDirection: "row",
    gap: 15
  },
  containerValidation:{
    paddingHorizontal: 5,

  },
  containerButtonStart:{
    padding:20,
    backgroundColor:"#fff",
    borderRadius:10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
   buttonDisabled:{
        backgroundColor: "#A9A9A9",
    },

  buttonStart:{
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
    text:{
    fontSize: 18,
    fontWeight: "bold",
    color:"#fff"
    }

    
  },
  textValidation:{
      fontSize: 14,
      color: "#ff3b3b",
      },
  button: {
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 24,
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    text: {
      color: "#fff"
    },
    Cancel: {
      backgroundColor: "#F44336",

    },
    Success: {
      backgroundColor: "#4CAF50",
    }


  },
  titleModal: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1d1c1c",


  },
  textStartGame: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",

  },
  titleText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1d1c1c",
  },
  playersCount: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ffffff",
    borderRadius: 50,
    backgroundColor: "#1f96f2",
    borderColor: "#1f96f2",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  buttonDisabled: {
    backgroundColor: "#A9A9A9",
  },
  inputText: {
    alignItems: "center",
    fontSize: 14,
    margin: 10,
    padding: 8,
    flex: 1,
    placeholderTextColor: "#9E9E9E",
    color: '#333333',
  },


})