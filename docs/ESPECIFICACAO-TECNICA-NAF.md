# Universidade Christus

# ESPECIFICAÇÃO TÉCNICA

## DESENVOLVIMENTO DE APLICAÇÕES DE FRAMEWORKS WEB

### CALCULADORA TRIBUTÁRIA NAF

### PROJETO COMPLETO — ITENS OBRIGATÓRIOS E OPCIONAIS

| Campo | Descrição |
|---|---|
| Documento | Documento de Especificação Técnica |
| Versão | 1.0.0 |
| Período | 2026.2 |
| Equipe | Licya Oliveira |
| Professor | Prof. Me. Maurício Moreira Neto |
| Repositório | https://github.com/licyafreoli/Calculadora-Tributaria-NAF |

Fortaleza, 15 de dezembro de 2026.

---

## Sumário

- 1. Identificação do Projeto
  - 1.1 Dados Gerais
  - 1.2 Equipe
  - 1.3 Histórico de Versões
- 2. Descrição do Problema
  - 2.1 Contexto e Motivação
  - 2.2 Objetivos
  - 2.3 Escopo do Sistema
  - 2.4 Público-Alvo e Atores
  - 2.5 Glossário
- 3. Requisitos
  - 3.1 Requisitos Funcionais
  - 3.2 Requisitos Não Funcionais
  - 3.3 Regras de Negócio
  - 3.4 Restrições e Premissas
- 4. Proposta de Solução
  - 4.1 Visão Geral
  - 4.2 Arquitetura
  - 4.3 Tecnologias e Ferramentas
  - 4.4 Estrutura do Projeto
  - 4.5 Modelo de Dados
  - 4.6 Interfaces do Usuário e Fluxo de Navegação
  - 4.7 Componentes e Rastreabilidade
- 5. Implementação
  - 5.1 Decisões Técnicas
  - 5.2 Regras de Cálculo e Algoritmos
  - 5.3 Padrões de Código e Convenções
  - 5.4 Instalação e Execução
- 6. Testes e Validação
  - 6.1 Estratégia
  - 6.2 Casos de Teste
  - 6.3 Evidências
- 7. Lista de Atividades
- 8. Dificuldades e Limitações
  - 8.1 Dificuldades
  - 8.2 Limitações e Trabalhos Futuros
- 9. Conclusão
- 10. Referências
- Apêndice A — Documentação da API (resumo)

---

## 1. Identificação do Projeto

### 1.1 Dados Gerais

| Campo | Descrição |
|---|---|
| Projeto | Calculadora Tributária NAF — comparativo Pessoa Física (PF) × Pessoa Jurídica (PJ) |
| Disciplina | Desenvolvimento de Aplicações com Frameworks Web |
| Instituição | Universidade Christus |
| Professor | Prof. Me. Maurício Moreira Neto |
| Período | 2026.2 (Trabalho NP2) |
| Versão do documento | 1.0.0 |
| Data | 15/12/2026 |
| Repositório | https://github.com/licyafreoli/Calculadora-Tributaria-NAF (branch `feat/licya-projeto-completo`) |
| Aplicação local | http://localhost:5173 |
| API local | http://localhost:3000 |
| Documentação interativa da API | http://localhost:3000/docs (Swagger UI) e http://localhost:3000/openapi.json (contrato OpenAPI, 15 operações) |

A Calculadora Tributária NAF é uma aplicação web full-stack desenvolvida para o Núcleo de Apoio Contábil e Fiscal (NAF) da Universidade Christus. O sistema automatiza a simulação e a análise de vantagem tributária para prestadores de serviços autônomos — Psicologia, Arquitetura, Advocacia, Medicina e Odontologia — comparando os cenários de atuação como Pessoa Física (IRPF/Livro Caixa) e como Pessoa Jurídica (Simples Nacional, com Fator R quando aplicável), com base nas regras fiscais do ano-calendário de 2026.

Nesta sprint (2026.2), a aplicação foi dividida em front-end e back-end independentes, o cálculo tributário passou a ser executado exclusivamente no servidor, profissões e parâmetros tributários passaram a ser servidos a partir do banco de dados, e foram entregues os itens obrigatórios da seção 2.5 do edital e os itens opcionais da seção 2.6: documentação interativa Swagger/OpenAPI, testes automatizados de back-end e de front-end, envio de e-mail pelo back-end e configuração de publicação em nuvem com deploy automático.

### 1.2 Equipe

| Nome | Matrícula | Papel/Função | Contato |
|---|---|---|---|
| Licya Oliveira | A confirmar | Projeto completo: front-end (React/Tailwind, tema azul claro/escuro), back-end (API REST, cálculo PF/PJ, Fator R), validação e tratamento de erros, documentação da API (Swagger/OpenAPI), testes automatizados, e-mail pelo back-end e deploy em nuvem | A confirmar |

Registra-se ainda que a base herdada do período anterior (2026.1) — infraestrutura Docker, primeira versão do back-end Express/Prisma com autenticação JWT, integração inicial front × back e a especificação técnica anterior — foi desenvolvida por **Alisson Almeida de Oliveira**, sobre a qual a sprint atual foi construída.

### 1.3 Histórico de Versões

| Versão | Data | Autor(es) | Descrição |
|---|---|---|---|
| 1.0.0 | 15/12/2026 | Licya Oliveira | Versão completa individual: refatoração do Prisma e seed, tratamento padronizado de erros, filtros e paginação do histórico, envio de e-mail pelo back-end, configuração de deploy em nuvem com deploy automático e documentação consolidada do projeto e da API. |

---

## 2. Descrição do Problema

### 2.1 Contexto e Motivação

Prestadores de serviços autônomos atendidos pelo NAF frequentemente têm dúvida sobre qual forma de atuação é tributariamente mais vantajosa: permanecer como Pessoa Física, recolhendo IRPF e contribuição previdenciária sobre a renda, ou constituir Pessoa Jurídica e recolher pelo Simples Nacional. A resposta depende da profissão, do faturamento, dos custos, da folha de pagamento/pró-labore e de regras específicas, como o Fator R, que define o anexo do Simples Nacional (III ou V) para determinadas atividades.

O cálculo manual é trabalhoso e sujeito a erros, pois envolve tabelas progressivas do IRPF, alíquotas efetivas do Simples Nacional por faixa de receita acumulada, contribuições previdenciárias, o redutor mensal do IRPF previsto na Lei nº 15.270/2025 e as alíquotas de transição da CBS/IBS previstas na Lei Complementar nº 214/2025. Além disso, as tabelas e alíquotas mudam a cada ano-calendário, o que exige que os parâmetros sejam atualizáveis sem alteração de código.

A Calculadora Tributária NAF resolve esse problema oferecendo uma simulação rápida, transparente e reproduzível: o usuário informa profissão, renda mensal, custos e, quando aplicável, folha/pró-labore; o servidor executa o cálculo completo, salva a simulação no histórico da conta e devolve o comparativo PF × PJ acompanhado da memória de cálculo (base e alíquota de cada tributo), que também pode ser exportada em PDF e enviada por e-mail.

### 2.2 Objetivos

**Objetivo geral:** desenvolver uma aplicação web full-stack que simule e compare, com as regras fiscais de 2026, a carga tributária mensal de prestadores de serviços como PF e como PJ, indicando a opção mais vantajosa e a economia estimada.

**Objetivos específicos:**

1. Separar a aplicação em front-end (React) e back-end (API REST em Node.js/Express), com o cálculo executado exclusivamente no servidor.
2. Servir profissões e parâmetros tributários a partir do banco de dados (PostgreSQL/Prisma), de forma que a atualização de uma alíquota exija apenas atualização no banco, sem mudança de código.
3. Implementar o cálculo completo: IRPF com redutor mensal (Lei nº 15.270/2025), contribuição previdenciária, Simples Nacional com Fator R (previsão mensal e histórico real de 12 meses) e transição CBS/IBS (LC nº 214/2025).
4. Validar rigorosamente as entradas e padronizar todas as respostas de erro da API.
5. Permitir o histórico autenticado de simulações (listar, consultar, filtrar, paginar e excluir), a exportação em CSV e o PDF comparativo com gráfico e memória de cálculo.
6. Documentar a API de forma interativa (Swagger/OpenAPI) e nos READMEs do repositório.
7. Garantir qualidade por testes automatizados de back-end e de front-end e por integração contínua.
8. Entregar os itens opcionais: envio de e-mail pelo back-end e publicação em nuvem com deploy automático.

