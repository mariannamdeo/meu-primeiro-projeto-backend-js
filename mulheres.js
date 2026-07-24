const express = require('express');
const router = express.Router();

const app = express();
const porta = 3333;
    
const mulheres = [
    {
        nome: 'Maria Clara Zoppelari',
        imagem: 'https://www.linkedin.com/in/maria-clara-zopellari-417241119/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BbawnnuLZQLaQ6TqKFmj5FA%3D%3D',
        minibio: 'Advogada'
    },

    {
        nome: 'Alik Barbosa',
        imagem: 'No photo',
        minibio: 'Compliance and Data Processing'
    },

    {
        nome: 'Marianna Oliveira',
        imagem: 'https://www.linkedin.com/in/mariannamartinsdeoliveira/?locale=pt&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3Bu3VbEwYbQvaIn07HkozXpw%3D%3D',
        minibio: 'Desenvolvedora'
    }
]

function mostraMulheres(request, response){
    response.json(mulheres)
}

function mostraPorta(){
    console.log ("Servidor criado e rodando na porta ", porta)
};

app.use(router.get('/mulheres', mostraMulheres));

app.listen(porta, mostraPorta);