const express = require('express')
const app = express()

app.set('view engine', 'ejs') //permite visualizar o ejs, o express usaria o ejs para o template,motor da página
app.set('views', './views') //define onde está o arquivo .ejs

const dados = {
    titulo: 'Filmes 2025',
    filmes: [
        { nome: 'Pecadores', genero: 'Terror'},
        { nome: 'Thunderbolts', genero: 'Ação'},
        { nome: 'Lilo & Stitch', genero: 'Infantil'},
        { nome: 'Superman', genero: 'Ação'},
        { nome: 'Como Treinar Seu Dragão', genero: 'Aventura'}
    ]
}

app.get('/', (req,res) =>{
    res.render( //ao invés de sender(mandar), ele vai render(renderizar)
        'lista', //o express vai buscar o lista.ejs na pasta views
        dados 
    ) 
})

app.listen(3001)