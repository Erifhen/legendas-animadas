import { useState } from "react";
import DisplayScreen from "./components/PlayerScreen";
import BlockList from "./components/BlockList";
import SvgFilters from "./components/SvgFilters";

function App() {
  const [blocks, setBlocks] = useState([
    {
      id: 1,
      text: "",
      delay: 0.21,
      fontSize: 42,
      fontFamily: "Blood Script, serif",
      effect: "blood",
    }
  ]);

  // Função para gerar próximo ID sequencial
  const getNextId = () => {
    if (blocks.length === 0) return 1;
    return Math.max(...blocks.map(b => b.id)) + 1;
  };

  const addBlock = () => {
    const id = getNextId();
    setBlocks(prev => [
      ...prev,
      {
        id,
        text: "", // começa vazio
        delay: 0.21,
        fontSize: 42,
       fontFamily: "Blood Script, cursive",
        effect: "blood",
      }
    ]);
  };

  const updateBlock = (id, newData) => {
    setBlocks(prev =>
      prev.map(block =>
        block.id === id ? { ...block, ...newData } : block
      )
    );
  };

  const deleteBlock = id => {
    setBlocks(prev => prev.filter(block => block.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col gap-6">

      <SvgFilters />

      <h1
        className="text-4xl font-bold text-center tracking-wide"
        style={{ fontFamily: "'Bebas Neue', system-ui, sans-serif" }}
      >
        Tela com texto dahora se pah
      </h1>

      <DisplayScreen blocks={blocks} />

      <BlockList
        blocks={blocks}
        updateBlock={updateBlock}
        deleteBlock={deleteBlock}
      />

      <button
        onClick={addBlock}
        className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded mt-4"
        style={{ fontFamily: "'Oswald', system-ui, sans-serif" }}
      >
        + Adicionar bloco
      </button>

    </div>
  );
}

export default App;
