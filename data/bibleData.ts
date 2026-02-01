export type BibleCategory =
  | 'Pentateuco'
  | 'Históricos'
  | 'Poéticos'
  | 'Profetas Maiores'
  | 'Profetas Menores'
  | 'Evangelhos'
  | 'Atos'
  | 'Cartas Paulinas'
  | 'Cartas Gerais'
  | 'Apocalipse';

export interface BibleBook {
  id: string;
  name: string;
  chapters: number;
  category: BibleCategory;
  testament: 'old' | 'new';
}

export const bibleData: BibleBook[] = [
  // Pentateuco (5 livros)
  { id: 'genesis', name: 'Gênesis', chapters: 50, category: 'Pentateuco', testament: 'old' },
  { id: 'exodus', name: 'Êxodo', chapters: 40, category: 'Pentateuco', testament: 'old' },
  { id: 'leviticus', name: 'Levítico', chapters: 27, category: 'Pentateuco', testament: 'old' },
  { id: 'numbers', name: 'Números', chapters: 36, category: 'Pentateuco', testament: 'old' },
  { id: 'deuteronomy', name: 'Deuteronômio', chapters: 34, category: 'Pentateuco', testament: 'old' },

  // Históricos (12 livros)
  { id: 'joshua', name: 'Josué', chapters: 24, category: 'Históricos', testament: 'old' },
  { id: 'judges', name: 'Juízes', chapters: 21, category: 'Históricos', testament: 'old' },
  { id: 'ruth', name: 'Rute', chapters: 4, category: 'Históricos', testament: 'old' },
  { id: '1samuel', name: '1 Samuel', chapters: 31, category: 'Históricos', testament: 'old' },
  { id: '2samuel', name: '2 Samuel', chapters: 24, category: 'Históricos', testament: 'old' },
  { id: '1kings', name: '1 Reis', chapters: 22, category: 'Históricos', testament: 'old' },
  { id: '2kings', name: '2 Reis', chapters: 25, category: 'Históricos', testament: 'old' },
  { id: '1chronicles', name: '1 Crônicas', chapters: 29, category: 'Históricos', testament: 'old' },
  { id: '2chronicles', name: '2 Crônicas', chapters: 36, category: 'Históricos', testament: 'old' },
  { id: 'ezra', name: 'Esdras', chapters: 10, category: 'Históricos', testament: 'old' },
  { id: 'nehemiah', name: 'Neemias', chapters: 13, category: 'Históricos', testament: 'old' },
  { id: 'esther', name: 'Ester', chapters: 10, category: 'Históricos', testament: 'old' },

  // Poéticos (5 livros)
  { id: 'job', name: 'Jó', chapters: 42, category: 'Poéticos', testament: 'old' },
  { id: 'psalms', name: 'Salmos', chapters: 150, category: 'Poéticos', testament: 'old' },
  { id: 'proverbs', name: 'Provérbios', chapters: 31, category: 'Poéticos', testament: 'old' },
  { id: 'ecclesiastes', name: 'Eclesiastes', chapters: 12, category: 'Poéticos', testament: 'old' },
  { id: 'songofsolomon', name: 'Cânticos', chapters: 8, category: 'Poéticos', testament: 'old' },

  // Profetas Maiores (5 livros)
  { id: 'isaiah', name: 'Isaías', chapters: 66, category: 'Profetas Maiores', testament: 'old' },
  { id: 'jeremiah', name: 'Jeremias', chapters: 52, category: 'Profetas Maiores', testament: 'old' },
  { id: 'lamentations', name: 'Lamentações', chapters: 5, category: 'Profetas Maiores', testament: 'old' },
  { id: 'ezekiel', name: 'Ezequiel', chapters: 48, category: 'Profetas Maiores', testament: 'old' },
  { id: 'daniel', name: 'Daniel', chapters: 12, category: 'Profetas Maiores', testament: 'old' },

  // Profetas Menores (12 livros)
  { id: 'hosea', name: 'Oséias', chapters: 14, category: 'Profetas Menores', testament: 'old' },
  { id: 'joel', name: 'Joel', chapters: 3, category: 'Profetas Menores', testament: 'old' },
  { id: 'amos', name: 'Amós', chapters: 9, category: 'Profetas Menores', testament: 'old' },
  { id: 'obadiah', name: 'Obadias', chapters: 1, category: 'Profetas Menores', testament: 'old' },
  { id: 'jonah', name: 'Jonas', chapters: 4, category: 'Profetas Menores', testament: 'old' },
  { id: 'micah', name: 'Miquéias', chapters: 7, category: 'Profetas Menores', testament: 'old' },
  { id: 'nahum', name: 'Naum', chapters: 3, category: 'Profetas Menores', testament: 'old' },
  { id: 'habakkuk', name: 'Habacuque', chapters: 3, category: 'Profetas Menores', testament: 'old' },
  { id: 'zephaniah', name: 'Sofonias', chapters: 3, category: 'Profetas Menores', testament: 'old' },
  { id: 'haggai', name: 'Ageu', chapters: 2, category: 'Profetas Menores', testament: 'old' },
  { id: 'zechariah', name: 'Zacarias', chapters: 14, category: 'Profetas Menores', testament: 'old' },
  { id: 'malachi', name: 'Malaquias', chapters: 4, category: 'Profetas Menores', testament: 'old' },

  // Evangelhos (4 livros)
  { id: 'matthew', name: 'Mateus', chapters: 28, category: 'Evangelhos', testament: 'new' },
  { id: 'mark', name: 'Marcos', chapters: 16, category: 'Evangelhos', testament: 'new' },
  { id: 'luke', name: 'Lucas', chapters: 24, category: 'Evangelhos', testament: 'new' },
  { id: 'john', name: 'João', chapters: 21, category: 'Evangelhos', testament: 'new' },

  // Atos (1 livro)
  { id: 'acts', name: 'Atos', chapters: 28, category: 'Atos', testament: 'new' },

  // Cartas Paulinas (13 livros)
  { id: 'romans', name: 'Romanos', chapters: 16, category: 'Cartas Paulinas', testament: 'new' },
  { id: '1corinthians', name: '1 Coríntios', chapters: 16, category: 'Cartas Paulinas', testament: 'new' },
  { id: '2corinthians', name: '2 Coríntios', chapters: 13, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'galatians', name: 'Gálatas', chapters: 6, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'ephesians', name: 'Efésios', chapters: 6, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'philippians', name: 'Filipenses', chapters: 4, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'colossians', name: 'Colossenses', chapters: 4, category: 'Cartas Paulinas', testament: 'new' },
  { id: '1thessalonians', name: '1 Tessalonicenses', chapters: 5, category: 'Cartas Paulinas', testament: 'new' },
  { id: '2thessalonians', name: '2 Tessalonicenses', chapters: 3, category: 'Cartas Paulinas', testament: 'new' },
  { id: '1timothy', name: '1 Timóteo', chapters: 6, category: 'Cartas Paulinas', testament: 'new' },
  { id: '2timothy', name: '2 Timóteo', chapters: 4, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'titus', name: 'Tito', chapters: 3, category: 'Cartas Paulinas', testament: 'new' },
  { id: 'philemon', name: 'Filemom', chapters: 1, category: 'Cartas Paulinas', testament: 'new' },

  // Cartas Gerais (8 livros)
  { id: 'hebrews', name: 'Hebreus', chapters: 13, category: 'Cartas Gerais', testament: 'new' },
  { id: 'james', name: 'Tiago', chapters: 5, category: 'Cartas Gerais', testament: 'new' },
  { id: '1peter', name: '1 Pedro', chapters: 5, category: 'Cartas Gerais', testament: 'new' },
  { id: '2peter', name: '2 Pedro', chapters: 3, category: 'Cartas Gerais', testament: 'new' },
  { id: '1john', name: '1 João', chapters: 5, category: 'Cartas Gerais', testament: 'new' },
  { id: '2john', name: '2 João', chapters: 1, category: 'Cartas Gerais', testament: 'new' },
  { id: '3john', name: '3 João', chapters: 1, category: 'Cartas Gerais', testament: 'new' },
  { id: 'jude', name: 'Judas', chapters: 1, category: 'Cartas Gerais', testament: 'new' },

  // Apocalipse (1 livro)
  { id: 'revelation', name: 'Apocalipse', chapters: 22, category: 'Apocalipse', testament: 'new' },
];