### 2.3 Escopo do Sistema

**Dentro do escopo:**

- Cadastro e autenticação de usuários com JWT.
- Catálogo de profissões atendidas (Psicologia, Arquitetura, Advocacia, Medicina e Odontologia), indicando quais utilizam o Fator R.
- Parâmetros tributários por ano (2026 cadastrado), servidos pela API a partir do banco.
- Simulação comparativa PF × PJ calculada e persistida no servidor, com memória de cálculo e ponto de equilíbrio.
- Histórico autenticado com filtros por profissão e período, paginação, detalhe, exclusão e exportação em CSV.
- PDF comparativo com gráfico PF × PJ, memória de cálculo, cabeçalho do NAF/Universidade Christus, data/hora de emissão e aviso de estimativas.
- Páginas públicas de FAQ e Sobre (com contato do NAF), tema claro/escuro e interfaces responsivas e acessíveis.
- Envio do comparativo e de mensagens de contato do NAF por e-mail a partir do back-end.
- Documentação interativa da API (Swagger UI/OpenAPI), testes automatizados e configuração de deploy em nuvem.

**Fora do escopo:**

- Emissão de guias de recolhimento (DARF/DAS) ou integração com sistemas da Receita Federal.
- Contabilidade completa da empresa (escrituração, folha de pagamento real, obrigações acessórias).
- Simulações para faturamento mensal acima de R$ 15.000,00 ou receita acumulada de 12 meses acima de R$ 3.600.000,00 (sublimite do ISS), recusadas com explicação.
- Empresas em início de atividade sem receita nos 12 meses anteriores, no modo de histórico real do Fator R.
- A simulação não substitui orientação contábil profissional, conforme aviso exibido no PDF e na interface.

### 2.4 Público-Alvo e Atores

| Ator | Descrição | Principais ações no sistema |
|---|---|---|
| Prestador de serviços (usuário) | Profissional autônomo atendido pelo NAF (psicólogo, arquiteto, advogado, médico ou dentista) | Cadastra-se, faz login, realiza simulações PF × PJ, consulta e exclui o histórico, exporta CSV/PDF, recebe o comparativo por e-mail |
| Visitante | Pessoa sem conta que acessa as páginas públicas | Consulta a página inicial, o FAQ e a página Sobre; envia mensagem de contato ao NAF |
| Equipe do NAF / administrador | Responsável pelo atendimento e pela manutenção dos parâmetros | Recebe as mensagens de contato por e-mail; atualiza profissões e parâmetros tributários no banco de dados |
| Sistema (API) | Back-end Node.js/Express | Valida entradas, executa os cálculos, persiste simulações, envia e-mails e responde em formato padronizado |

### 2.5 Glossário

| Termo | Significado |
|---|---|
| NAF | Núcleo de Apoio Contábil e Fiscal da Universidade Christus |
| PF | Pessoa Física — atuação como autônomo, com IRPF e Livro Caixa |
| PJ | Pessoa Jurídica — atuação por empresa optante pelo Simples Nacional |
| Fator R | Razão entre a folha de salários/pró-labore acumulada em 12 meses (FS12) e a receita bruta acumulada em 12 meses (RBT12); igual ou superior a 28% enquadra a atividade no Anexo III do Simples Nacional, abaixo disso, no Anexo V |
| Simples Nacional | Regime tributário simplificado para micro e pequenas empresas (LC nº 123/2006), com alíquota efetiva calculada por faixa de receita |
| IRPF | Imposto de Renda da Pessoa Física |
| CBS / IBS | Contribuição sobre Bens e Serviços e Imposto sobre Bens e Serviços, tributos da reforma tributária (LC nº 214/2025) em fase de transição |
| API | Interface de programação de aplicações; neste projeto, a API REST do back-end |
| JWT | JSON Web Token, padrão de token usado na autenticação das rotas protegidas |
| PR | Pull Request — proposta de integração de código revisada antes do merge |
| Swagger/OpenAPI | Especificação e interface interativa de documentação da API |
| Seed | Script de carga inicial que popula o banco com profissões e parâmetros de 2026 |
| Migração | Alteração versionada da estrutura do banco de dados, aplicada pelo Prisma |
| Memória de cálculo | Detalhamento do cálculo com base, alíquota, dedução e valor de cada tributo |

---

## 3. Requisitos

### 3.1 Requisitos Funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Cadastrar usuário com nome, e-mail e senha (senha armazenada com hash e nunca retornada) | Alta |
| RF02 | Autenticar usuário e emitir JWT válido por 1 dia; rotas de simulação exigem o token | Alta |
| RF03 | Listar as profissões ativas do catálogo, indicando para cada uma se utiliza o Fator R (`GET /api/profissoes`) | Alta |
| RF04 | Retornar os parâmetros tributários do ano informado — faixas, alíquotas, redutor do IRPF, previdência e CBS/IBS (`GET /api/parametros?ano=`) | Alta |
| RF05 | Calcular no servidor a simulação PF × PJ (Fator R, redutor do IRPF, previdência e CBS/IBS), salvar e retornar o comparativo com memória de cálculo e ponto de equilíbrio (`POST /api/simulacoes`) | Alta |
| RF06 | Listar as simulações salvas da conta autenticada, mais recentes primeiro (`GET /api/simulacoes`) | Alta |
| RF07 | Filtrar o histórico por profissão e período e paginar os resultados, com total no cabeçalho `X-Total-Count` | Média |
| RF08 | Consultar o detalhe de uma simulação salva, com a memória original (`GET /api/simulacoes/:id`) | Alta |
| RF09 | Excluir permanentemente uma simulação da própria conta (`DELETE /api/simulacoes/:id`) | Alta |
| RF10 | Gerar o PDF comparativo com gráfico PF × PJ, memória de cálculo, cabeçalho NAF/Universidade Christus, data/hora de emissão e aviso de estimativas | Alta |
| RF11 | Exportar o histórico de simulações em CSV | Média |
| RF12 | Exibir páginas públicas de FAQ e Sobre, com contato do NAF | Média |
| RF13 | Alternar e lembrar o tema claro/escuro da interface | Baixa |
| RF14 | Enviar o comparativo salvo por e-mail a partir do back-end (`POST /api/simulacoes/:id/email`) | Média |
| RF15 | Enviar mensagem de contato ao NAF pelo back-end (`POST /api/contato`) | Média |
| RF16 | Responder `GET /health` com status 200 para verificação de disponibilidade | Alta |
| RF17 | Prever o Fator R por cenário mensal e calculá-lo pelo histórico real de 12 meses | Alta |
| RF18 | Documentar interativamente a API em `/docs` (Swagger UI) e `/openapi.json` | Média |

### 3.2 Requisitos Não Funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RNF01 | Acessibilidade das telas com auditoria Lighthouse de pontuação mínima 90 registrada no relatório técnico | Alta |
| RNF02 | Interfaces responsivas, utilizáveis em telas móveis e de computador | Alta |
| RNF03 | Segurança: autenticação JWT nas rotas protegidas, senhas com hash (bcrypt), segredos apenas em variáveis de ambiente e `.env` fora do controle de versão | Alta |
| RNF04 | Todas as respostas de erro da API no mesmo formato `{ "error": "mensagem" }`, com status HTTP adequado (400, 401, 404, 413, 500, 503) e sem vazar detalhes internos | Alta |
| RNF05 | Regras de cálculo exclusivamente no back-end; o front-end apenas envia dados e exibe o resultado retornado | Alta |
| RNF06 | Parâmetros tributários e profissões mantidos no banco de dados; alterar uma alíquota não exige alteração de código | Alta |
| RNF07 | Testes automatizados: back-end com Jest + Supertest (mínimo de 8) e front-end com React Testing Library (mínimo de 8), executados em integração contínua a cada atualização da branch principal | Média |
| RNF08 | Configuração de publicação em nuvem (front-end, back-end e banco) com deploy automático a cada atualização do repositório | Média |
| RNF09 | Execução completa do ecossistema com um único comando via Docker Compose, com migrations e seed aplicados na inicialização | Alta |
| RNF10 | CORS habilitado para o acesso do front-end; porta e conexão do banco lidas de variáveis de ambiente | Alta |
| RNF11 | Código organizado em rotas, controllers e regras de negócio (services) em arquivos distintos | Média |

