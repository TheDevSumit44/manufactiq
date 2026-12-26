interface RichTextRendererProps {
  content: string;
}

export default function RichTextRenderer({ content }: RichTextRendererProps) {
  // Split content into paragraphs and process each
  const paragraphs = content.split('\n').filter(p => p.trim());

  return (
    <div className="space-y-3">
      {paragraphs.map((paragraph, idx) => {
        // Check if it's a list item
        if (paragraph.trim().match(/^(\d+\.|[-*])\s/)) {
          return (
            <div key={idx} className="ml-4 flex gap-3">
              <span className="font-semibold text-orange-600 flex-shrink-0">
                {paragraph.trim().match(/^(\d+\.|[-*])/)?.[0]}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed">
                {renderInlineFormatting(paragraph.trim().replace(/^(\d+\.|[-*])\s/, ''))}
              </p>
            </div>
          );
        }

        // Check if it's a heading (starts with **)
        if (paragraph.trim().startsWith('**') && paragraph.trim().includes(':**')) {
          const match = paragraph.match(/\*\*(.*?)\*\*:(.*)/);
          if (match) {
            return (
              <div key={idx}>
                <h4 className="font-bold text-gray-900 text-sm mb-2">
                  {match[1]}:
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed ml-2">
                  {renderInlineFormatting(match[2]?.trim())}
                </p>
              </div>
            );
          }
        }

        // Regular paragraph
        return (
          <p key={idx} className="text-sm text-gray-700 leading-relaxed">
            {renderInlineFormatting(paragraph.trim())}
          </p>
        );
      })}
    </div>
  );
}

// Helper function to render inline formatting (bold, italic, etc.)
function renderInlineFormatting(text: string) {
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;

  // Match **bold**, *italic*, and regular text
  const regex = /(\*\*.*?\*\*|\*.*?\*|[^*]+)/g;
  const matches = text.matchAll(regex);

  for (const match of matches) {
    const content = match[0];

    if (content.startsWith('**') && content.endsWith('**')) {
      // Bold text
      parts.push(
        <strong key={`bold-${lastIndex}`} className="font-bold text-gray-900">
          {content.slice(2, -2)}
        </strong>
      );
    } else if (content.startsWith('*') && content.endsWith('*')) {
      // Italic text
      parts.push(
        <em key={`italic-${lastIndex}`} className="italic text-gray-800">
          {content.slice(1, -1)}
        </em>
      );
    } else {
      // Regular text
      parts.push(content);
    }

    lastIndex++;
  }

  return <>{parts}</>;
}
