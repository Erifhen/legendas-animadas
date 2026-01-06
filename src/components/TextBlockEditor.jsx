function TextBlockEditor({ block, updateBlock, deleteBlock }) {
  const handle = (field, value) => {
    updateBlock(block.id, { [field]: value });
  };

  return (
    <div className="bg-gray-800 p-4 rounded shadow-lg flex flex-col gap-4">

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Bloco {block.id}</h3>
        <button
          onClick={() => deleteBlock(block.id)}
          className="text-red-400 hover:text-red-600"
        >
          Excluir
        </button>
      </div>

      <textarea
        value={block.text}
        onChange={e => handle("text", e.target.value)}
        className="w-full h-24 p-2 rounded bg-gray-900 border border-gray-700"
        placeholder="Digite o texto aqui..."
      />

      <div>
        <label className="block text-sm mb-1">Delay entre letras: {block.delay}s</label>
        <input
          type="range"
          min="0.01"
          max="0.5"
          step="0.01"
          value={block.delay}
          onChange={e => handle("delay", parseFloat(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Tamanho da Fonte: {block.fontSize}px</label>
        <input
          type="range"
          min="16"
          max="72"
          step="1"
          value={block.fontSize}
          onChange={e => handle("fontSize", parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Efeito</label>
        <select
          value={block.effect}
          onChange={e => handle("effect", e.target.value)}
          className="bg-gray-900 border border-gray-700 p-2 rounded w-full"
        >
          <option value="blood">Sangue</option>
          <option value="none">Sem efeito</option>
          <option value="water">Água</option>
          <option value="glitch">Glitch</option>
        </select>
      </div>

    </div>
  );
}

export default TextBlockEditor;
