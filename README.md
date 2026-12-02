# PokePedia

Aplicativo mobile desenvolvido com **Ionic, Angular e TypeScript** que consulta a PokéAPI para exibir informações de Pokémon escolhidos aleatoriamente. O projeto possui duas telas independentes, permitindo realizar consultas diferentes em cada uma.

## Funcionalidades

- Buscar um Pokémon aleatório com ID entre 1 e 100.
- Exibir a imagem, o nome e o peso do Pokémon.
- Converter o peso recebido pela API de hectogramas para quilogramas (kg).
- Consultar outro Pokémon em uma segunda tela, com dados independentes.
- Exibir uma indicação durante o carregamento das informações.
- Apresentar uma mensagem amigável em caso de falha na consulta.

## Tecnologias utilizadas

- **Ionic:** desenvolvimento da interface mobile.
- **Angular:** estrutura e navegação entre as páginas.
- **TypeScript:** implementação da lógica da aplicação.
- **HttpClient:** realização das requisições HTTP.
- **RxJS:** tratamento das respostas assíncronas.
- **PokéAPI:** API REST utilizada para obter os dados dos Pokémon.

## API

A aplicação utiliza o endpoint:

```text
https://pokeapi.co/api/v2/pokemon/{id}
```

O identificador é sorteado entre 1 e 100. Os dados utilizados são o nome (`name`), o peso (`weight`) e a imagem (`sprites.front_default`).

O peso é recebido em hectogramas e convertido para quilogramas dividindo o valor por 10.

## Como executar o projeto

É necessário ter o **Node.js** e o **npm** instalados.

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Entre na pasta do projeto:

```bash
cd pokemon-mobile
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie a aplicação:

```bash
ionic serve
```

A aplicação será aberta no navegador, normalmente em `http://localhost:8100`.

## Organização do projeto

O código é organizado em páginas independentes e em um serviço responsável pela comunicação com a PokéAPI. A aplicação utiliza a estrutura Angular baseada em **NgModules**, sem componentes standalone.

Estrutura sugerida:

```text
src/
└── app/
    ├── services/
    │   └── pokemon.service.ts
    ├── home/
    │   ├── home.page.ts
    │   ├── home.page.html
    │   └── home.module.ts
    ├── outro-pokemon/
    │   ├── outro-pokemon.page.ts
    │   ├── outro-pokemon.page.html
    │   └── outro-pokemon.module.ts
    └── app.module.ts
```

---

**Projeto:** Pokémon Aleatório  
**Finalidade:** atividade de revisão da segunda avaliação de Mobile.
