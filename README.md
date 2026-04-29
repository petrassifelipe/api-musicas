# API de Músicas

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=flat)

API REST para cadastro de músicas e bandas, com busca por banda e nacionalidade. Projeto em evolução com implementações futuras de álbuns e curiosidades.

## Instalação

```bash
git clone https://github.com/petrassifelipe/api-musicas.git
cd api-musicas
npm install
```

Configure o arquivo `.env` na raiz do projeto:

```env
DB_CONNECTION_STRING=sua_string_de_conexao_mongodb
PORT=3000
```

```bash
npm run dev
```

## Rotas

### Músicas
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/musicas` | Lista todas as músicas |
| GET | `/musicas/:id` | Busca por ID |
| GET | `/musicas/busca?banda=nome` | Busca músicas por banda |
| POST | `/musicas` | Cadastra música |
| PUT | `/musicas/:id` | Atualiza música |
| DELETE | `/musicas/:id` | Remove música |

### Bandas
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/bandas` | Lista todas as bandas |
| GET | `/bandas/:id` | Busca por ID |
| POST | `/bandas` | Cadastra banda |
| PUT | `/bandas/:id` | Atualiza banda |
| DELETE | `/bandas/:id` | Remove banda |

## Estrutura do projeto

```
src/
├── config/         # Conexão com o banco de dados
├── controllers/    # Lógica de cada rota
├── models/         # Modelos do MongoDB
└── routes/         # Definição das rotas
```

## Próximas implementações

- Álbuns
- Curiosidades por banda
- Autenticação
