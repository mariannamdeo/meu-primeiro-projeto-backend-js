const express = require('express'); //aqui estou iniciando o express
const router = express.Router(); //aqui estou configurando a primeira parte da rota
const { v4: uuidv4 } = require ('uuid');

const app = express(); //aqui estou iniciando o app
app.use(express.json());
const porta = 3333; //aqui crio a porta

//aqui crio lista de mulheres inicial    
const mulheres = [
    {
        id: '1',
        nome: 'Maria Clara Zoppelari',
        imagem: 'https://www.linkedin.com/in/maria-clara-zopellari-417241119/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BbawnnuLZQLaQ6TqKFmj5FA%3D%3D',
        minibio: 'Advogada'
    },

    {
        id: '2',
        nome: 'Alik Barbosa',
        imagem: 'No photo',
        minibio: 'Compliance and Data Processing'
    },

    {
        id: '3',
        nome: 'Marianna Oliveira',
        imagem: 'https://www.linkedin.com/in/mariannamartinsdeoliveira/?locale=pt&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3Bu3VbEwYbQvaIn07HkozXpw%3D%3D',
        minibio: 'Desenvolvedora'
    }
];

//GET
function mostraMulheres(request, response){
    response.json(mulheres)
};

//POST
function criaMulher(request, response){
    const novaMulher = {
        id: uuidv4(),
        nome: request.body.nome,
        imagem: request.body.imagem,
        minibio: request.body.minibio
    }

    mulheres.push(novaMulher);

    response.json(mulheres);
};

//PORTA
function mostraPorta(){
    console.log ("Servidor criado e rodando na porta ", porta)
};


app.use(router.get('/mulheres', mostraMulheres)); //configurei rota GET /mulheres
app.use(router.post('/mulheres', criaMulher)); ///configurei rota POST /mulheres
app.listen(porta, mostraPorta); ///ouvindo a porta