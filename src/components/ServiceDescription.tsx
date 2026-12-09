import { Fragment } from 'react';

interface DescriptionBlock {
  kind: 'paragraph' | 'list';
  lines: string[];
}

export function ServiceDescription({ text }: { text: string }) {
  const blocks: DescriptionBlock[] = [];
  for (const line of text.split('\n').filter(Boolean)) {
    if (/^\s*✅/.test(line)) {
      const content = line.replace(/^\s*✅\s*/, '');
      const previous = blocks[blocks.length - 1];
      if (previous?.kind === 'list') previous.lines.push(content);
      else blocks.push({ kind: 'list', lines: [content] });
    } else {
      blocks.push({ kind: 'paragraph', lines: [line] });
    }
  }

  return (
    <div className="reading-copy space-y-5">
      {blocks.map((block, index) => (
        <Fragment key={index}>
          {block.kind === 'list' ? (
            <ul className="program-list" role="list">
              {block.lines.map((line, lineIndex) => (
                <li key={lineIndex}>
                  <i className="pi pi-check" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          ) : <p>{block.lines[0]}</p>}
        </Fragment>
      ))}
    </div>
  );
}