### 3.3 Regras de Negócio

| ID | Regra |
|---|---|
| RN01 | A renda mensal deve ser maior que zero e de no máximo R$ 15.000,00 (limite do ano nos parâmetros); valores fora disso são rejeitados com status 400 e mensagem descritiva. Ver a limitação registrada na seção 8.2 sobre a renda exatamente igual a zero. |
| RN02 | Custos mensais negativos, ou valores monetários com mais de duas casas decimais, são rejeitados com 400. |
| RN03 | Profissão inexistente ou inativa no catálogo é rejeitada com 400 ("Profissão não disponível no catálogo."). |
| RN04 | Para profissões que utilizam o Fator R, a folha mensal/pró-labore é obrigatória (informar 0 quando não houver); a ausência é rejeitada com 400. O pró-labore não pode exceder a folha total informada. |
| RN05 | Fator R = FS12 / RBT12. Resultado igual ou superior a 28% seleciona o Anexo III do Simples Nacional; abaixo disso, o Anexo V. A comparação é feita em centavos inteiros, sem arredondar o percentual antes da escolha do anexo. Para folha acumulada zero com receita positiva, aplica-se o Fator R regulamentar de 1%. |
| RN06 | A alíquota efetiva do Simples Nacional é `(RBT12 × alíquota nominal − parcela a deduzir) / RBT12`, aplicada ao faturamento do mês de apuração, com arredondamento monetário somente no resultado final, em centavos. |
| RN07 | O IRPF mensal aplica a tabela progressiva do ano e o redutor mensal previsto na Lei nº 15.270/2025, conforme os parâmetros cadastrados. |
| RN08 | O comparativo inclui as alíquotas de transição da CBS/IBS previstas na Lei Complementar nº 214/2025 e a contribuição previdenciária estimada sobre o pró-labore. |
| RN09 | Cada usuário só acessa, exclui e envia por e-mail as próprias simulações; registro de outra conta responde 404. |
| RN10 | Ano sem parâmetros tributários cadastrados responde 404; os cálculos são bloqueados na interface quando não há parâmetros para o ano escolhido. |
| RN11 | A receita acumulada de 12 meses é aceita até R$ 3.600.000,00; acima disso a simulação é recusada com explicação (sublimite do ISS). |
| RN12 | Sem credenciais SMTP configuradas, o envio de e-mail opera em modo simulado: responde 202, registra no log e informa `enviado: false`, sem falhar a requisição. |
| RN13 | Os resultados exibidos são estimativas para fins de orientação e não substituem orientação contábil profissional. |

### 3.4 Restrições e Premissas

- O back-end deve ser uma API REST em Node.js/Express, em pasta separada no mesmo repositório, com Prisma ORM e PostgreSQL.
- As mudanças de banco devem ser versionadas por migrations do Prisma presentes no repositório, com seed inicial de profissões e parâmetros de 2026.
- O `.env.example` deve ser versionado e o `.env` real mantido fora do controle de versão.
- Os parâmetros iniciais são os do ano-calendário de 2026; novos anos são cadastrados como novas linhas validadas no banco.
- A publicação em nuvem e o envio real de e-mails dependem de contas e credenciais externas (Neon, Render, Vercel e SMTP), configuráveis conforme os guias do repositório.
- O Anexo II do edital, com os formatos oficiais de requisição, resposta e mensagens de erro, não consta no repositório da equipe; os formatos adotados seguem o padrão já utilizado no projeto e devem ser conferidos caso o anexo seja disponibilizado.

---

## 4. Proposta de Solução

### 4.1 Visão Geral

A solução é uma aplicação web full-stack dividida em três serviços orquestrados por Docker Compose: o front-end em React (interface do usuário), o back-end em Node.js/Express (API REST com todas as regras de cálculo) e o banco de dados PostgreSQL acessado via Prisma ORM. O usuário interage apenas com o front-end; toda validação, cálculo, persistência e envio de e-mail acontecem no servidor, o que garante resultados consistentes, auditáveis e independentes do cliente.

O fluxo principal é: o usuário se cadastra e faz login (JWT); escolhe a profissão a partir do catálogo servido pela API; informa renda, custos e, quando aplicável, folha/pró-labore (previsão mensal ou histórico de 12 meses); o servidor valida as entradas, busca os parâmetros do ano no banco, executa o cálculo PF × PJ, salva a simulação e devolve o comparativo com a memória de cálculo; o usuário pode então consultar o histórico, exportar CSV, gerar o PDF comparativo e receber o resultado por e-mail.

### 4.2 Arquitetura

```
┌────────────────────────────┐        HTTPS/JSON (JWT)        ┌────────────────────────────┐
│  Front-end                 │ ─────────────────────────────► │  Back-end (API REST)       │
│  React + Vite + Tailwind   │ ◄───────────────────────────── │  Node.js + Express         │
│  http://localhost:5173     │                                │  http://localhost:3000     │
└────────────────────────────┘                                └──────────────┬─────────────┘
                                                                             │ Prisma ORM
                                                                             ▼
                                                              ┌────────────────────────────┐
                                                              │  PostgreSQL                │
                                                              │  profissões, parâmetros,   │
                                                              │  usuários e simulações     │
                                                              └────────────────────────────┘
```

- **Front-end:** aplicação React com Vite e Tailwind CSS, rotas com React Router, formulários com React Hook Form e chamadas HTTP com Axios. Não contém regras de cálculo: formata e exibe os resultados retornados pela API, gera o PDF comparativo (jsPDF) e a exportação CSV a partir dos dados recebidos.
- **Back-end:** API REST em Express, organizada em rotas (`src/routes/`), controllers (`src/controllers/`) e regras de negócio (`src/services/`), com middlewares de autenticação JWT e de tratamento padronizado de erros. Expõe a documentação Swagger UI em `/docs` e o contrato OpenAPI em `/openapi.json`.
- **Banco de dados:** PostgreSQL acessado pelo Prisma ORM, com migrations versionadas e seed inicial. Profissões e parâmetros tributários são dados, não código: atualizar uma alíquota é atualizar o banco.
- **Execução local:** Docker Compose sobe os três serviços com um comando; as migrations e o seed são aplicados na inicialização do back-end.
- **Nuvem (configuração pronta):** back-end no Render (`render.yaml`, com health check em `/health` e deploy automático), front-end na Vercel (`frontend/vercel.json`) e banco PostgreSQL no Neon, com workflow do GitHub Actions (`.github/workflows/deploy.yml`) disparando os deploys a cada push na branch `main`. A ativação depende da criação das contas e do preenchimento dos segredos, conforme `docs/deploy.md`.

### 4.3 Tecnologias e Ferramentas

Versões conforme os arquivos `package.json` do repositório (commit `c2d2589`).

