# Penalty 3D ⚽

Jogo de cobrança de pênaltis desenvolvido para explorar interfaces front-end em 3D no navegador. O jogador controla a direção, a altura e a força do chute por meio de um gesto de arrastar, usando mouse no desktop ou toque em dispositivos móveis.

O cenário conta com campo texturizado, bola com material físico, gol tridimensional, detecção de traves e travessão, placar, mensagens de resultado e confetes ao marcar um gol.

## Funcionalidades

- Campo de futebol 3D com faixas de corte, textura e marcações oficiais;
- Gol com traves tubulares, suportes e rede tridimensional;
- Bola com painéis, relevo, rotação e trajetória aérea;
- Controle por arraste no desktop e no celular;
- Direção, altura e força calculadas a partir do gesto;
- Detecção independente de gol, trave, travessão e chute para fora;
- Placar com total de gols e chutes;
- Mensagens visuais para cada resultado;
- Animação de confetes ao marcar gol;
- Interface responsiva para desktop, celular e orientação horizontal;
- Cena com iluminação, sombras e câmera frontal alinhada ao gol.

## Como jogar

1. Posicione o cursor ou o dedo dentro da área de arraste na parte inferior da tela.
2. Arraste para cima para chutar.
3. Arraste levemente para a esquerda ou direita para escolher a direção.
4. A distância e a direção do movimento influenciam a força, a altura e o destino da bola.
5. Solte o mouse ou o dedo para executar o chute.

Um movimento central tende a levar a bola para o meio do gol. Movimentos laterais permitem buscar os cantos ou mandar a bola para fora. Chutes próximos aos limites do gol podem atingir as traves ou o travessão.

## Como funciona

A interface é construída com React e a cena 3D é renderizada com Three.js por meio do React Three Fiber.

Ao terminar o gesto, o jogo gera um chute contendo:

- `targetZ`: direção horizontal do chute;
- `targetY`: altura pretendida;
- `power`: velocidade da trajetória;
- `id`: identificador daquela tentativa.

A bola é atualizada a cada quadro de animação. Sua posição avança em direção ao gol, recebe uma curva vertical e gira durante o percurso. Quando cruza a linha do gol, o sistema calcula o ponto exato de impacto e considera:

- O raio da bola;
- A espessura das traves;
- A posição das traves laterais;
- A altura e a espessura do travessão;
- A abertura interna válida do gol.

O resultado é classificado como `goal`, `post` ou `miss`. Apenas um gol incrementa os gols do placar e dispara os confetes; todas as tentativas incrementam o total de chutes.

## Tecnologias

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Three.js](https://threejs.org/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [React Three Drei](https://github.com/pmndrs/drei)
- [React Toastify](https://fkhadra.github.io/react-toastify/)
- [Vite](https://vite.dev/)
- [ESLint](https://eslint.org/)

## Requisitos

Antes de começar, instale:

- [Node.js](https://nodejs.org/) 20.19 ou superior;
- npm, normalmente instalado junto com o Node.js;
- Git para clonar o repositório.

Para conferir as versões instaladas:

```bash
node --version
npm --version
git --version
```

## Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone URL_DO_REPOSITORIO
cd football
```

Instale exatamente as dependências registradas no `package-lock.json`:

```bash
npm ci
```

Caso esteja trabalhando sem o arquivo de lock, utilize:

```bash
npm install
```

## Executando em desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

O Vite exibirá o endereço da aplicação no terminal, normalmente:

```text
http://localhost:5173
```

Abra esse endereço em um navegador moderno. Para testar em um celular conectado à mesma rede, execute:

```bash
npm run dev -- --host
```

Depois, abra no celular o endereço de rede mostrado pelo Vite. O firewall do computador pode solicitar autorização para permitir a conexão local.

## Build de produção

Gere os arquivos otimizados:

```bash
npm run build
```

O resultado será criado na pasta `dist`. Para testar essa versão localmente:

```bash
npm run preview
```

## Verificação de qualidade

Execute a análise do ESLint:

```bash
npm run lint
```

Antes de enviar alterações, o fluxo recomendado é:

```bash
npm run lint
npm run build
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento com atualização automática. |
| `npm run build` | Valida o TypeScript e gera a versão otimizada de produção. |
| `npm run lint` | Analisa o código usando ESLint. |
| `npm run preview` | Serve localmente o conteúdo gerado pela build. |

## Estrutura do projeto

```text
football/
├── public/                  # Arquivos públicos
├── src/
│   ├── components/
│   │   ├── Ball.tsx        # Bola, trajetória e colisões
│   │   ├── Field.tsx       # Gramado e marcações do campo
│   │   └── Goal.tsx        # Traves, suportes e rede
│   ├── App.css             # Interface, responsividade e animações
│   ├── App.tsx             # Cena, controles, placar e resultados
│   ├── index.css           # Estilos globais
│   └── main.tsx            # Inicialização do React
├── index.html              # Documento HTML principal
├── package.json            # Dependências e scripts
├── tsconfig.json           # Configuração do TypeScript
└── vite.config.ts          # Configuração do Vite
```

## Personalização

Alguns pontos importantes para quem quiser continuar o desenvolvimento:

- Posição inicial da bola e câmera: `src/App.tsx`;
- Limites do gol e precisão das colisões: `src/components/Ball.tsx`;
- Dimensões, textura e linhas do campo: `src/components/Field.tsx`;
- Geometria das traves e da rede: `src/components/Goal.tsx`;
- Interface mobile, área de arraste e confetes: `src/App.css`.

Ao alterar o tamanho ou a posição física do gol, atualize também as constantes de colisão da bola. A geometria visual e os limites usados na lógica precisam permanecer alinhados.

## Compatibilidade

O jogo requer um navegador moderno com suporte a WebGL e Pointer Events. É recomendado usar versões recentes do Chrome, Edge, Firefox ou Safari. Em aparelhos móveis mais antigos, reduzir a densidade de pixels ou a quantidade de segmentos das geometrias pode melhorar o desempenho.

## Solução de problemas

### A aplicação não inicia

Confirme a versão do Node.js e reinstale as dependências:

```bash
npm ci
npm run dev
```

### A porta 5173 está ocupada

O Vite selecionará outra porta automaticamente. Utilize o endereço exibido no terminal ou escolha uma porta manualmente:

```bash
npm run dev -- --port 3000
```

### A cena 3D não aparece

- Atualize o navegador;
- Confirme que a aceleração de hardware está habilitada;
- Verifique se o navegador suporta WebGL;
- Consulte o console do navegador para identificar erros gráficos.

### O celular não acessa o servidor

- Use `npm run dev -- --host`;
- Conecte computador e celular à mesma rede;
- Utilize o endereço de rede informado pelo Vite;
- Autorize o Node.js no firewall, se solicitado.

## Próximas possibilidades

- Adicionar goleiro com animações e inteligência de defesa;
- Criar níveis de dificuldade;
- Incluir efeitos sonoros e torcida;
- Registrar recordes localmente;
- Adicionar cobranças alternadas e disputa por pênaltis;
- Implementar física avançada e efeito lateral na bola.

## Licença

Este projeto ainda não possui uma licença definida. Antes de reutilizar ou distribuir o código publicamente, adicione um arquivo `LICENSE` com os termos desejados.
