// Renders the owner-supplied listing description. Blank lines separate
// paragraphs; lines that start with "- " become a list. The text itself is
// shown verbatim.
export default function InventoryDescription({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\n+/);

  return (
    <div>
      {blocks.map((block) => {
        const lines = block.split("\n");
        const isList = lines.length > 0 && lines.every((line) => line.startsWith("- "));
        if (isList) {
          return (
            <ul key={block} style={{ lineHeight: 1.75, paddingLeft: 22, margin: "0 0 16px" }}>
              {lines.map((line) => (
                <li key={line} style={{ marginBottom: 8 }}>
                  {line.slice(2)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={block} style={{ lineHeight: 1.8, margin: "0 0 16px" }}>
            {block}
          </p>
        );
      })}
    </div>
  );
}
