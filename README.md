# EJS
![0_xRKXbPE-DpvSMFOv](https://github.com/user-attachments/assets/140636f1-8690-4df6-b1d4-5051d991de57)
## O que é?

- EJS, ou Embedded JavaScript, é uma linguagem de template que permite a inserção de código JavaScript diretamente em arquivos HTML para criar páginas web dinâmicas, ele é tipo uma ponte, que conecta os dados presentes no js e com a página html, que atualiza em tempo real.

## Para que serve?
- Geração de HTML dinâmico: É usado para criar páginas HTML que são construídas no servidor antes de serem enviadas para o navegador do usuário.
- Lógica JavaScript em HTML: Permite usar a sintaxe do JavaScript dentro dos arquivos HTML para controlar o conteúdo da página, como exibir dados de um banco de dados ou iterar sobre listas.
- Sintaxe simples: Possui uma sintaxe que se assemelha ao HTML, tornando-o acessível para desenvolvedores que já têm familiaridade com essa linguagem
- Integração com frameworks: É amplamente utilizado em conjunto com frameworks do lado do servidor, como o Express.js, para construir aplicações web completas.

## Por que utilizar?
- Possui uma simplicidade e facilidade de uso, também permite que os desenvolvedores criem templates de forma rápida, sem a necessidade de aprender uma nova sintaxe complexa, tornando o código mais organizado e fácil de manter, especialmente em aplicações maiores, além de permitir a reutilização de partes do código.

## Como configurar?
- Para usar o EJS, você deve instalar o EJS e o Express, configurar o Express para usar o EJS como motor de visualização **(app.set('view engine', 'ejs'))**, criar uma pasta views para os arquivos de template .ejs, e então renderizar as views dinamicamente usando **res.render('nome_arquivo.ejs', { dados })** no seu código Node.js. Para exibir dados nos templates, use **<%= variavel %>**, ele faz com que você aplique uma lógica(como if,else) no HTML, a partir dessa variavel.

## Como instalar?
- Instala com **npm i ejs** no js.