// Total: 1,189 chapters
export const TOTAL_CHAPTERS = bibleData.reduce((sum, book) => sum + book.chapters, 0);

// Categories with their display info
export const categories: { name: BibleCategory; color: string }[] = [
  { name: 'Pentateuco', color: '#ef4444' },
  { name: 'Históricos', color: '#f97316' },
  { name: 'Poéticos', color: '#eab308' },
  { name: 'Profetas Maiores', color: '#22c55e' },
  { name: 'Profetas Menores', color: '#14b8a6' },
  { name: 'Evangelhos', color: '#3b82f6' },
  { name: 'Atos', color: '#8b5cf6' },
  { name: 'Cartas Paulinas', color: '#ec4899' },
  { name: 'Cartas Gerais', color: '#f43f5e' },
  { name: 'Apocalipse', color: '#6366f1' },
];

// Helper to get category color
export const getCategoryColor = (category: BibleCategory): string => {
  return categories.find((c) => c.name === category)?.color || '#6b7280';
};

// Helper to get books by category
export const getBooksByCategory = (category: BibleCategory): BibleBook[] => {
  return bibleData.filter((book) => book.category === category);
};

// Helper to get total chapters in a category
export const getCategoryTotalChapters = (category: BibleCategory): number => {
  return getBooksByCategory(category).reduce((sum, book) => sum + book.chapters, 0);
};
