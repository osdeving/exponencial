// A geração do índice e os links diretos na leitura usam as mesmas seções.
export function articleBody(content, title = '') {
  return content.replace(/\r/g, '').trim().replace(/^(#{1,2}) ([^\n]*)\n+/, (match, level, first) =>
    level === '#' || first.trim().localeCompare(title, 'pt-BR', {sensitivity:'accent'}) === 0 ? '' : match
  ).trim();
}

export function searchText(value) {
  return value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ε|ϵ/g, ' epsilon ').replace(/δ/g, ' delta ').replace(/π/g, ' pi ')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
}

export function readingOutline(content, title = '') {
  const body = articleBody(content, title)
    .replace(/^:::tente[ \t]*\n[\s\S]*?^:::[ \t]*$/gm,'')
    .replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm,'');
  const sections = [];
  const seen = new Set();
  let terms = [];
  for (const line of body.split('\n')) {
    const heading = line.match(/^#{2,3} (.+)/);
    if (heading) {
      const name = heading[1].trim();
      const slug = searchText(name).replaceAll(' ', '-') || 'secao';
      let id = slug, i = 2;
      while (seen.has(id)) id = slug + '-' + i++;
      seen.add(id);
      sections.push({id, name, terms:[]});
    }
    for (const term of line.matchAll(/\*\*([^*\n]{2,65})\*\*/g)) {
      const dest = sections.at(-1)?.terms ?? terms;
      const token = searchText(term[1]);
      if (token && !dest.includes(token)) dest.push(token);
    }
  }
  return {terms, sections};
}