| Camada | Tecnologia | Versão | Uso |
|---|---|---|---|
| Front-end | React / React DOM | ^19.1.1 | Interface do usuário |
| Front-end | Vite | ^7.1.7 | Build e servidor de desenvolvimento |
| Front-end | Tailwind CSS | ^4.1.14 | Estilização utilitária |
| Front-end | React Router DOM | ^7.9.3 | Navegação entre telas |
| Front-end | React Hook Form | ^7.63.0 | Formulários de cálculo e autenticação |
| Front-end | Axios | ^1.17.0 | Chamadas HTTP à API |
| Front-end | jsPDF | 4.2.1 | Geração do PDF comparativo |
| Back-end | Node.js | 24 (ambiente de desenvolvimento) | Runtime do servidor |
| Back-end | Express | ^4.19.2 | API REST |
| Back-end | Prisma / @prisma/client | ^5.11.0 | ORM e migrations |
| Banco | PostgreSQL | 18.4-alpine (Docker) | Persistência |
| Back-end | jsonwebtoken | ^9.0.2 | Autenticação JWT |
| Back-end | bcryptjs | ^2.4.3 | Hash de senhas |
| Back-end | cors | ^2.8.5 | Liberação de acesso do front-end |
| Back-end | Nodemailer | ^10.6.7 | Envio de e-mails |
| Back-end | swagger-ui-express | ^5.0.1 | Documentação interativa da API |
| Testes | Jest | ^30.5.2 | Testes de endpoints do back-end |
| Testes | Supertest | ^7.3.2 | Requisições HTTP nos testes |
| Testes | Vitest | ^5.1.2 | Executor dos testes de interface |
| Testes | React Testing Library | ^16.3.3 | Testes de componentes do front-end |
| Qualidade | ESLint | ^9.36.0 | Análise estática do front-end |
| Infraestrutura | Docker / Docker Compose | — | Orquestração local dos serviços |
| Infraestrutura | GitHub Actions | — | Integração contínua e deploy automático |
| Nuvem | Render / Vercel / Neon | — | Hospedagem configurada de back-end, front-end e banco |

### 4.4 Estrutura do Projeto

```
Calculadora-Tributaria-NAF/
├── docker-compose.yaml          # Orquestração local (front, back e banco)
├── render.yaml                  # Configuração do back-end no Render
├── README.md                    # Visão geral, execução e endpoints
├── docs/                        # Catálogo tributário, Fator R, API, deploy e PDFs da etapa anterior
├── frontend/
│   ├── vercel.json              # Configuração do front-end na Vercel
│   ├── package.json
│   └── src/
│       ├── Pages/               # Landing, Home, Login, Cadastro, CalculoPF, CalculoPJ,
│       │                        # Comparativo, Historico, Faq, Sobre, RecuperarSenha
│       ├── components/          # Componentes reutilizáveis de interface
│       ├── hooks/               # Hooks compartilhados
│       ├── services/            # Cliente HTTP e integrações com a API
│       ├── utils/               # Formatação, PDF comparativo e utilidades (com testes)
│       └── data/                # Dados estáticos da interface
└── backend/
    ├── .env.example             # Modelo das variáveis de ambiente
    ├── package.json
    ├── prisma/
    │   ├── schema.prisma        # Modelos Profissao, ParametroTributario, User e Simulacao
    │   ├── migrations/          # 7 migrations versionadas
    │   └── seed.js              # Carga inicial (profissões + parâmetros de 2026)
    ├── tests/                   # Testes Jest + Supertest dos endpoints
    └── src/
        ├── server.js            # Inicialização do servidor (porta por ambiente)
        ├── app.js               # Montagem do Express (CORS, rotas, erros)
        ├── routes/              # Definição das rotas HTTP
        ├── controllers/         # Handlers HTTP (entrada/saída)
        ├── services/            # Regras de negócio e cálculo tributário
        ├── middlewares/         # Autenticação JWT e tratamento de erros
        ├── docs/                # Contrato OpenAPI e exemplos
        └── config/              # Configurações do servidor
```

### 4.5 Modelo de Dados

O modelo é definido em `backend/prisma/schema.prisma` (PostgreSQL) e versionado por 7 migrations em `backend/prisma/migrations/`. O seed (`backend/prisma/seed.js`) popula as 5 profissões e os parâmetros tributários de 2026 na instalação.

**Profissao** (tabela `profissoes`) — catálogo de profissões atendidas:

| Campo | Tipo | Descrição |
|---|---|---|
| `codigo` | String (PK) | Identificador da profissão (ex.: `psicologo`, `advogado`) |
| `nome` | String | Nome de exibição |
| `utilizaFatorR` | Boolean | Indica se a profissão é sujeita ao Fator R |
| `permiteComparativo` | Boolean | Indica se participa do comparativo PF × PJ |
| `anexo` | String | Anexo do Simples Nacional do cenário (III, IV ou V) |
| `ativo` | Boolean | Disponibilidade no catálogo |
| `ordem` | Int | Ordem de exibição |

**ParametroTributario** (tabela `parametros_tributarios`) — parâmetros fiscais por ano:

| Campo | Tipo | Descrição |
|---|---|---|
| `ano` | Int (PK) | Ano-calendário dos parâmetros (2026 cadastrado) |
| `dados` | Json | Faixas e alíquotas do IRPF, redutor mensal, anexos do Simples, previdência, Fator R e CBS/IBS |
| `atualizadoEm` | DateTime | Última atualização do conjunto de parâmetros |

**User** (tabela `users`) — contas de acesso:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | String (PK, UUID) | Identificador do usuário |
| `name` | String | Nome |
| `email` | String (único) | E-mail de login |
| `password` | String | Senha com hash (bcrypt) |
| `createdAt` | DateTime | Data de cadastro |

**Simulacao** (tabela `calculos`) — simulações realizadas:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | String (PK, UUID) | Identificador da simulação |
| `userId` | String (FK → User) | Dono da simulação (exclusão em cascata) |
| `tipoProfissao` | String (FK → Profissao) | Profissão simulada |
| `faturamento` | Float | Renda/faturamento mensal informado |
| `custos` | Float (opcional) | Custos mensais informados |
| `impostoPF` / `impostoPJ` | Float | Carga mensal estimada em cada cenário |
| `melhorOpcao` | String | Opção mais vantajosa ("PF" ou "PJ") |
| `economiaMensal` | Float | Economia mensal estimada da melhor opção |
| `ano` | Int (FK → ParametroTributario, opcional) | Ano dos parâmetros usados |
| `memoria` | Json (opcional) | Memória de cálculo completa retornada ao cliente |
| `createdAt` | DateTime | Data/hora da simulação |

**Relacionamentos:** um `User` possui muitas `Simulacao`; cada `Simulacao` pertence a um `User`, refere-se a uma `Profissao` e, opcionalmente, ao `ParametroTributario` do ano utilizado. A exclusão de usuário remove suas simulações em cascata; profissão e parâmetro em uso não podem ser removidos (`Restrict`).

### 4.6 Interfaces do Usuário e Fluxo de Navegação

As telas do front-end (`frontend/src/Pages/`) são responsivas, acessíveis e suportam tema claro/escuro:

1. **Landing / Home** — apresentação do NAF e da calculadora, com acesso às simulações e às páginas públicas.
2. **Cadastro e Login** — criação de conta e autenticação; após o login, o JWT é usado nas chamadas protegidas. Há também a tela de recuperação de senha.
3. **Cálculo PF / Cálculo PJ** — formulários de entrada (profissão carregada do catálogo da API, ano, renda, custos e, nas profissões com Fator R, folha/pró-labore nos modos de previsão mensal ou histórico de 12 meses). Os cálculos ficam bloqueados durante o carregamento ou em falha da API, com opção de tentar novamente.
4. **Comparativo** — resultado PF × PJ com a melhor opção, a economia mensal, o gráfico de ponto de equilíbrio, a memória de cálculo, a geração do PDF e o botão de envio do comparativo por e-mail.
5. **Histórico** — lista das simulações salvas da conta, com filtros, paginação, detalhe, exclusão e exportação em CSV.
6. **FAQ e Sobre** — páginas públicas com perguntas frequentes e informações/contato do NAF.

Fluxo principal de navegação: Landing → Cadastro/Login → Cálculo (PF/PJ) → Comparativo → (PDF, e-mail ou Histórico). Visitantes sem conta acessam Landing, FAQ e Sobre e podem enviar mensagem de contato ao NAF.

![Tela de login](prints/02-login.png)

![Página inicial](prints/01-landing.png)

![Tela inicial da usuária](prints/03-home.png)

![Cálculo PF](prints/04-calculo-pf.png)

![Cálculo PJ com Fator R](prints/05-calculo-pj.png)

![Comparativo PF × PJ](prints/06-comparativo.png)

![Histórico de simulações](prints/07-historico.png)

