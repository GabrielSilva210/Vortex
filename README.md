# Vortex

O Vortex é uma aplicação de gerenciamento de projetos e tarefas, desenvolvida com o objetivo de facilitar a organização de atividades individuais e em equipe.

A aplicação utiliza o modelo Kanban, permitindo acompanhar o andamento das tarefas, definir prioridades, atribuir responsáveis e organizar diferentes projetos em um único ambiente.

## Evolução do projeto

Inicialmente, o Vortex foi desenvolvido utilizando HTML, CSS e JavaScript puro. Após a realização do meu projeto final, no qual tive mais contato com React e Tailwind CSS, adquiri mais conhecimento e confiança para implementar essas tecnologias em outros projetos.

Com isso, decidi refatorar o Vortex, migrando o front-end para React e Tailwind CSS, buscando melhorar a organização do código, a reutilização de componentes e a manutenção da aplicação.

## Uso de inteligência artificial

Durante o desenvolvimento, utilizei ferramentas de inteligência artificial como apoio na resolução de problemas, refatoração de código, planejamento de funcionalidades e melhorias na interface.

O objetivo foi otimizar o tempo de desenvolvimento, aumentar a produtividade e explorar diferentes soluções técnicas, utilizando a IA também como uma ferramenta de aprendizado.

Acredito que saber utilizar essas ferramentas de forma consciente e crítica é uma habilidade importante para o desenvolvedor, principalmente quando aliada ao conhecimento técnico e à compreensão do código implementado.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Login com conta Google.
- Criação e gerenciamento de projetos.
- Adição de membros aos projetos.
- Criação, edição e exclusão de tarefas.
- Quadro Kanban com drag and drop.
- Definição de prioridades e prazos.
- Atribuição de responsáveis às tarefas.
- Adição de anexos.
- Busca, filtragem e ordenação de tarefas.
- Modo claro e escuro.
- Persistência do tema selecionado.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- React Router
- Firebase Authentication
- Cloud Firestore
- Dnd Kit
- Lucide React

## Estrutura do projeto

O projeto foi organizado separando as responsabilidades da aplicação, buscando facilitar a manutenção e a implementação de novas funcionalidades.

- `components`: componentes reutilizáveis da interface.
- `contexts`: gerenciamento de estados compartilhados.
- `hooks`: hooks personalizados.
- `lib`: funções auxiliares e configurações.
- `pages`: páginas da aplicação.
- `routes`: gerenciamento e proteção de rotas.
- `services`: comunicação com os serviços do Firebase.

## Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/GabrielSilva210/Vortex.git
```

Acesse a pasta do projeto:

```bash
cd Vortex
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência, e configure as credenciais do Firebase.

Execute a aplicação:

```bash
npm run dev
```

Acesse `http://localhost:5173`.

## Configuração do Firebase

Para utilizar a aplicação, é necessário configurar um projeto no Firebase, habilitar os métodos de autenticação e configurar o Cloud Firestore.

As regras de segurança estão disponíveis no arquivo `firestore.rules` e devem ser revisadas e publicadas no Firebase.

## Considerações finais

O Vortex é um projeto pessoal em constante evolução. Pretendo continuar desenvolvendo novas funcionalidades e aplicando os conhecimentos adquiridos ao longo da minha formação.

Mais do que entregar uma aplicação funcional, este projeto representa minha evolução como desenvolvedor, minha capacidade de adaptação a novas tecnologias e a busca por melhores práticas de desenvolvimento.

## Autor

Desenvolvido por Gabriel Gonçalves.

[GitHub](https://github.com/GabrielSilva210)
