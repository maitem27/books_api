import http from 'node:http';
import { loadBooks, saveBooks } from './books.js';
import { HttpError, readJson, sendJson} from './http.js';
import { getBook, replaceBook, updateBook, deleteBook, listBooks, createBook } from './books_controller.js';
const port = process.env.PORT ?? 3000;


function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function isValidBook(book){
  return isNonEmptyString(book?.title) && isNonEmptyString(book?.author);
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');

  try {
    if (method === 'GET' && pathname === '/books') {
      req.query = Object.fromEntries(searchParams);
      await listBooks(req, res);
      return;
    }

    if (method === 'POST' && pathname === '/books'){
     await createBook(req, res);
     return;
    }

    const parts = pathname.split('/');
    const isBookPath = parts.length === 3 && parts[1] === 'books';
    const id = Number(parts[2]);

      if (method === 'GET' && isBookPath) {
      req.params = { id: parts[2] };
      await getBook(req, res);
        return;
      }
    if (method === 'PUT' && isBookPath) {
      req.params = { id: parts[2] };
      await replaceBook(req, res);
      return;
    }

    if (method === 'PATCH' && isBookPath) {
      req.params = { id: parts[2] };
      await updateBook(req, res);
        return;
      }

    if(method === 'DELETE' && isBookPath){
      req.params = { id: parts[2] };
      await deleteBook(req, res);
      return;
    }
    sendJson(res, 404, { error: 'Route not found' });
  } catch (err) {
    if (err instanceof HttpError) {
      sendJson(res, err.status, { error: err.message});
      return;
    }
    console.error(err);
    sendJson(res, 500, { error: 'Server error'});
  }
});



server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});