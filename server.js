const http =require('http');
//inmportation en utilisant la destructuration
const {add, subtract} = require('./math');

//importation en utilisant la syntaxe ES6 module
//import { addition, soustraction } from './operation.js';


//La creation d'un server http basic
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(`Operation ! \n 5 + 3 = ${add(5, 3)} \n 5 - 3 = ${subtract(5, 3)}`);
});
//Le server ecoute sur le port 3000
server.listen(3000, () => {
    console.log('Server demarre sur http://localhost:3000/');
})

