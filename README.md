# 🏎️ Sensor Racers

> *"No Sensor Racers, o seu corpo é o controle."*

Um **jogo de corrida multiplayer movido por sensores reais**. Três controles físicos feitos com **ESP32** (um potenciômetro, um botão de fim de curso e um sensor ultrassônico) trocam dados por **MQTT** com um painel web em tela cheia, e cada jogador acompanha a sua colocação em um display LCD no próprio controle. Girar um knob, apertar um botão no tempo certo ou posicionar a mão a uma distância exata faz o corredor avançar pelos **750 m de pista** e pelas **5 fases** do jogo.

![Tela do jogo Sensor Racers com as três raias](docs/tela_do_jogo.jpg)

<div align="center">

![ESP32](https://img.shields.io/badge/ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white)
![MQTT](https://img.shields.io/badge/MQTT-660066?style=for-the-badge&logo=mqtt&logoColor=white)
![Mosquitto](https://img.shields.io/badge/Eclipse_Mosquitto-3C5280?style=for-the-badge&logo=eclipsemosquitto&logoColor=white)
![Arduino](https://img.shields.io/badge/Arduino_C++-00979D?style=for-the-badge&logo=arduino&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

</div>

---

## 📑 Sumário

- [🎯 Visão Geral](#-visão-geral)
- [📊 O Projeto em Números](#-o-projeto-em-números)
- [🧰 Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [🎮 Como o Jogo Funciona](#-como-o-jogo-funciona)
- [🧠 Parte Conceitual](#-parte-conceitual)
- [🧩 Arquitetura](#-arquitetura)
- [🔌 Hardware e Firmware](#-hardware-e-firmware)
- [🌉 Ponte WebSocket e MQTT](#-ponte-websocket-e-mqtt)
- [💻 Dashboard do Jogo](#-dashboard-do-jogo)
- [✅ Conferências Realizadas](#-conferências-realizadas)
- [📁 Estrutura do Repositório](#-estrutura-do-repositório)
- [🚀 Como Executar](#-como-executar)
- [🧪 Testando Sem Hardware](#-testando-sem-hardware)
- [🩺 Solução de Problemas](#-solução-de-problemas)
- [🔮 Próximos Passos](#-próximos-passos)
- [⏳ Evolução do Projeto](#-evolução-do-projeto)
- [👥 Equipe](#-equipe)

---

## 🎯 Visão Geral

O Sensor Racers é o **trabalho final da disciplina de Conectividade (2026/2)**, cujo desafio era conectar três sistemas com sensores e atuadores a um protocolo MQTT, de modo que eles trocassem dados entre si e alimentassem uma tela central de informações. Em vez de um painel de monitoramento comum, a equipe escolheu transformar essa troca de dados em um **jogo de corrida**, em que cada sistema ciber-físico é um controle e o dado lido pelo sensor precisa coincidir com o alvo mostrado na tela para o jogador avançar.

A corrida acontece em um painel dividido em três colunas, uma para cada jogador. A posição de cada um em relação aos demais é calculada pelo painel e devolvida a cada controle, onde aparece no display LCD, o que faz de cada sistema ao mesmo tempo **publicador** (envia os dados do sensor) e **assinante** (recebe a colocação na corrida).

<table>
  <tr>
    <td align="center"><img src="docs/demo_botao.jpg" alt="Controle do botão mostrando a posição no display" width="100%"/><br/><sub>🔴 Controle do botão, com a posição no LCD</sub></td>
    <td align="center"><img src="docs/demo_ultrassom.jpg" alt="Controle do ultrassom mostrando a distância e a posição" width="100%"/><br/><sub>📡 Controle do ultrassom, com distância e posição</sub></td>
    <td align="center"><img src="docs/demo_bancada.jpg" alt="Os três controles e o painel do jogo na bancada" width="100%"/><br/><sub>🧰 Os três controles ao lado do painel</sub></td>
  </tr>
</table>

---

## 📊 O Projeto em Números

| 📦 Item | 🔢 Valor |
|---|---|
| Sistemas ciber-físicos (controles) | 3, cada um com um ESP32 e um display LCD 16x2 |
| Sensores | Potenciômetro, botão de fim de curso e ultrassom HC-SR04 |
| Pista | 750 m, divididos em 5 fases de 150 m |
| Obstáculos | 11, com 2 a 4 acertos seguidos para liberar cada um |
| Tópicos MQTT | 11, sendo 8 de sensores e 3 de posição |
| Frequência de publicação | A cada 100 ms (potenciômetro), 150 ms (ultrassom) ou a cada evento (botão) |
| Latência do broker local | Abaixo de 2 ms, segundo a documentação do projeto |
| Linhas de código | 4.824 (571 de firmware, 224 de HTML, 1.951 de JavaScript e 2.078 de CSS) |
| Animações em CSS | 36 |
| Documentação | 11 páginas de relatório técnico e 12 slides |
| Integrantes | 4 |

---

## 🧰 Tecnologias Utilizadas

| 🏷️ Camada | 🛠️ Tecnologia | 📖 Papel no projeto |
|---|---|---|
| Hardware | ESP32, display LCD 16x2 com módulo I2C, potenciômetro, botão fim de curso e HC-SR04 | Leitura dos sensores e exibição da colocação |
| Firmware | C++ do Arduino, bibliotecas `WiFi`, `Wire`, `PubSubClient` e `LiquidCrystal_I2C` | Programa de cada controle |
| Broker | Eclipse Mosquitto | Distribui as mensagens entre controles e painel |
| Ponte | Node.js com os pacotes `mqtt` e `ws` | Liga o MQTT dos controles ao WebSocket do navegador |
| Painel | HTML, CSS e JavaScript puros | Jogo, regras, fases, ranking e pódio |

---

## 🎮 Como o Jogo Funciona

### 🏁 O objetivo

Três jogadores correm ao mesmo tempo, cada um com o seu controle, e **vence quem completar os 750 m primeiro**. O dado enviado pelo sensor precisa ser o mesmo da meta dada pelo jogo para somar metros e avançar na corrida. A cada 150 m a fase muda, com cenário novo, tolerâncias menores e tempos mais curtos, e no caminho existem obstáculos que paralisam o corredor até que ele acerte uma sequência de alvos.

### 🕹️ Os três controles

<table>
  <tr>
    <th align="center">🔵 Potenciômetro</th>
    <th align="center">🟢 Botão (Quick Time Event)</th>
    <th align="center">🟣 Ultrassom</th>
  </tr>
  <tr>
    <td valign="top">

**Desafio.** O painel mostra um semicírculo de 0° a 180° e um arco-alvo de outra cor, e o jogador gira o knob até o ângulo pedido, **no sentido indicado** (horário ou anti-horário).

**Acerto.** Segurar a posição dentro da tolerância por cerca de **0,35 s** vale **+15 m**.

**Tempo.** É o único desafio com cronômetro, que vai de 6,0 s na fase 1 a cerca de 4,2 s na fase 5.

**Erros.** Girar no sentido errado, passar do alvo, girar bruscamente (mais de 45° em uma leitura) ou esgotar o tempo geram penalidade. O giro brusco "trava a mola" por cerca de 1,2 s.

</td>
    <td valign="top">

**Desafio.** Uma bolinha percorre uma barra em vai-e-vem, e há uma **zona-alvo verde de tamanho fixo**.

**Acerto.** Apertar o botão quando a bolinha estiver sobre a zona vale **+15 m**.

**Dificuldade.** A velocidade da bolinha cresce com a distância percorrida, indo de 1,0x no início a 2,0x no final da pista.

**Erros.** Apertar fora da zona faz o jogador **recuar** e sorteia uma nova posição para a zona.

</td>
    <td valign="top">

**Desafio.** O jogo sorteia uma distância entre **5 e 46 cm**, e o jogador posiciona a mão diante do sensor à mesma distância.

**Acerto.** Manter a mão dentro da tolerância até a **barra de travamento** encher vale **+20 m**, o maior ganho do jogo.

**Tolerância.** Vai de ±3 cm na fase 1 a ±2 cm nas fases finais.

**Erros.** Sair da faixa faz a barra esvaziar, e o desafio não tem cronômetro.

</td>
  </tr>
</table>

### 🗺️ As 5 fases

Cada fase tem 150 m, um cenário próprio e dificuldade crescente. A cada mudança de fase o painel exibe uma tela de transição com o nome do novo cenário.

| 🏁 Fase | 🌍 Cenário | ⭐ Nível | 🚧 Obstáculo | 📉 Penalidade | 📡 Tolerância no ultrassom | 🎚️ Tolerância no potenciômetro | ⏱️ Tempo no potenciômetro |
|---|---|---|---|---|---|---|---|
| 1 (0 a 150 m) | Asfalto em Obras | ★☆☆☆☆ | Barricada de cones | -5 m | ±3 cm | ±10° | 6,0 s |
| 2 (150 a 300 m) | Pântano de Lama | ★★☆☆☆ | Trincheira de lama | -8 m | ±2,5 cm | ±8° | 5,5 s |
| 3 (300 a 450 m) | Geleira Ártica | ★★★☆☆ | Muralha de gelo | -10 m | ±2 cm | ±7° | 5,0 s |
| 4 (450 a 600 m) | Fortaleza Cyber-Laser | ★★★★☆ | Portão de lasers | -12 m | ±2 cm | ±6° | 4,5 s |
| 5 (600 a 750 m) | Cratera Vulcânica | ★★★★★ | Grelha de fogo | -20 m | ±2 cm | ±5° | 4,2 s |

### 🚧 Obstáculos e penalidades

Ao longo da pista existem **11 obstáculos inevitáveis**. O corredor que chega a um deles **para** e só passa depois de acertar de 2 a 4 alvos aleatórios consecutivos, e um erro no meio da sequência a reinicia. Durante o desafio de obstáculo, os tempos ficam mais curtos e a tolerância do potenciômetro diminui.

| 📍 Metro | 🏁 Fase | 🚧 Obstáculo | ✅ Acertos exigidos |
|---|---|---|---|
| 45 m | 1 | Barricada de cones | 2 |
| 105 m | 1 | Barricada de cones | 2 |
| 195 m | 2 | Trincheira de lama | 3 |
| 255 m | 2 | Trincheira de lama | 3 |
| 345 m | 3 | Muralha de gelo | 3 |
| 405 m | 3 | Muralha de gelo | 3 |
| 495 m | 4 | Portão de lasers | 4 |
| 555 m | 4 | Portão de lasers | 4 |
| 640 m | 5 | Grelha de fogo | 4 |
| 685 m | 5 | Grelha de fogo | 4 |
| 725 m | 5 | Grelha de fogo | 4 |

Errar, esgotar o tempo ou agir com o fogo ativo faz o jogador **recuar** a penalidade da fase, e ele **nunca volta para antes do início da fase atual**. O ciclo completo de uma jogada é este.

```mermaid
flowchart TD
    A["Novo alvo sorteado"] --> B["Jogador age no controle"]
    B --> C{"Acertou?"}
    C -->|"Sim"| D{"Há obstáculo bloqueando?"}
    D -->|"Não"| E["Avança 15 m ou 20 m<br/>e para no próximo obstáculo"]
    D -->|"Sim"| F{"Completou os acertos exigidos?"}
    F -->|"Não"| A
    F -->|"Sim"| G["Obstáculo superado<br/>e o corredor avança"]
    C -->|"Não, ou tempo esgotado"| H["Recua a penalidade da fase<br/>sem passar do início da fase"]
    E --> A
    G --> A
    H --> A
```

### 🔥 O jato de fogo da fase final

Na fase 5 os jatos de fogo funcionam em **ciclo de cerca de 6 s**, e o jogador precisa esperar o fogo apagar para avançar. Tentar agir com o jato ativo queima o corredor, que recua 20 m (sem passar de 600 m), mesmo que a resposta estivesse certa. Enquanto o fogo está aceso, o cronômetro do potenciômetro fica parado.

```mermaid
stateDiagram-v2
    [*] --> Seguro
    Seguro --> Aquecendo: cerca de 3,1 s
    Aquecendo --> Ativo: cerca de 1,1 s
    Ativo --> Seguro: cerca de 1,8 s
```

### 🏆 Ranking e pódio

A cada atualização, o jogo compara a distância dos três jogadores, define o líder e calcula a posição de cada um. O líder ganha uma **coroa** sobre o personagem, e os demais mostram quantos metros faltam para alcançá-lo. Quando o **segundo jogador cruza a linha de chegada**, o placar oficial é exibido com o pódio de campeão, segundo e terceiro lugares, e ele aparece novamente quando o terceiro termina. Depois do placar, o painel oferece **jogar novamente** (largada em 0 m) ou continuar vendo a pista.

### 📟 O que cada controle mostra

O display LCD 16x2 de cada controle tem duas linhas, e a segunda é sempre a mesma, atualizada a cada mensagem de posição recebida do jogo.

| 🎛️ Controle | 1ª linha | 2ª linha |
|---|---|---|
| Potenciômetro | `Giro: 75%  135o` (porcentagem e graus) | `Pos:2o \| 120m` |
| Botão | `BOTAO: LIVRE #10` ou `BOTAO: PRESSION.` (com o contador de cliques) | `Pos:1o \| 160m` |
| Ultrassom | `Dist: 13.0 cm` | `Pos:3o \| 85m` |

### 👀 O jogo na prática

![O painel do jogo rodando no notebook, ao lado dos controles](docs/demo_tela_no_notebook.jpg)

---

## 🧠 Parte Conceitual

### 🤖 Sistemas ciber-físicos

Um **sistema ciber-físico** (CPS) une um computador a processos do mundo físico por meio de sensores e atuadores, formando um **ciclo fechado**. O sensor mede algo no mundo real, o computador interpreta o dado e decide, e o atuador devolve uma resposta ao mundo físico. No Sensor Racers cada controle é um CPS completo, em que o **sensor** é o potenciômetro, o botão ou o ultrassom, o **computador** é o ESP32 e o **atuador** é o display que informa a colocação na corrida.

O ciclo do jogo mostra a ideia de ponta a ponta. O jogador age sobre um sensor, o ESP32 lê o dado e o publica, o painel aplica as regras da corrida e devolve a posição, e o ESP32 a mostra no display, o que influencia a próxima ação do jogador.

### 📨 O protocolo MQTT

O **MQTT** é um protocolo de mensagens leve, criado para dispositivos com pouca memória e redes instáveis, e se baseia no padrão **publicar e assinar** (*publish/subscribe*). Os dispositivos **não conversam diretamente**. Quem envia **publica** uma mensagem em um **tópico**, e um servidor chamado **broker** entrega essa mensagem apenas para quem **assinou** aquele tópico.

A documentação do projeto compara o broker a uma **central de correios**, que desacopla quem envia de quem recebe. Os conceitos que o projeto usa são estes.

| 💡 Conceito | 📖 Explicação | 🏎️ No Sensor Racers |
|---|---|---|
| **Tópico** | Endereço hierárquico da mensagem, com níveis separados por `/` | `sensores/ultrassom/distancia` |
| **Curinga `#`** | Assina todos os tópicos abaixo de um nível | A ponte assina `sensores/#` |
| **Publicador** | Quem envia dados a um tópico | O ESP32 publica as leituras do sensor |
| **Assinante** | Quem recebe os dados de um tópico | O ESP32 assina a posição do próprio jogador |
| **Mensagem retida** (*retain*) | O broker guarda a última mensagem e a entrega a quem assina depois | O status `online` de cada controle |
| **Desacoplamento** | Remetente e destinatário não se conhecem | Um controle pode ser trocado ou reiniciado sem afetar os outros nem o jogo |

### 🏷️ Por que o Mosquitto

O projeto usa o **Eclipse Mosquitto** por ser o padrão de mercado para sistemas embarcados. Ele é de código aberto, extremamente leve (escrito em C), consome pouca memória e roda de forma **100% local e offline**. Isso elimina a dependência de internet e os limites de cota dos brokers em nuvem durante a apresentação, e a documentação registra latência abaixo de 2 ms. O broker roda no mesmo notebook que cria o hotspot Wi-Fi ao qual os três ESP32 se conectam.

### ⭐ As vantagens do MQTT apresentadas pela equipe

Os slides do projeto listam nove vantagens do protocolo. A tabela abaixo as resume e indica como cada uma aparece no sistema.

| 🧩 Vantagem | 📖 Significado | 🏎️ No projeto |
|---|---|---|
| Leveza e baixo consumo | Cabeçalhos mínimos, ideais para microcontroladores | Mensagens de poucos bytes no ESP32 |
| Desacoplamento entre componentes | O broker é o intermediário | Controles e painel nunca se falam diretamente |
| Escalabilidade | Novos assinantes entram sem mudar os publicadores | Novos controles ou telas podem ser adicionados |
| QoS configurável | Níveis de garantia de entrega | Disponível no protocolo, e o firmware usa a entrega padrão |
| Robustez em redes instáveis | Reconexão e sessões | Reconexão automática ao Wi-Fi e ao broker |
| Detecção de falhas com LWT | Testamento enviado quando um cliente cai | Recurso do protocolo, citado como possível evolução |
| Comunicação orientada a eventos | Só trafega o que mudou | O botão publica apenas quando o estado muda |
| Interoperabilidade e ecossistema maduro | Padrão aberto, com bibliotecas em várias linguagens | `PubSubClient` no ESP32 e `mqtt` na ponte |
| Segurança | Autenticação e TLS opcionais | Rede local isolada, e a ampliação fica como evolução |

### 🌐 O navegador e o MQTT

Um navegador não consegue abrir uma conexão TCP direta com um broker MQTT, pois só fala **HTTP e WebSocket**. É por isso que o painel conversa com uma **ponte** na porta 9001, que traduz entre os dois mundos. O WebSocket mantém uma conexão aberta e bidirecional, permitindo que a ponte empurre cada leitura de sensor para o jogo assim que ela chega, sem que o navegador precise perguntar.

### 📏 Do sinal elétrico ao dado útil

Cada sensor exigiu um cuidado diferente para transformar um sinal bruto em informação confiável.

- **Potenciômetro.** O ESP32 lê a tensão por um conversor analógico-digital de **12 bits**, com valores de 0 a 4095. Para reduzir o ruído elétrico, cada medida é a **média de quatro leituras** consecutivas, e o valor vira porcentagem de giro, que o painel converte em ângulo de 0° a 180°.
- **Botão.** Uma chave mecânica gera vários **repiques** ao ser acionada. O firmware aplica um **debounce de 40 ms** para filtrá-los, usa o resistor de **pull-up interno** do ESP32 (o pino fica em nível baixo quando o botão é pressionado) e só publica quando o estado muda.
- **Ultrassom.** O HC-SR04 mede o tempo que um pulso sonoro leva para ir e voltar. O ESP32 dispara um pulso de 10 µs no pino Trig e mede a duração do eco no pino Echo, e a distância sai da **velocidade do som**, com `duração × 0,0343 ÷ 2`, já que o som percorre a ida e a volta. Leituras fora da faixa de 2 a 60 cm são descartadas.

### 🎲 Design do jogo

O jogo usa técnicas clássicas de design. O desafio do botão segue a mecânica **Quick Time Event**, em que o jogador reage a um estímulo no momento certo. A **dificuldade progressiva** reduz tolerâncias e tempos a cada fase. Os **obstáculos** quebram o ritmo e exigem sequências de acertos. E o **risco e recompensa** aparece nas penalidades, que crescem de 5 m a 20 m, e na fase de fogo, em que esperar é parte do desafio.

---

## 🧩 Arquitetura

![Diagrama da arquitetura com os três sistemas ciber-físicos, o Mosquitto e o jogo](docs/diagrama_arquitetura.jpg)

O diagrama do relatório mostra os três jogadores, cada um com um ESP32 que publica e assina, ligados ao Mosquitto, que por sua vez se comunica com o jogo. Na implementação, o jogo chega ao broker por meio da ponte WebSocket.

```mermaid
flowchart LR
    subgraph CPS["Controles ESP32"]
        P["Potenciômetro<br/>GPIO 34"]
        B["Botão fim de curso<br/>GPIO 4"]
        U["Ultrassom HC-SR04<br/>GPIO 5 e 18"]
        D["Displays LCD 16x2"]
    end
    CPS -->|"MQTT na porta 1883"| M["Mosquitto<br/>broker local"]
    M --> PT["Ponte<br/>Node.js"]
    PT -->|"WebSocket na porta 9001"| J["Dashboard do jogo<br/>HTML, CSS e JS"]
    J -->|"posição de cada jogador"| PT
    PT --> M
    M -->|"jogo/corrida/posicao"| D
```

### 🔁 Um ciclo completo, no controle de ultrassom

```mermaid
sequenceDiagram
    participant J as Jogador
    participant E as ESP32 e HC-SR04
    participant M as Mosquitto
    participant P as Ponte
    participant D as Dashboard
    J->>E: posiciona a mão a cerca de 30 cm
    E->>M: publica sensores/ultrassom/distancia
    M->>P: entrega a mensagem
    P->>D: quadro JSON com topic e payload
    D->>D: compara com o alvo e enche a barra de travamento
    D->>P: posição com pos, m e leaderDist
    P->>M: publica jogo/corrida/posicao/ultrassom
    M->>E: entrega a posição
    E->>J: atualiza o display com a colocação
```

Esse mesmo ciclo se repete, de forma independente e simultânea, nos três sistemas.

![Fluxo das mensagens entre os controles, o Mosquitto e o jogo](docs/fluxo_mqtt.jpg)

### 📡 Tópicos MQTT

Cada controle publica nos tópicos do seu sensor e assina o tópico de posição do próprio jogador, e o painel faz o contrário.

| 🎛️ Quem | 🧵 Tópico | 🔄 Papel | 📦 Conteúdo |
|---|---|---|---|
| Potenciômetro | `sensores/potenciometro/porcentagem` | Publica | Giro de 0 a 100 % |
| Potenciômetro | `sensores/potenciometro/valor` | Publica | Valor bruto de 0 a 4095 |
| Potenciômetro | `sensores/potenciometro/status` | Publica | `online`, com *retain* |
| Potenciômetro | `jogo/corrida/posicao/potenciometro` | Assina | Posição do jogador |
| Botão | `sensores/fimdecurso/estado` | Publica | `PRESSIONADO` ou `LIVRE` |
| Botão | `sensores/fimdecurso/cliques` | Publica | Contador de cliques |
| Botão | `sensores/fimdecurso/status` | Publica | `online`, com *retain* |
| Botão | `jogo/corrida/posicao/fimdecurso` | Assina | Posição do jogador |
| Ultrassom | `sensores/ultrassom/distancia` | Publica | Distância em cm |
| Ultrassom | `sensores/ultrassom/status` | Publica | `online`, com *retain* |
| Ultrassom | `jogo/corrida/posicao/ultrassom` | Assina | Posição do jogador |
| Dashboard | `sensores/#` | Assina | Dados dos três sensores |
| Dashboard | `jogo/corrida/posicao/#` | Publica | Posição de cada jogador |

A mensagem de posição é um pequeno JSON, que o ESP32 lê sem biblioteca, procurando as chaves no texto.

```json
{"pos":2,"m":120,"leaderDist":150}
```

Os campos são a **colocação** (`pos`), os **metros percorridos** (`m`) e a **distância do líder** (`leaderDist`).

---

## 🔌 Hardware e Firmware

### 🧱 Ligações

| 🎛️ Controle | 🔩 Componente | 📍 Pino do ESP32 | 📝 Observação |
|---|---|---|---|
| Todos | Display LCD 16x2 com módulo I2C | SDA no GPIO 21 e SCL no GPIO 22 | Endereço I2C `0x27` |
| Potenciômetro | Potenciômetro | GPIO 34 | Entrada analógica de 12 bits |
| Botão | Chave fim de curso | GPIO 4 | Terminal COM no GND e NO no GPIO, com `INPUT_PULLUP` |
| Ultrassom | HC-SR04 | Trig no GPIO 5 e Echo no GPIO 18 | O Echo do módulo clássico trabalha em 5 V, e um divisor de tensão protege o pino do ESP32 |

Os controles foram montados em pequenas **caixas de madeira** com encaixes, cada uma com o display na face frontal.

### 🚦 Sequência de inicialização

Os três ESP32 seguem a mesma sequência ao serem ligados.

1. Inicializam o display LCD e exibem a mensagem de inicialização.
2. Conectam-se à rede Wi-Fi local, que é o hotspot do notebook onde roda o broker, e mostram o IP obtido.
3. Conectam-se ao broker Mosquitto na porta 1883, cada um com um **identificador próprio**.
4. Publicam `online` no tópico de status do sistema, com a flag **retain**, para que qualquer assinante que entre depois ainda receba o último estado.
5. Assinam o tópico de posição da corrida correspondente ao seu jogador.

No laço principal, o ESP32 verifica continuamente a conexão com o Wi-Fi e com o broker. Se alguma cair, ele **reconecta sozinho e reassina os tópicos**, sem intervenção do usuário.

```cpp
void loop() {
  if (WiFi.status() != WL_CONNECTED) setupWiFi();   // reconecta ao Wi-Fi
  if (!mqtt.connected()) reconnectMQTT();           // reconecta ao broker e reassina
  mqtt.loop();                                      // processa as mensagens recebidas
  // ... leitura do sensor e publicação ...
}
```

### 🎛️ O firmware de cada controle

**Potenciômetro.** Lê o ADC quatro vezes, tira a média e publica o valor bruto e a porcentagem a cada 100 ms.

```cpp
int raw = 0;
for (int i = 0; i < 4; i++) {
  raw += analogRead(PIN_POT);                       // quatro leituras para reduzir ruído
  delay(1);
}
raw /= 4;
float pct = (raw / 4095.0) * 100.0;                 // 12 bits, de 0 a 4095
mqtt.publish(TOPIC_PORCENTAGEM, pPct);
mqtt.publish(TOPIC_VALOR, pRaw);
```

**Botão.** É orientado a eventos. Só publica quando o estado muda, e só depois de passar o tempo de debounce.

```cpp
int reading = digitalRead(PIN_SWITCH);
if (reading != lastState) {
  if ((millis() - lastDebounceTime) > DEBOUNCE_DELAY) {   // 40 ms
    lastDebounceTime = millis();
    lastState = reading;
    bool pressionado = (reading == LOW);                  // pull-up: LOW significa pressionado
    if (pressionado) {
      clickCount++;
      mqtt.publish(TOPIC_ESTADO, "PRESSIONADO");
      // publica também o contador de cliques
    } else {
      mqtt.publish(TOPIC_ESTADO, "LIVRE");
    }
  }
}
```

**Ultrassom.** Dispara o pulso, mede o eco, calcula a distância e só publica leituras válidas, entre 2 e 60 cm, a cada 150 ms.

```cpp
float lerDistanciaCM() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);                            // pulso de 10 microssegundos
  digitalWrite(PIN_TRIG, LOW);
  long duracao = pulseIn(PIN_ECHO, HIGH, 25000);    // tempo do eco, com timeout
  if (duracao == 0) return -1.0;
  return (duracao * 0.0343) / 2.0;                  // velocidade do som, ida e volta
}

if (dist >= 2.0 && dist <= 60.0) {                  // descarta leituras fora da faixa
  ultimaDist = dist;
  mqtt.publish(TOPIC_DISTANCIA, payload);
}
```

**Receber a posição.** O callback copia a mensagem para um buffer e extrai `pos` e `m` com `strstr` e `atoi`, sem biblioteca de JSON, o que mantém o firmware pequeno.

```cpp
char* posPtr = strstr(msg, "\"pos\":");
if (posPtr) rankingPos = atoi(posPtr + 6);
char* mPtr = strstr(msg, "\"m\":");
if (mPtr) corridaMetros = atoi(mPtr + 4);
atualizarDisplay(ultimaDist);
```

### 🛡️ Robustez

| 🛡️ Técnica | 📖 O que resolve |
|---|---|
| Reconexão automática ao Wi-Fi e ao broker, com reassinatura dos tópicos | Queda de rede durante a partida |
| Média de leituras no potenciômetro | Ruído elétrico |
| Debounce de 40 ms no botão | Repiques da chave mecânica |
| Descarte de leituras fora de 2 a 60 cm no ultrassom | Leituras inválidas sem objeto à frente |
| Mensagem de status `online` retida | O painel saber quais controles estão conectados |
| Operação local e offline | Independência de internet |

---

## 🌉 Ponte WebSocket e MQTT

O painel não usa uma biblioteca MQTT. Ele abre um **WebSocket** em `ws://<endereço da página>:9001` (ou `127.0.0.1` quando a página é aberta como arquivo) e troca mensagens JSON no formato `{ "topic": "...", "payload": "..." }`. A pasta `ponte/` traz uma **ponte de referência** em Node.js que implementa esse contrato e liga o WebSocket ao Mosquitto.

```text
 ESP32 ──MQTT──► Mosquitto ──► ponte ──WebSocket──► dashboard     (assina sensores/#)
 ESP32 ◄──MQTT── Mosquitto ◄── ponte ◄──WebSocket── dashboard     (publica jogo/corrida/posicao/#)
```

```javascript
const broker = mqtt.connect(MQTT_URL, { clientId: 'ponte-sensor-racers' });
const wss = new WebSocketServer({ port: WS_PORT });

broker.on('connect', () => broker.subscribe('sensores/#'));

// MQTT para WebSocket
broker.on('message', (topic, payload) => {
  const mensagem = JSON.stringify({ topic, payload: payload.toString() });
  for (const cliente of wss.clients) {
    if (cliente.readyState === WebSocket.OPEN) cliente.send(mensagem);
  }
});

// WebSocket para MQTT, aceitando apenas as posições da corrida
wss.on('connection', (socket) => {
  socket.on('message', (bruto) => {
    const { topic, payload } = JSON.parse(bruto.toString());
    if (typeof topic === 'string' && topic.startsWith('jogo/corrida/posicao/')) {
      broker.publish(topic, String(payload));
    }
  });
});
```

Duas decisões de projeto merecem destaque. A ponte **só repassa para o MQTT os tópicos de posição**, de modo que o painel não consegue publicar dados falsos de sensores. E ela **ignora mensagens inválidas** sem cair, o que mantém o jogo estável mesmo com ruído na conexão.

---

## 💻 Dashboard do Jogo

O painel é uma aplicação de página única em **HTML, CSS e JavaScript puros**, feita para ocupar **uma tela inteira** (ocupa 100% da largura e da altura da janela e não rola), o que a torna ideal para projetor ou monitor grande. Ela é dividida em três colunas, uma por jogador, e cada coluna tem cor e personagem próprios.

| 🎨 Raia | 🤖 Personagem | 🎛️ Sensor |
|---|---|---|
| Verde | Robô blindado com botão vermelho | Botão (Quick Time Event) |
| Rosa | Robô de circuito com o sensor HC-SR04 | Ultrassom (sonar) |
| Ciano | Robô com um cofre de knob | Potenciômetro (meia volta) |

### 🧱 O que existe na tela

- **Barra de status** fixa no topo, com um indicador que fica **verde** quando a ponte está conectada ("SENSORES: Conectado (Ao Vivo)"), **amarelo** enquanto conecta e **vermelho** quando desconectada, além de um botão para reconectar.
- **Pista vertical** de cada jogador, que mostra os 150 m da fase atual em escala, com régua de 25 em 25 m, linha de largada, portal de mudança de fase, obstáculos e cenário próprio.
- **Personagem** com um balão que mostra os metros percorridos, e a **coroa** para quem lidera.
- **Caixa de desafio**, com o QTE do botão, o sonar do ultrassom ou o semicírculo do potenciômetro.
- **Tela de transição** a cada fase e o **placar oficial** com o pódio.

### ⚙️ Como o painel decide

Os dados dos sensores chegam como mensagens, e o jogo as converte em ações.

| 📥 Mensagem recebida | ⚙️ Ação no jogo |
|---|---|
| `sensores/fimdecurso/estado` com `PRESSIONADO` | Registra um aperto de botão e confere se a bolinha estava na zona |
| `sensores/ultrassom/distancia` | Move o marcador do sonar, aceitando de 2 a 50 cm |
| `sensores/potenciometro/porcentagem` | Converte a porcentagem em ângulo (`pct ÷ 100 × 180`) |
| `sensores/potenciometro/valor` | Converte o valor bruto em ângulo (`raw ÷ 4095 × 180`) |

A cada segundo no máximo, o painel envia de volta a posição de cada jogador, ordenada pela distância percorrida, e a ponte a publica nos tópicos `jogo/corrida/posicao/...`. Se a conexão cair, o painel tenta reconectar sozinho a cada 2 s.

---

## ✅ Conferências Realizadas

O sistema foi testado de ponta a ponta durante a escrita deste README, com o **dashboard real** carregado em um navegador simulado (jsdom), a **ponte** e o **Mosquitto 2.0.18** em execução, e os três ESP32 representados por mensagens publicadas com `mosquitto_pub`. Os firmwares foram lidos e revisados, mas não compilados nem gravados em placas, porque não havia hardware disponível. Essas conferências não fazem parte do repositório.

| 🔍 O que foi conferido | 📋 Resultado |
|---|---|
| Ponte, do MQTT para o WebSocket | Os tópicos de sensores chegam ao painel como `{topic, payload}`, e tópicos de fora de `sensores/#` não são repassados |
| Ponte, do WebSocket para o MQTT | A posição publicada pelo painel chega ao broker, e uma tentativa de publicar em `sensores/...` é ignorada |
| Mensagem inválida na ponte | É descartada com um aviso, sem derrubar a ponte |
| Conexão do painel | O indicador muda para "SENSORES: Conectado (Ao Vivo)" |
| Ultrassom ao longo da pista | A trilha foi 0, 20, 40, **45** (parou no obstáculo), 65 (depois de 2 acertos), 85, **105**, 125, 145 e 165 m, entrando na **fase 2, Pântano de Lama**, em 8,3 s |
| Botão | O acerto soma 15 m e o erro recua 5 m na fase 1, e no obstáculo de 45 m os erros reiniciam a sequência |
| Potenciômetro | Partindo de 90° para um alvo de 35°, o acerto leva de 0 a 15 m |
| Posição devolvida aos controles | O painel publicou 66 mensagens no formato `{"pos":1,"m":165,"leaderDist":165}` |
| Pódio | A função `testarPlacar()` abriu o placar com "2 corredores cruzaram 750 m" e a ordem dos três |
| `lib/paho-mqtt.min.js` | O arquivo citado no HTML não existe, e o jogo funciona normalmente sem ele |

---

## 📁 Estrutura do Repositório

```text
Sensor_Racers/
├── ESP32/
│   ├── ESP_Potenciometro/
│   │   └── ESP_Potenciometro.ino      # Controle de potenciômetro, publica a cada 100 ms
│   ├── ESP_FimDeCurso/
│   │   └── ESP_FimDeCurso.ino         # Controle de botão, publica a cada evento
│   └── ESP_Ultrassom/
│       └── ESP_Ultrassom.ino          # Controle de ultrassom, publica a cada 150 ms
├── jogo/
│   ├── index.html                     # Estrutura do painel de três raias
│   ├── script.js                      # Regras, fases, desafios, ranking e comunicação
│   └── style.css                      # Visual, cenários e animações
├── ponte/
│   ├── ponte.js                       # Ponte WebSocket e MQTT de referência
│   ├── package.json                   # Dependências da ponte
│   └── mosquitto.conf                 # Configuração mínima do broker
├── docs/                              # Imagens do projeto usadas neste README
└── README.md
```

---

## 🚀 Como Executar

### 🧰 O que você precisa

- Três placas **ESP32**, cada uma com seu display LCD 16x2 I2C e seu sensor (potenciômetro, botão fim de curso e HC-SR04).
- Um **notebook** que cria um hotspot Wi-Fi e roda o broker, a ponte e o painel.
- **Arduino IDE** com suporte ao ESP32 e as bibliotecas `PubSubClient` e `LiquidCrystal_I2C`.
- **Eclipse Mosquitto** e **Node.js** instalados no notebook.

### 1️⃣ Rede e broker

Ative o **hotspot** do notebook, cujo endereço padrão no Windows é `192.168.137.1`, que é o endereço configurado nos sketches como endereço do broker. Em seguida, inicie o Mosquitto com a configuração da pasta `ponte/`, que libera a porta 1883 para os controles.

```bash
mosquitto -c ponte/mosquitto.conf -v
```

### 2️⃣ Ponte

```bash
cd ponte
npm install
npm start
```

A ponte conecta ao broker em `mqtt://127.0.0.1:1883` e abre o WebSocket na porta 9001. As variáveis `MQTT_URL` e `WS_PORT` permitem trocar esses valores.

### 3️⃣ Firmware dos controles

Abra cada `.ino` na Arduino IDE, informe o nome e a senha do seu hotspot nas constantes `WIFI_SSID` e `WIFI_PASSWORD` no início do sketch e grave na placa correspondente. **Não envie essas credenciais ao GitHub.** Uma boa prática é guardá-las em um arquivo `secrets.h` listado no `.gitignore`.

Ao ligar, cada controle mostra o IP recebido e a mensagem `MQTT Conectado!` no display.

### 4️⃣ Painel do jogo

Abra o arquivo `jogo/index.html` no navegador e coloque a janela em **tela cheia** (`F11`). Quando a barra superior indicar **"SENSORES: Conectado (Ao Vivo)"**, a corrida está pronta. A página também funciona se for servida por HTTP, e nesse caso o endereço da ponte é o do próprio servidor.

---

## 🧪 Testando Sem Hardware

O painel pode ser jogado **sem nenhum ESP32**, o que é útil para testar regras e para demonstrações.

| 🎛️ Controle | ⌨️ Como jogar sem o sensor |
|---|---|
| Botão | Tecla `Espaço` ou clique no quadrado verde |
| Ultrassom | Mouse no controle deslizante, ou teclas `W` e `S` (2 cm por toque, de 2 a 50 cm) |
| Potenciômetro | Arrastar o ponteiro com o mouse, ou setas `←` e `→` (4° por toque) |

Também é possível **simular os sensores** publicando mensagens MQTT com o `mosquitto_pub`, que funciona como se fosse um ESP32.

```bash
# Aperta o botão
mosquitto_pub -t sensores/fimdecurso/estado -m PRESSIONADO

# Posiciona a mão a 30 cm do sensor
mosquitto_pub -t sensores/ultrassom/distancia -m 30.0

# Gira o potenciômetro a 41 %, o que corresponde a cerca de 74 graus
mosquitto_pub -t sensores/potenciometro/porcentagem -m 41.0
```

E para acompanhar o que o painel devolve aos controles, basta assinar os tópicos de posição.

```bash
mosquitto_sub -t "jogo/corrida/posicao/#" -v
```

Para ver o pódio sem correr a pista inteira, abra o console do navegador (`F12`) e execute `testarPlacar()`, que leva dois jogadores à chegada e abre o placar oficial.

---

## 🩺 Solução de Problemas

| 🚨 Sintoma | 🔎 Causa provável | 🛠️ O que fazer |
|---|---|---|
| A barra do painel fica vermelha, "Desconectado" | A ponte não está em execução | Inicie a ponte e use o botão **Reconectar** |
| O painel conecta, mas o jogo não responde ao controle | O ESP32 não chegou ao broker | Confira o hotspot, o IP do broker nos sketches e o firewall do notebook para a porta 1883 |
| O display do controle mostra "Tentando..." | O broker não está acessível | Inicie o Mosquitto com a configuração da pasta `ponte/` |
| O Mosquitto recusa conexões de outros dispositivos | Versão 2 do Mosquitto só aceita conexões locais por padrão | Use o `mosquitto.conf` da pasta `ponte/`, que libera a porta 1883 |
| A posição no display não muda | O painel não está publicando a posição | Verifique se a ponte está ativa e assine `jogo/corrida/posicao/#` |
| O console mostra erro ao carregar `lib/paho-mqtt.min.js` | A tag de script aponta para um arquivo que não existe | Pode ser ignorado, pois o jogo não usa essa biblioteca |
| A página não preenche a janela corretamente | O painel foi feito para tela cheia e não usa layout responsivo | Use `F11` e, se possível, um monitor ou projetor de tela grande |

---

## 🔮 Próximos Passos

Algumas ideias para evoluir o projeto, a partir do que a documentação e os slides já apontam.

- **Last Will and Testament.** Configurar o testamento MQTT na conexão de cada ESP32 para que o broker publique `offline` automaticamente quando um controle cair, permitindo ao painel mostrar quem desconectou.
- **QoS 1 para as posições.** Garantir a entrega da colocação, hoje enviada com a qualidade de serviço padrão.
- **Autenticação e TLS.** Habilitar usuário e senha no Mosquitto e, se a rede deixar de ser local, criptografar a comunicação.
- **Configuração fora do código.** Mover as credenciais de Wi-Fi para um arquivo `secrets.h`, sem versionamento.
- **Mais jogadores e salas.** Aproveitar a escalabilidade do MQTT para aceitar mais controles ou partidas simultâneas.
- **Dificuldade ajustável.** Expor tolerâncias, tempos e penalidades em um arquivo de configuração.

---

## ⏳ Evolução do Projeto

| 📅 Data | 🚩 Marco |
|---|---|
| 05/12/2026 | Primeiro commit e adição dos códigos, com os três firmwares em `ESP32/` e o jogo em um único arquivo HTML de mais de 4.200 linhas |
| 07/12/2026 | Reorganização do código, com o jogo dividido em `index.html`, `script.js` e `style.css` dentro de `jogo/` |

O projeto foi acompanhado por uma **documentação técnica de 11 páginas**, por **12 slides** de apresentação e por um **vídeo de demonstração** de cerca de 4 minutos, que mostra os três controles em funcionamento junto ao painel.

---

## 👥 Equipe

O Sensor Racers foi desenvolvido em equipe como trabalho final da disciplina de Conectividade, e cada integrante contribuiu para que os três controles, o broker e o painel funcionassem juntos.

<div align="center">

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/ViniNovack">
        <img src="https://github.com/ViniNovack.png" width="100px" style="border-radius: 50%;" alt="ViniNovack"/>
        <br/>
        <sub><b>Vinícius Jimenez Novack</b></sub>
      </a>
      <br/>
      <a href="https://github.com/ViniNovack">
        <img src="https://img.shields.io/badge/ViniNovack-181717?style=flat-square&logo=github&logoColor=white"/>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/carolinacassaro">
        <img src="https://github.com/carolinacassaro.png" width="100px" style="border-radius: 50%;" alt="carolinacassaro"/>
        <br/>
        <sub><b>Carolina Faria Cassaro</b></sub>
      </a>
      <br/>
      <a href="https://github.com/carolinacassaro">
        <img src="https://img.shields.io/badge/carolinacassaro-181717?style=flat-square&logo=github&logoColor=white"/>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Guilherme-Bettio">
        <img src="https://github.com/Guilherme-Bettio.png" width="100px" style="border-radius: 50%;" alt="Guilherme-Bettio"/>
        <br/>
        <sub><b>Guilherme Landolfi Bettio</b></sub>
      </a>
      <br/>
      <a href="https://github.com/Guilherme-Bettio">
        <img src="https://img.shields.io/badge/Guilherme--Bettio-181717?style=flat-square&logo=github&logoColor=white"/>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Gabriel-Kulik">
        <img src="https://github.com/Gabriel-Kulik.png" width="100px" style="border-radius: 50%;" alt="Gabriel-Kulik"/>
        <br/>
        <sub><b>Gabriel Kulik</b></sub>
      </a>
      <br/>
      <a href="https://github.com/Gabriel-Kulik">
        <img src="https://img.shields.io/badge/Gabriel--Kulik-181717?style=flat-square&logo=github&logoColor=white"/>
      </a>
    </td>
  </tr>
</table>

*Feito com muita dedicação ⚙️*

</div>
