import path from 'node:path';
import { readFile, writeFile } from 'node:fs/promises';

const file = path.join(import.meta.dirname, 'books.json');

export async function loadBooks(){
    const content = await readFile(file, 'utf8');
    return JSON.parse(content);
}

export async function saveBooks(books) {
    await writeFile(file, JSON.stringify(books, null, 2) + '\n');
}