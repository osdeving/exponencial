import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { cn } from '../lib/utils';

function diagram(src:string){
  if(!src?.startsWith('/content-assets/'))return src;
  return (import.meta as ImportMeta & {env:{BASE_URL:string}}).env.BASE_URL+src.slice(1);
}
interface MarkdownContentProps {
  content: string;
  className?: string;
}

// Renderer unico de Markdown usado por teoria, tutor e solucoes.
export const MarkdownContent: React.FC<MarkdownContentProps> = ({ content, className }) => {
  return (
    <div
      className={cn(
        'prose prose-lg max-w-none prose-headings:font-display prose-headings:uppercase prose-strong:text-brand-dark',
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          // Links de conteudo abrem fora do app para nao perder o estado local da sessao.
          a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
          img: ({ node: _node, alt, src }) => (
            <img alt={alt ?? ''} src={diagram(src)} loading="lazy" decoding="async" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
