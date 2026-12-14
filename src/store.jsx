import { createContext, useContext, useState, useCallback } from "react";
import { INITIAL_ITEMS } from "@/data/mock.js";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [recent, setRecent] = useState([]);
  const [pity, setPity] = useState(0);

  const commitPull = useCallback((results) => {
    setRecent((r) => [...results.slice().reverse(), ...r].slice(0, 8));
  }, []);

  const addItem = (item) => setItems((list) => [...list, item]);
  const updateItem = (id, patch) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const removeItem = (id) => setItems((list) => list.filter((i) => i.id !== id));

  const value = { items, recent, pity, setPity, commitPull, addItem, updateItem, removeItem };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export const useGame = () => useContext(GameContext);