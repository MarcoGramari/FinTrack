# FinTrack

Aplicativo de controle de despesas pessoais, feito em React Native com Expo, que guarda os dados em um servidor (Firebase Realtime Database) e não apenas na memória do celular. Feito para o Projeto Final de React Native do IFSP Campus Araraquara.

## Telas

| Início | Nova despesa | Detalhes |
|:---:|:---:|:---:|
| ![Tela inicial](prints/home.png) | ![Cadastro de despesa](prints/cadastro.png) | ![Detalhes da despesa](prints/detalhes.png) |

- **Início:** resumo com o total e a quantidade de despesas, lista das despesas e botão para adicionar.
- **Nova despesa:** formulário com validação e avisos na própria tela.
- **Detalhes:** todos os dados da despesa e botão para excluir.

## Como rodar

Você vai precisar de:

- [Node.js](https://nodejs.org) (versão LTS) e o Git instalados no computador.
- O app **Expo Go** instalado no celular (Play Store ou App Store).
- Celular e computador conectados na **mesma rede Wi-Fi**.
- Um projeto no Firebase (veja a próxima seção; leva poucos minutos).

```bash
git clone <URL_DO_REPOSITORIO>
cd FinTrack
npm install
npm start
```

Depois leia o QR Code que aparece no terminal: no Android, pelo próprio app Expo Go; no iPhone, pela câmera do celular. Se a rede não permitir a conexão, tente `npx expo start --tunnel`.

**Antes de rodar:** abra o arquivo `src/services/firebase.js` e troque o texto `SUA_URL_DO_FIREBASE` pela URL do seu Realtime Database (explicado abaixo). Sem isso, o app abre, mas mostra um aviso pedindo a configuração.

## Configuração do Firebase

1. Acesse o [console do Firebase](https://console.firebase.google.com) e crie um projeto (o Google Analytics pode ficar desativado).
2. No menu, abra **Build → Realtime Database** e clique em **Create Database**. Escolha a localização e inicie em **modo de teste**.
3. Na aba **Data**, copie a URL do banco, que aparece no topo. Ela termina em `firebaseio.com` ou `firebasedatabase.app`. Copie **sem barra no final** e sem `/despesas.json`.
4. Cole essa URL em `src/services/firebase.js`:

   ```js
   export const FIREBASE_URL = 'https://SEU-PROJETO-default-rtdb.firebaseio.com';
   ```

5. Na aba **Rules** (Regras), deixe o acesso liberado para a pasta de despesas e clique em **Publish**:

   ```json
   {
     "rules": {
       "despesas": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```

> ⚠️ **Atenção:** essas regras deixam o banco aberto para qualquer pessoa que tenha a URL. Servem **apenas para demonstração**, com dados inventados. Nunca use regras assim com dados reais. Além disso, as regras do "modo de teste" vencem em cerca de 30 dias; se o app parar de gravar do nada, volte à aba Rules, ajuste a data (ou publique as regras acima) e tente de novo.

Se o app mostrar erro ao carregar, as causas mais comuns são a URL errada (confira o texto copiado) ou as regras do banco.

## O que dá para fazer no app

- Cadastrar uma despesa com nome, valor, categoria e descrição (opcional).
- Ver a validação do formulário: nome obrigatório, valor obrigatório, numérico e maior que zero, e categoria obrigatória, com avisos na tela.
- Ver a lista de despesas, o valor total acumulado e a quantidade de registros.
- Abrir os detalhes de uma despesa (nome, valor, categoria, descrição e data de cadastro).
- Excluir uma despesa, com confirmação.
- Fechar e abrir o app e continuar vendo os dados, porque eles ficam no Firebase.
- Ver avisos separados de carregamento, erro (ao carregar, cadastrar ou excluir), sucesso e lista vazia.

## Como os dados são guardados

Os dados ficam no **Firebase Realtime Database** e o app conversa com ele por **HTTP**, usando o `fetch` do React Native e a API REST do Firebase. Não é usado AsyncStorage nem nenhum armazenamento local no lugar do servidor.

| Operação | Requisição | Quando acontece |
|---|---|---|
| Buscar | `GET /despesas.json` | ao abrir o app (e no botão "Tentar novamente") |
| Salvar | `POST /despesas.json` | ao salvar uma despesa válida |
| Excluir | `DELETE /despesas/ID.json` | ao confirmar a exclusão |

Formato dos dados no banco (o ID é gerado pelo Firebase):

```
despesas/
  -ID_GERADO_PELO_FIREBASE/
    nome: "Almoço"
    valor: 35.5
    categoria: "Alimentação"
    descricao: "Almoço no restaurante"
    data: "2026-11-30"
```

## Estrutura do projeto

```
FinTrack/
├── App.js                     # ponto de entrada: Context + navegação
├── src/
│   ├── components/            # ExpenseCard, ExpenseForm, Loading, ErrorMessage
│   ├── screens/               # HomeScreen, AddExpenseScreen, ExpenseDetailsScreen
│   ├── navigation/            # AppNavigator (Stack)
│   ├── context/               # ExpenseContext (estado compartilhado)
│   ├── services/              # firebase.js (URL do banco)
│   └── utils/                 # http.js, formatCurrency.js, validation.js
└── prints/                    # capturas de tela deste README
```

Tecnologias: React Native, Expo, JavaScript, React Navigation (Stack), Context API, `FlatList` e Firebase Realtime Database via `fetch`.

## O que eu faria com mais tempo

- Editar uma despesa já cadastrada.
- Filtrar por categoria ou por mês e mostrar o total por categoria.
- Atualizar a lista puxando a tela para baixo.
- Adicionar login e regras de segurança no banco, para que cada pessoa veja só as próprias despesas.
- Fazer o app funcionar sem internet.
- Escrever testes automatizados.

## Autor

Marco Gramari — 4º info 1 - AQ3020622.

**Onde usei IA:** usei o Claude (Anthropic) como assistente para planejar a arquitetura, componentes e contexto, e para escrever este README porque fiquei com preguiça. A partir da sessão de Autor sou eu escrevendo; eu criei os arquivos, passei o dia todo trabalhando nos códigos (com ajudinha do Copilot porque ninguém é de ferro, rs) corrigi erros de execução (pontuei em comentários por todo o projeto), testei no Expo Go, criei e commitei no repositório do GitHub e criei o projeto no firebase.

*O projeto foi iniciado em 30/11/2026, na véspera da entrega, estive extremamente ocupado e com diversos probleas pessoais ao longo do bimestre e por um milagre arrumei tempo pra fazer o projeto completo hoje; por isso os commits do histórico se concentram em dois dias.*
