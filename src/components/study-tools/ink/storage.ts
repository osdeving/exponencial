import { decode, encode, type Notebook } from './notebook';

// Rascunhos pequenos continuam no localStorage. Cadernos maiores passam para o IndexedDB
// para não consumir a cota reservada às respostas e ao progresso do curso.
const marker = '{"version":2,"store":"indexedDB"}';
let database: Promise<IDBDatabase> | undefined;
const writes = new Map<string, Promise<void>>();

function openBookStore() {
  if (!database) {
    database = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('exponencial-rascunhos', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('cadernos');
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); database = undefined; };
        resolve(db);
      };
    });
    database.catch(() => { database = undefined; });
  }
  return database;
}

async function record(key: string, value?: string) {
  const db = await openBookStore();
  return new Promise<string>((resolve, reject) => {
    const tx = db.transaction('cadernos', value === undefined ? 'readonly' : 'readwrite');
    const store = tx.objectStore('cadernos');
    const operation = value === undefined ? store.get(key) : store.put(value, key);
    tx.oncomplete = () => resolve(operation.result as string);
    tx.onabort = () => reject(tx.error);
  });
}

export async function loadBook(key: string) {
  // Abrir de novo logo após recolher a ferramenta deve recuperar o último traço.
  if (writes.has(key)) await writes.get(key);
  const raw = localStorage.getItem(key);
  if (raw !== marker) return decode(raw);
  const book = await record(key);
  if (!book) throw new Error('Caderno indisponível');
  return decode(book);
}

export async function saveBook(key: string, book: Notebook) {
  const raw = encode(book);
  const previous = writes.get(key);
  const large = localStorage.getItem(key) === marker;
  if (!large && !previous && raw.length <= 64000) {
    try {
      localStorage.setItem(key, raw);
      return;
    } catch { /* Tenta o IndexedDB se a cota do armazenamento comum acabou. */ }
  }
  const save = async () => {
    await previous?.catch(() => undefined);
    try {
      await record(key, raw);
      if (localStorage.getItem(key) !== marker) localStorage.setItem(key, marker);
    } catch (err) {
      if (localStorage.getItem(key) === marker) throw err;
      localStorage.setItem(key, raw);
    }
  };
  const writing = save();
  writes.set(key, writing);
  try { await writing; }
  finally { if (writes.get(key) === writing) writes.delete(key); }
}
