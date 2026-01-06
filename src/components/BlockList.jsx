import TextBlockEditor from "./TextBlockEditor";

function BlockList({ blocks, updateBlock, deleteBlock }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map(block => (
        <TextBlockEditor
          key={block.id}
          block={block}
          updateBlock={updateBlock}
          deleteBlock={deleteBlock}
        />
      ))}
    </div>
  );
}

export default BlockList;