![Perguntas frequentes](prints/08-faq.png)

![Tema escuro](prints/09-tema-escuro.png)

### 4.7 Componentes e Rastreabilidade

| Requisito | Componente(s) | Entrega (PR/commit) |
|---|---|---|
| RF01, RF02 | `backend/src/routes/authRoutes.js`, `services/authService.js`, middleware JWT | Base herdada; separação do serviço de autenticação no PR #19 |
| RF03 | `backend/src/routes/profissaoRoutes.js`, `services/profissaoService.js` | PR #20 |
| RF04 | `backend/src/routes/parametroRoutes.js`, `services/parametroService.js` | PR #21 |
| RF05, RF17 | `backend/src/services/simulacaoService.js`, `calculoCompleto.js`, `fatorR.js`, `tributacao.js` | PRs #22 e #23 |
| RF06, RF08, RF09 | `backend/src/routes/simulacaoRoutes.js`, `services/historicoService.js` | PR #22 |
| RF07 | Filtros/paginação em `simulacaoRoutes.js`/`historicoService.js` | Commits de Lícya (`c30b58e`…`c2d2589`) |
| RF10 | `frontend/src/utils/pdfComparativo.js` | PR #12 |
| RF11 | Exportação CSV no Histórico | PR #13 |
| RF12 | `frontend/src/Pages/Faq.jsx`, `Sobre.jsx` | PRs #15 e #16 |
| RF13 | Tema claro/escuro no front-end | PR #27 |
| RF14, RF15 | `backend/src/services/emailService.js`, `controllers/emailController.js`, `routes/contatoRoutes.js` | Commits de Lícya |
| RF16 | `backend/src/routes/healthRoutes.js` | PR #17 |
| RF18 | `backend/src/docs/openapi.js`, Swagger UI em `/docs` | PR #26; atualização para 15 operações nos commits de Lícya |
| RNF01, RNF02 | Adequações de acessibilidade/responsividade nas telas | PRs #4, #6, #7 e #9 (Licya Oliveira) |
| RNF04 | `backend/src/middlewares/errorHandler.js` | Commits de Lícya |
| RNF06 | `backend/prisma/schema.prisma`, migrations e `seed.js` | PR #28 (Licya Oliveira) |
| RNF07 | `backend/tests/`, testes `*.test.js`, testes de interface | PRs #24 e #25 |
| RNF08 | `render.yaml`, `frontend/vercel.json`, `.github/workflows/deploy.yml` | Commits de Lícya |

---

## 5. Implementação

### 5.1 Decisões Técnicas

1. **Cálculo exclusivamente no servidor.** O front-end envia apenas os dados de entrada; resultados enviados pelo cliente são ignorados. Isso atende ao edital, evita divergência entre clientes e torna o cálculo auditável e testável em um único lugar (`backend/src/services/`).
2. **Parâmetros como dados, não como código.** Profissões e parâmetros tributários vivem no PostgreSQL e são servidos por `GET /api/profissoes` e `GET /api/parametros`. Não há tabela fixa de reserva no front-end: sem parâmetros para o ano, os cálculos são bloqueados e a API responde 404. Atualizar uma alíquota é um `UPDATE` no banco, sem novo deploy.
3. **Separação em rotas, controllers e services.** As rotas definem o contrato HTTP, os controllers tratam entrada/saída e os services concentram as regras de negócio e o cálculo, permitindo testar as regras sem subir o servidor HTTP.
4. **Tratamento padronizado de erros.** Um middleware único (`errorHandler.js`), registrado por último no Express, responde 404 em JSON para rotas desconhecidas, 400 para JSON malformado e entradas inválidas, 413 para corpo acima do limite (100 KB) e 500 genérico para erros imprevistos, sempre no formato `{ "error": "mensagem" }` e sem vazar detalhes internos.
5. **Autenticação JWT com expiração de 1 dia** e senhas com hash bcrypt. Simulações são sempre vinculadas ao usuário do token; registros de outra conta respondem 404, sem revelar sua existência.
6. **Dois modos de Fator R.** A previsão mensal projeta renda e folha constantes por 12 meses para quem não tem histórico; o histórico real usa os 12 meses anteriores informados mês a mês, sem substituir vazios por projeções. Ambos reutilizam as mesmas tabelas, validações e arredondamento.
7. **E-mail com degradação graciosa.** O serviço de e-mail (Nodemailer) é configurado por variáveis de ambiente; sem SMTP, responde 202 em modo simulado e registra no log, em vez de falhar. Com SMTP, envia de verdade e responde 200.
8. **Deploy desacoplado de credenciais.** As configurações de nuvem (Render, Vercel, Neon e GitHub Actions) estão versionadas e o workflow de deploy é executado a cada push, sendo pulado de forma limpa enquanto os segredos/hooks não são configurados.
9. **Compatibilidade legada.** Os endpoints antigos `POST /calculos` e `GET /calculos/historico` foram mantidos como depreciados para não quebrar clientes anteriores; clientes novos usam `/api/simulacoes`.

### 5.2 Regras de Cálculo e Algoritmos

Todos os valores monetários são tratados em reais, com arredondamento somente no resultado final, em centavos. As tabelas e alíquotas vêm dos parâmetros do ano cadastrados no banco (`ParametroTributario.dados`).

**Cenário PF (Pessoa Física).** Sobre a renda mensal incidem a contribuição previdenciária e o IRPF pela tabela progressiva mensal do ano (faixas com alíquota e parcela a deduzir), aplicando-se em seguida o redutor mensal do imposto previsto na Lei nº 15.270/2025, conforme os limites e coeficientes dos parâmetros. A memória de cálculo registra base, alíquota, parcela dedutível, redução, imposto, INSS, total e renda líquida.

**Cenário PJ (Simples Nacional).** A receita acumulada de 12 meses (RBT12) determina a faixa e a alíquota efetiva do anexo aplicável:

```
alíquota efetiva = (RBT12 × alíquota nominal − parcela a deduzir) / RBT12
imposto do mês   = alíquota efetiva × faturamento do mês de apuração
```

Para profissões sujeitas ao Fator R, o anexo é escolhido pela razão entre a folha acumulada (FS12) e a RBT12:

```
Fator R = FS12 / RBT12
Fator R ≥ 28%  →  Anexo III
Fator R < 28%  →  Anexo V
```

A comparação com o limite de 28% é feita em centavos inteiros, sem arredondar o percentual antes da escolha. Com folha acumulada zero e receita positiva, aplica-se o Fator R regulamentar de 1% (Anexo V). Advocacia utiliza o Anexo IV. Ao imposto do Simples somam-se a contribuição previdenciária estimada sobre o pró-labore, o IRPF sobre o pró-labore quando aplicável e as alíquotas de transição da CBS/IBS (LC nº 214/2025), todos detalhados na memória de cálculo.

**Exemplo trabalhado (valores de exemplo, parâmetros de 2026).** Psicólogo(a) com renda mensal de R$ 10.000,00, custos de R$ 1.000,00, folha/pró-labore de R$ 2.800,00 no modo de previsão mensal (Fator R previsto de 28%, Anexo III). A API responde 201 com, resumidamente: imposto PF estimado de R$ 2.795,22, imposto PJ estimado de R$ 908,00, melhor opção "Pessoa Jurídica (PJ)" e economia mensal estimada de R$ 1.887,22, acompanhados da memória completa (base, alíquota, dedução e valor de cada tributo) e dos pontos do gráfico de ponto de equilíbrio.

**Exemplos de Fator R (receita mensal constante de R$ 8.000,00 por 12 meses):**

| Folha mensal | Fator R previsto | Anexo previsto | Simples mensal previsto |
|---|---|---|---|
| R$ 2.240,00 | 28% | III | R$ 480,00 |
| R$ 2.000,00 | 25% | V | R$ 1.240,00 |
| R$ 0,00 | 1% (regra para folha zero) | V | R$ 1.240,00 |

Esses valores não incluem INSS nem eventual IRPF sobre o pró-labore, que o comparativo adiciona separadamente.

