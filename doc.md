http.js
class HttpError extends Error (error est natif )
ce travail construit un serveur http,
export pour pouvoir importer dans d'autres fichiers
req = request
res =  response

readBody = on branche notre request a plusieurs event
    data => prends les données par petites parties (chunk: parties de textes) et les concatene.
//// ne devra pas le faire avec express

promise = résolu, rejeté, en attente 
permet d'écrire du code asynchrone(?) 

sendJson = pas branché sur req
set.header permet de dire que c'est du JSON
le JSON.stringify(data) = met en string mon tableau de données

books.js
gère les accès db en lecture et écriture (appelé un repository)

import { appele quelque chose de spécifique}
import X appele tout 


callback (erreur, data)

