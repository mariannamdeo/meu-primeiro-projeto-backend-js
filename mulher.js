const express = require('express');
const router = express.Router();

const app = express();
const porta = 3333;

function mostraMulher(request,response){
    response.json({
        nome: 'Marianna Martins de Oliveira',
        imagem: 'https://www.linkedin.com/in/mariannamartinsdeoliveira/?locale=pt&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BTgyuceKXTDSemre%2B6ASuqQ%3D%3D',
        minibio: 'Desenvolvedora'
    })
};

function mostraPorta(){
    console.log ("Servidor criado e rodando na porta ", porta)
};

app.use(router.get('/mulher', mostraMulher));

app.listen(porta, mostraPorta);