**Exemplo de regressão do histórico real.** Com receita de R$ 10.000,00 em cada um dos 12 meses anteriores e folha de R$ 3.000,00 no mês imediatamente anterior, R$ 1.000,00 no segundo mês anterior e R$ 2.000,00 nos outros dez meses, os totais são R$ 120.000,00 de receita e R$ 24.000,00 de folha: o Fator R é 20% e o anexo é o V. Com RBT12 de R$ 240.000,00, a alíquota efetiva é de 7,3% no Anexo III e de 16,125% no Anexo V; para faturamento atual de R$ 10.000,00, os impostos são R$ 730,00 e R$ 1.612,50, respectivamente.

### 5.3 Padrões de Código e Convenções

- **Organização:** rotas, controllers, services, middlewares e documentação da API em pastas próprias no back-end; páginas, componentes, hooks, serviços e utilidades no front-end.
- **Contrato de erro único:** toda resposta de erro usa `{ "error": "mensagem descritiva" }`, com mensagens em português voltadas ao usuário final.
- **Validação na borda:** entradas são validadas nos services antes do cálculo (valores monetários não negativos com até duas casas decimais, limites do ano, profissão do catálogo, folha obrigatória no Fator R), retornando 400 com mensagem específica.
- **Configuração por ambiente:** porta, conexão do banco, segredo JWT e credenciais SMTP são lidos de variáveis de ambiente; `.env.example` documenta as variáveis e o `.env` real fica fora do Git.
- **Versionamento:** trabalho integrado por pull requests revisados e mergeados na branch `main`; commits com mensagens descritivas no padrão de prefixos (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`).
- **Qualidade:** ESLint no front-end, testes automatizados nas duas camadas e integração contínua (GitHub Actions) a cada atualização da branch principal.
- **Documentação junto ao código:** READMEs na raiz, no front-end e no back-end; documentos temáticos em `docs/` (catálogo tributário, Fator R, API e deploy); contrato OpenAPI validável por script (`npm run docs:validate`).

### 5.4 Instalação e Execução

**Pré-requisito:** Docker Desktop instalado e ativo.

**Execução completa (recomendada).** Na raiz do repositório:

```bash
docker compose up --build
```

O Docker Compose sobe o front-end em http://localhost:5173, o back-end em http://localhost:3000 e o PostgreSQL interno. As migrations do Prisma e o seed (profissões e parâmetros de 2026) são aplicados na inicialização do back-end, de forma que a aplicação funcione sem cadastro manual.

**Variáveis de ambiente.** Os modelos estão em `.env.example` (raiz) e `backend/.env.example`. As principais são:

| Variável | Uso |
|---|---|
| `DATABASE_URL` | Conexão do Prisma com o PostgreSQL |
| `PORT` / `BACKEND_PORT` | Porta do servidor da API |
| `JWT_SECRET` | Segredo de assinatura dos tokens JWT |
| `FRONTEND_PORT` / `DATABASE_PORT` | Portas publicadas pelo Docker Compose |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Servidor de e-mail (opcional; sem `SMTP_HOST`, o envio é simulado) |
| `MAIL_FROM` | Remetente das mensagens |
| `NAF_EMAIL` | Caixa que recebe as mensagens de contato do NAF |
| `VITE_API_URL` | URL da API para o front-end (padrão: http://localhost:3000) |

**Execução local sem Docker (desenvolvimento).** Com Node.js e um PostgreSQL disponíveis: no `backend/`, instalar as dependências (`npm install`), configurar o `.env`, aplicar as migrations e o seed (`npx prisma migrate deploy`, `npx prisma generate`, `npx prisma db seed`) e iniciar com `npm start` (ou `npm run start:prod` em produção). No `frontend/`, instalar as dependências e iniciar com `npm run dev`; `npm run build` gera a versão de produção.

**Testes.**

```bash
# Back-end: regressão (node:test) + Jest/Supertest
cd backend && npm test

# Front-end: regressão + React Testing Library, lint e build
cd frontend && npm test && npm run lint && npm run build
```

**Documentação da API.** Com o back-end em execução, a interface interativa fica em http://localhost:3000/docs e o contrato OpenAPI em http://localhost:3000/openapi.json (15 operações). Para as rotas protegidas, fazer login em `POST /auth/login` e informar o token no botão **Authorize** do Swagger UI.

**Deploy em nuvem.** As configurações estão prontas no repositório (`render.yaml`, `frontend/vercel.json` e `.github/workflows/deploy.yml`, com deploy automático a cada push na `main`). O passo a passo de ativação — criar o banco no Neon, conectar o Blueprint do Render e o projeto na Vercel e preencher variáveis e segredos — está em `docs/deploy.md`.

---

## 6. Testes e Validação

### 6.1 Estratégia

A estratégia combina três camadas de testes automatizados, executadas localmente e na integração contínua (GitHub Actions) a cada atualização da branch `main`:

1. **Testes de regressão do back-end** (`node:test`, arquivos `*.test.js` junto aos services, middlewares e rotas): cobrem as regras de cálculo (Fator R nos dois modos, limite exato de 28%, folha zero, faixas e alíquotas efetivas, arredondamento), as validações de entrada, o tratamento padronizado de erros e o serviço de e-mail, usando dublês (mocks) do Prisma quando necessário, sem depender de banco externo.
2. **Testes de endpoints com Jest + Supertest** (`backend/tests/`): exercitam a API HTTP de ponta a ponta (autenticação, catálogo, simulações, erros), atendendo ao mínimo de 8 testes do item opcional.
3. **Testes de front-end**: regressão das utilidades e serviços (`node:test`) e testes de interface com React Testing Library executados pelo Vitest (mínimo de 8), além de ESLint e build de produção como verificações complementares.

O contrato OpenAPI é validado por script próprio (`npm run docs:validate`), garantindo que a documentação interativa corresponda às rotas implementadas.

### 6.2 Casos de Teste

| ID | Cenário | Resultado esperado |
|---|---|---|
| CT01 | `GET /health` sem autenticação | 200 com `{ "status": "ok" }` |
| CT02 | Cadastro e login com credenciais válidas | 201 no cadastro; 200 no login com JWT e dados do usuário, sem retornar a senha |
| CT03 | Login com credenciais incorretas | 401 com `{ "error": "Credenciais inválidas." }` |
| CT04 | Rota protegida sem token ou com token inválido | 401 no formato padrão de erro |
| CT05 | `GET /api/profissoes` | 200 com o catálogo ativo e a flag `utilizaFatorR` por profissão |
| CT06 | `GET /api/parametros?ano=2026` | 200 com faixas, alíquotas e limite de renda do ano |
| CT07 | `GET /api/parametros` sem ano ou com ano malformado | 400 no formato padrão de erro |
| CT08 | `GET /api/parametros?ano=2025` (sem cadastro) | 404 no formato padrão de erro |
| CT09 | Simulação válida de profissão com Fator R (previsão mensal) | 201 com simulação salva, memória de cálculo e ponto de equilíbrio |
| CT10 | Simulação válida de profissão sem Fator R (ex.: advogado) | 201 com comparativo PF × PJ e melhor opção indicada |
| CT11 | Renda mensal acima de R$ 15.000,00 | 400 com mensagem de limite da simulação |
| CT12 | Renda ou custos negativos | 400 com mensagem de valor não negativo |
| CT13 | Profissão inexistente no catálogo | 400 "Profissão não disponível no catálogo." |
| CT14 | Profissão com Fator R sem folha/pró-labore informado | 400 solicitando a folha mensal/pró-labore |
| CT15 | Fator R exatamente em 28% | Enquadramento no Anexo III |
| CT16 | Folha acumulada zero com receita positiva | Fator R regulamentar de 1% e Anexo V |
| CT17 | Histórico real de 12 meses com valores variáveis | Fator R calculado por FS12/RBT12, sem projetar meses individuais |
| CT18 | Listar histórico com filtros e paginação válidos | 200 com a página solicitada e cabeçalho `X-Total-Count` |
| CT19 | Filtro ou paginação inválidos no histórico | 400 no formato padrão de erro |
| CT20 | Consultar ou excluir simulação inexistente ou de outra conta | 404 "Simulação não encontrada." |
| CT21 | Excluir simulação própria | 204 sem corpo; registro removido do histórico |
| CT22 | Rota desconhecida da API | 404 em JSON no formato padrão (não HTML) |
| CT23 | Corpo JSON malformado | 400 no formato padrão de erro |
| CT24 | Corpo JSON acima do limite de 100 KB | 413 no formato padrão de erro |
| CT25 | Enviar comparativo por e-mail com SMTP configurado | 200 com `enviado: true` e `modo: "smtp"` |
| CT26 | Enviar comparativo ou contato sem SMTP configurado | 202 com `enviado: false` e `modo: "simulado"`, registrado no log |
| CT27 | Mensagem de contato ao NAF com dados válidos | 200/202 conforme o SMTP, com `replyTo` do remetente |
| CT28 | Interface: formulários de cálculo, comparativo, histórico e tema | Renderização e interações corretas nos testes React Testing Library |

### 6.3 Evidências

Resultados verificados em 15/12/2026, no commit `c2d2589` da branch `main`:

| Suíte | Resultado |
|---|---|
| Back-end — regressão (`node:test`) | 99 testes passando |
| Back-end — Jest + Supertest | 8 testes passando |
| Front-end — regressão (`node:test`) | 20 testes passando |
| Front-end — React Testing Library (Vitest) | 8 testes passando |
| ESLint do front-end | Sem erros |
| Build de produção do front-end (Vite) | Concluído com sucesso |
| Validação do contrato OpenAPI | 15 operações válidas |
| CI — Node.js CI (GitHub Actions) | Sucesso no commit `c2d2589` |
| CI — Deploy (nuvem) | Sucesso (jobs de deploy pulados enquanto os segredos não são configurados) |

**Acessibilidade (Lighthouse).** As adequações de acessibilidade e responsividade foram aplicadas a todas as telas principais. Um integrante da equipe relatou ter executado a auditoria do Lighthouse com todas as pontuações acima do mínimo de 90 exigido, uma delas em torno de 98. A evidência visual dessa auditoria deve ser anexada a este documento/relatório:

Auditoria de acessibilidade (Lighthouse): a interface segue critérios de contraste, rótulos e foco visível; na versão de referência da equipe, as pontuações relatadas ficaram acima de 90 (uma em torno de 98). O print da auditoria desta versão deve ser anexado na entrega final.

---

## 7. Lista de Atividades

Método de levantamento: histórico Git da branch `main` (105 commits; 77 excluindo merges), agrupado por entrega. A base herdada do período 2026.1 (Alisson Almeida de Oliveira: infraestrutura Docker, primeira versão do back-end com autenticação JWT, integração inicial front × back, CI e especificação anterior) é a fundação sobre a qual as atividades abaixo foram construídas.

| Atividade | Responsável | PR/Commit |
|---|---|---|
| Endpoint público de disponibilidade `GET /health` | Licya Oliveira | PR #17 (`ee04db9`) |
| Porta do back-end por variável de ambiente no Docker | Licya Oliveira | PR #18 (`6ba0e9e`) |
| Separação do serviço de autenticação dos handlers HTTP | Licya Oliveira | PR #19 (`7ea4b03`) |
| Catálogo de profissões servido do banco e carregado no front-end | Licya Oliveira | PR #20 (`b2a680b`) |
| Parâmetros tributários por ano servidos do banco | Licya Oliveira | PR #21 (`09722df`) |
| Histórico autenticado (listar, detalhar, excluir) e cálculo com persistência das simulações no servidor | Licya Oliveira | PR #22 (`5995c5f`, `0918e83`) |
| Conclusão do IRPF (redutor), contribuições sociais e transição CBS/IBS; registro de conflitos das diretivas | Licya Oliveira | PR #23 (`696fb5a`, `9693d20`) |
| Testes de endpoints com Jest + Supertest (8 testes) | Licya Oliveira | PR #24 (`41abc19`, `a1c010d`) |
| Testes de interface com React Testing Library (8 testes) | Licya Oliveira | PR #25 (`118a9b8`) |
| Documentação interativa Swagger UI/OpenAPI | Licya Oliveira | PR #26 (`c177251`) |
| Tema claro/escuro com preferência lembrada | Licya Oliveira | PR #27 (`d6bf629`, `456a173`) |
| Refatoração do Prisma (`Simulacao`/`ParametroTributario`, relacionamentos) e seed com parâmetros de 2026 | Licya Oliveira | PR #28 (`fa21627`, `b008133`, `3cc8e0e`, `95759df`, `f374f4a`) |
| Fator R (histórico real de 12 meses e previsão mensal), PDF comparativo, CSV, FAQ, Sobre e gráfico de ponto de equilíbrio | Licya Oliveira | PRs #10 a #16 e commits correlatos |
| Acessibilidade (critérios do Lighthouse) e responsividade das telas | Licya Oliveira | PRs #4, #6, #7 e #9 |
| Revisão e merge dos pull requests da equipe | Licya Oliveira (maioria) e Licya Oliveira | PRs #2 a #28 |
| Tratamento padronizado de erros (middleware único 400/404/413/500) e filtros/paginação do histórico | Licya Oliveira | Commits `c30b58e`…`c2d2589` |
| Envio de e-mail pelo back-end (comparativo e contato do NAF) e integração do botão do Comparativo | Licya Oliveira | Commits `c30b58e`…`c2d2589` |
| Configuração de deploy em nuvem com deploy automático e guia `docs/deploy.md` | Licya Oliveira | Commits `c30b58e`…`c2d2589` |
| Documentação da API e do projeto (READMEs, OpenAPI com 15 operações) e +12 testes automatizados | Licya Oliveira | Commits `c30b58e`…`c2d2589` |

---

## 8. Dificuldades e Limitações

### 8.1 Dificuldades

- **Regras fiscais em transição.** A aplicação precisou incorporar, ao mesmo tempo, o redutor mensal do IRPF da Lei nº 15.270/2025 e as alíquotas de transição da CBS/IBS da LC nº 214/2025, além das regras consolidadas do Simples Nacional e do Fator R. Conflitos identificados nas diretivas de cálculo foram registrados na documentação do repositório e aguardam esclarecimento.
- **Fator R com histórico real.** Calcular o Fator R pela soma dos 12 meses anteriores (FS12/RBT12), sem projetar meses individuais nem arredondar o percentual antes da escolha do anexo, exigiu cuidado com casos-limite: limite exato de 28%, folha zero (regra de 1%), meses sem movimento e arredondamento monetário apenas no resultado final.
- **Migração do cálculo para o servidor.** Mover as regras do front-end para a API, servindo profissões e parâmetros do banco sem tabela fixa de reserva, exigiu redesenhar o carregamento das telas (bloqueio dos cálculos durante carregamento/falha, com nova tentativa) e garantir que resultados enviados pelo cliente fossem ignorados.
- **Padronização de erros em código existente.** Rotas desconhecidas retornavam a página HTML padrão do Express e alguns controllers tratavam os próprios erros; foi necessário introduzir um middleware único e uniformizar o formato de todas as respostas de erro sem quebrar os clientes existentes.
- **Funcionalidades dependentes de contas externas.** E-mail real e publicação em nuvem dependem de credenciais e contas (SMTP, Neon, Render e Vercel) que não podem ser versionadas; a solução foi configurar tudo por variáveis de ambiente, com modo simulado para o e-mail e workflow de deploy que é pulado de forma limpa sem os segredos.

### 8.2 Limitações e Trabalhos Futuros

1. **Validação de renda exatamente zero (correção pendente).** Hoje, a renda mensal igual a R$ 0 só é rejeitada para profissões que utilizam o Fator R; para as demais (ex.: advocacia), a simulação com renda zero ainda é aceita, embora o edital determine rejeitar renda menor ou igual a zero com status 400. A correção já foi preparada e testada (rejeição geral de renda ≤ 0 no serviço de simulações, com teste de regressão), mas ainda não foi commitada, aguardando a aprovação do grupo.
2. **Ativação da nuvem.** As configurações de deploy estão prontas e o workflow roda a cada push, mas as contas no Neon (banco), Render (back-end) e Vercel (front-end) e os respectivos segredos ainda precisam ser criados para a aplicação ficar pública com deploy automático efetivo. Enquanto isso, não há URL pública hospedada da aplicação nem da documentação da API.
3. **Envio real de e-mails.** Sem credenciais SMTP no ambiente, o envio opera em modo simulado (202). Preencher `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` e `NAF_EMAIL` ativa o envio real sem alteração de código.
4. **Evidência do Lighthouse.** As adequações de acessibilidade foram aplicadas e um integrante relatou pontuações acima de 90 (uma em torno de 98), mas o print/relatório da auditoria ainda precisa ser anexado a este documento (ver seção 6.3).
5. **Anexo II do edital.** O documento com os formatos oficiais de requisição, resposta e mensagens de erro não consta no repositório; os formatos adotados seguem o padrão do projeto e devem ser conferidos caso o anexo seja disponibilizado.
6. **Conflitos das diretivas de cálculo.** Pontos divergentes identificados nas diretivas foram documentados e aguardam esclarecimento do professor; ajustes podem ser necessários nos parâmetros ou nas regras.
7. **Trabalhos futuros sugeridos:** cadastro de parâmetros de novos anos pela interface administrativa; simulações para faturamentos acima do limite atual e para empresas em início de atividade; recuperação de senha por e-mail; e relatórios agregados para a equipe do NAF.

---

## 9. Conclusão

A Calculadora Tributária NAF evoluiu, nesta sprint, de uma aplicação acoplada para um sistema full-stack com front-end e back-end independentes, cálculo tributário executado exclusivamente no servidor, profissões e parâmetros servidos a partir do banco de dados e histórico autenticado de simulações. Foram entregues os itens obrigatórios do edital — API REST com rotas, controllers e regras de negócio separados, CORS, configuração por ambiente, endpoint de disponibilidade, Prisma com PostgreSQL, migrations e seed, endpoints de profissões, parâmetros e simulações, validação de entradas, tratamento padronizado de erros e documentação nos READMEs — e todos os cinco itens opcionais da seção 2.6: documentação interativa Swagger/OpenAPI (15 operações), testes de back-end com Jest + Supertest, testes de front-end com React Testing Library, envio de e-mail pelo back-end e configuração de publicação em nuvem com deploy automático.

A qualidade é sustentada por 135 testes automatizados passando (99 de regressão e 8 Jest/Supertest no back-end; 20 de regressão e 8 React Testing Library no front-end) e pela integração contínua verde no commit atual. Restam apenas pendências que dependem de ação externa ou de decisão do grupo: a correção já testada da validação de renda zero, a ativação das contas de nuvem e das credenciais SMTP, o anexo do print da auditoria do Lighthouse e a conferência contra o Anexo II, caso seja disponibilizado. Com isso, a equipe entrega uma ferramenta pronta para apoiar os atendimentos do NAF, transparente na memória de cálculo e preparada para atualização anual dos parâmetros sem alteração de código.

---

## 10. Referências

- Repositório do projeto: https://github.com/licyafreoli/Calculadora-Tributaria-NAF
- React — documentação oficial: https://react.dev
- Vite — documentação oficial: https://vite.dev
- Express — documentação oficial: https://expressjs.com
- Prisma — documentação oficial: https://www.prisma.io/docs
- PostgreSQL — documentação oficial: https://www.postgresql.org/docs
- OpenAPI Specification e Swagger: https://swagger.io/specification
- Jest — documentação oficial: https://jestjs.io
- Supertest: https://github.com/ladjs/supertest
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro
- Lei Complementar nº 123/2006 (Simples Nacional), art. 18 e Anexos III, IV e V: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm
- Resolução CGSN nº 140/2018, art. 26 (Fator R): https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278
- Lei nº 15.270/2025 (redutor mensal do IRPF).
- Lei Complementar nº 214/2025 (CBS/IBS e regras de transição da reforma tributária).
- Receita Federal do Brasil — Simples Nacional: https://www.gov.br/receitafederal
- Documentação interna do repositório: `docs/catalogo-tributario.md`, `docs/fator-r.md`, `docs/simulacoes-api.md` e `docs/deploy.md`.

---

## Apêndice A — Documentação da API (resumo)

A documentação completa e interativa da API está disponível, com o back-end em execução local, em **http://localhost:3000/docs** (Swagger UI, permite testar os endpoints pelo navegador) e o contrato OpenAPI em **http://localhost:3000/openapi.json** (para importação no Postman/Insomnia). A versão avulsa e completa, com exemplos de requisição e resposta de cada endpoint, é o arquivo `DOCUMENTACAO-DA-API.md` que acompanha esta especificação. **Ainda não há URL pública hospedada da documentação**, pois a publicação em nuvem aguarda a ativação das contas (ver seção 8.2); após a ativação, os mesmos caminhos `/docs` e `/openapi.json` ficarão disponíveis no domínio público do back-end.

**Autenticação:** os endpoints de simulação exigem JWT obtido em `POST /auth/login`, enviado no cabeçalho `Authorization: Bearer <token>`. O token expira em 1 dia; token ausente, inválido ou expirado retorna 401.

**Endpoints (15 operações):**

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/health` | Não | Disponibilidade do servidor |
| GET | `/` | Não | Identificação do back-end |
| POST | `/auth/register` | Não | Cadastrar conta |
| POST | `/auth/login` | Não | Login e emissão do JWT |
| GET | `/auth/me` | Sim | Perfil autenticado |
| GET | `/api/profissoes` | Não | Catálogo de profissões (com flag do Fator R) |
| GET | `/api/parametros?ano=` | Não | Parâmetros tributários do ano informado |
| POST | `/api/simulacoes` | Sim | Calcular PF/PJ no servidor, salvar e retornar a memória de cálculo |
| GET | `/api/simulacoes` | Sim | Histórico com filtros e paginação |
| GET | `/api/simulacoes/:id` | Sim | Detalhe de uma simulação salva |
| DELETE | `/api/simulacoes/:id` | Sim | Excluir simulação da própria conta |
| POST | `/api/simulacoes/:id/email` | Sim | Enviar o comparativo salvo por e-mail |
| POST | `/api/contato` | Não | Mensagem de contato ao NAF |
| POST | `/calculos` | Sim | Legado (depreciado) |
| GET | `/calculos/historico` | Sim | Legado (depreciado) |

**Formato padrão de erro.** Todas as respostas de erro seguem o mesmo formato:

```json
{ "error": "Mensagem descritiva do problema." }
```

| Status | Quando acontece |
|---|---|
| 400 | Entrada inválida (validação), JSON malformado, filtro/paginação inválidos |
| 401 | Token ausente, inválido, expirado ou credenciais incorretas |
| 404 | Rota, simulação ou ano de parâmetros inexistente |
| 413 | Corpo JSON acima do limite (100 KB) |
| 500 | Erro interno imprevisto (sem vazar detalhes) |
| 503 | Banco/SMTP indisponível ou parâmetros inconsistentes |

**Regras de validação das simulações:**

| Regra | Resposta |
|---|---|
| Renda mensal acima do limite do ano (R$ 15.000,00 em 2026) | 400 — "Renda acima do limite da simulação para o ano informado." |
| Renda/custos negativos ou com mais de 2 casas decimais | 400 — mensagem de valor não negativo com até duas casas decimais |
| Profissão inexistente/inativa no catálogo | 400 — "Profissão não disponível no catálogo." |
| Profissão com Fator R sem folha/pró-labore informado | 400 — "Informe a folha mensal/pró-labore para a profissão selecionada. Use 0 se não houver folha." |
| Pró-labore maior que a folha total | 400 — "O pró-labore não pode exceder a folha total informada." |
| Ano sem parâmetros cadastrados | 404 — "Não há parâmetros tributários cadastrados para o ano informado." |

*Observação:* a rejeição de renda mensal exatamente igual a zero para profissões sem Fator R é a limitação conhecida registrada na seção 8.2, com correção preparada e testada aguardando aprovação do grupo para commit.
