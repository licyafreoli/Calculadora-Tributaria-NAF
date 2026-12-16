ESPECIFICAÇÃO TÉCNICA

DESENVOLVIMENTO DE APLICAÇÕES
DE FRAMEWORKS WEB

CALCULADORA WEB COMPARATIVA
ENTRE PESSOA FÍSICA E PESSOA JURÍDICA

Licya Oliveira

Matrícula 25.2.00114 · r.licyaoliveira@gmail.com

Trabalho individual (Equipe Licya) · NP3

Prof. Me. Maurício Moreira Neto

Universidade Christus · 2026.2

# Sumário

Descrição do Problema

Lista de Atividades

Requisitos Funcionais

Requisitos Não Funcionais

Proposta de Solução/Implementação

Dificuldades e Limitações

Conclusão

# Descrição do Problema

O projeto é o desenvolvimento da aplicação Calculadora Web de PJ e PF do Núcleo de Apoio Contábil e Fiscal (NAF) da Universidade Christus, utilizando ReactJS no front-end e uma API REST em Node.js/Express no back-end. A ideia do sistema é permitir que o usuário informe alguns dados, como renda mensal, custos e profissão, para que seja realizada uma comparação entre os regimes de Pessoa Física (PF) e Pessoa Jurídica (PJ), mostrando qual das opções é a mais vantajosa, com a memória de cálculo completa de cada tributo.

Prestadores de serviços autônomos atendidos pelo NAF — Psicologia, Arquitetura, Advocacia, Medicina e Odontologia — frequentemente têm dúvida sobre qual forma de atuação é tributariamente mais vantajosa: permanecer como Pessoa Física, recolhendo IRPF e contribuição previdenciária sobre a renda, ou constituir Pessoa Jurídica e recolher pelo Simples Nacional. A resposta depende da profissão, do faturamento, dos custos, da folha de pagamento/pró-labore e de regras específicas, como o Fator R, que define o anexo do Simples Nacional (III ou V) para determinadas atividades.

O cálculo manual é trabalhoso e sujeito a erros, pois envolve a tabela progressiva do IRPF, o redutor mensal previsto na Lei nº 15.270/2025, as alíquotas efetivas do Simples Nacional por faixa de receita acumulada, a contribuição previdenciária e as alíquotas de transição da CBS/IBS previstas na Lei Complementar nº 214/2025. Além disso, tabelas e alíquotas mudam a cada ano-calendário, o que exige que os parâmetros sejam atualizáveis sem alteração de código: neste projeto, profissões e parâmetros tributários são servidos a partir do banco de dados PostgreSQL, via Prisma ORM.

Nesta etapa (2026.2, NP3), o trabalho foi realizado individualmente por Licya Oliveira (matrícula 25.2.00114), a partir do repositório-base do professor, seguindo o procedimento padrão de fork e branch. Foram entregues os itens obrigatórios e os itens opcionais: separação front-end/back-end, cálculo exclusivamente no servidor, validação rigorosa e erros padronizados, histórico autenticado de simulações, PDF comparativo, documentação interativa Swagger/OpenAPI, testes automatizados de back-end e de front-end, envio de e-mail pelo back-end e configuração de publicação em nuvem com deploy automático. A base herdada do período 2026.1, desenvolvida por Alisson Almeida de Oliveira, é creditada como referência anterior; nenhuma tarefa desta sprint foi executada por terceiros.

# Lista de Atividades

Este trabalho foi realizado individualmente; por isso, todas as atividades abaixo têm a mesma responsável. A divisão de tarefas é apresentada por área, com a evidência de cada entrega no histórico de commits da branch feat/licya-projeto-completo e no PR #1 do repositório.

# Requisitos Funcionais

# Requisitos Não Funcionais

# Proposta de Solução/Implementação

A proposta deste trabalho consiste em entregar a aplicação web Calculadora Tributária NAF da Universidade Christus como uma solução full-stack completa, segura e integrada, realizada individualmente. O sistema compara os regimes de tributação de Pessoa Física (PF) e Pessoa Jurídica (PJ) a partir dos dados informados pelo usuário — profissão, renda mensal, custos e, quando aplicável, folha de pagamento/pró-labore — destacando automaticamente a opção mais vantajosa e a economia estimada, sempre acompanhada da memória de cálculo com base e alíquota de cada tributo.

A aplicação foi organizada em duas camadas independentes. Na camada de apresentação (front-end), desenvolvida em ReactJS com Vite e Tailwind CSS, a interface azul, responsiva e acessível é construída com componentes funcionais e Hooks, com tema claro/escuro, páginas de cálculo PF e PJ, comparativo com gráfico, histórico, FAQ e Sobre. Na camada de servidor (back-end), uma API REST em Node.js/Express adota a separação entre rotas que interceptam as requisições HTTP, middlewares de autenticação e de tratamento de erros, controllers que validam as entradas e services que concentram as regras fiscais, com acesso a dados via Prisma ORM sobre PostgreSQL. Toda a matemática tributária de 2026 é executada exclusivamente no servidor: IRPF com o redutor mensal da Lei nº 15.270/2025, contribuição previdenciária, Simples Nacional com Fator R (folha acumulada de 12 meses dividida pela receita acumulada; igual ou superior a 28% enquadra no Anexo III, abaixo disso no Anexo V, com comparação em centavos inteiros) e a transição CBS/IBS da Lei Complementar nº 214/2025. Profissões e parâmetros são lidos do banco de dados, de forma que atualizar uma alíquota é atualizar uma linha validada, sem tocar no código.

A validação é rigorosa e os erros são padronizados: renda menor ou igual a zero ou acima de R$ 15.000,00, custos negativos, profissão inexistente e ausência de folha/pró-labore para profissões com Fator R são rejeitados com status 400 e mensagem descritiva; recurso inexistente ou de outra conta responde 404; erros inesperados passam por um middleware único que responde 500 no mesmo formato { "error": "mensagem" }, sem vazar detalhes internos. O controle de acesso usa senhas com hash (bcrypt) e token JWT; cada usuário só acessa, exclui e envia por e-mail as próprias simulações, que ficam salvas no histórico com filtros, paginação, detalhe, exclusão e exportação em CSV. O comparativo pode ser exportado em PDF com gráfico PF × PJ, memória de cálculo, cabeçalho do NAF/Universidade Christus, data/hora de emissão e aviso de que os resultados são estimativas.

## Divisão em branches e integração

O desenvolvimento seguiu o procedimento padrão de fork e branch: a main do fork licyafreoli/Calculadora-Tributaria-NAF permaneceu como linha estável, inicialmente idêntica à base do professor (f5402a7), e todo o projeto completo foi desenvolvido na branch feat/licya-projeto-completo, em sete commits lógicos e temáticos (back-end, front-end, testes, Swagger/documentação, CI/deploy, especificação técnica e testes de autenticação/erros). A integração foi feita pelo PR #1, com execução automática do CI (jobs build-backend e build-frontend) e merge somente após o CI verde, gerando o commit de merge 7a56a84. Nenhum commit foi feito diretamente na main e o repositório do professor não foi alterado.

## Documentação da API e documentação no código

A API é documentada interativamente com Swagger/OpenAPI (15 operações), disponível em /docs (Swagger UI) e /openapi.json, com exemplos de requisição e resposta, e o contrato é validado automaticamente no CI. Além disso, o código possui comentários de documentação: foram adicionados cabeçalhos explicativos em 60 arquivos de rotas, controllers, serviços, middlewares e componentes, descrevendo a responsabilidade de cada arquivo, as rotas atendidas, as validações aplicadas e as propriedades recebidas pelos componentes, somando-se aos comentários já existentes nas regras fiscais e aos READMEs de cada camada.

## Requisito extra criado

Como requisito extra, além dos itens obrigatórios e opcionais, foi criado o gráfico de ponto de equilíbrio PF × PJ: a partir da simulação, o sistema projeta a carga tributária dos dois regimes para diferentes faixas de renda e mostra visualmente a partir de qual faturamento a Pessoa Jurídica passa a compensar, informação que não estava prevista no enunciado e que apoia diretamente a decisão do profissional atendido pelo NAF. Somam-se ainda a exportação do histórico em CSV, o tema claro/escuro na identidade azul, as páginas de FAQ e Sobre e o fluxo completo de autenticação com recuperação de senha.

## Testes e qualidade

A qualidade é garantida por 135 testes automatizados: no back-end, 99 testes de regressão e 8 testes de API com Jest + Supertest; no front-end, 20 testes de regressão e 8 testes de interface com React Testing Library, além de lint e build verificados. A integração contínua executa essas suítes a cada atualização, e o PR #1 foi integrado somente com os jobs build-backend e build-frontend verdes. A auditoria de acessibilidade Lighthouse, com meta mínima de 90, tem o print a anexar neste documento, sem reutilizar pontuações de terceiros.

## Interfaces do usuário

As figuras a seguir apresentam as principais telas da aplicação na identidade azul do projeto.

Figura 1 – Página inicial da Calculadora Tributária NAF.

Figura 2 – Tela de login com autenticação JWT.

Figura 3 – Página principal após o login.

Figura 4 – Formulário de cálculo como Pessoa Física.

Figura 5 – Formulário de cálculo como Pessoa Jurídica, com Fator R.

Figura 6 – Comparativo PF × PJ com gráfico e memória de cálculo.

Figura 7 – Histórico autenticado de simulações, com filtros e paginação.

Figura 8 – Página de perguntas frequentes (FAQ).

Figura 9 – Interface no tema escuro.

## Prints de código

As figuras a seguir apresentam trechos reais do código-fonte do repositório, evidenciando a separação em rotas, controllers e serviços, a validação, a documentação Swagger/OpenAPI, o componente do requisito extra e os testes automatizados.

Figura 10 – Rotas de simulações da API REST.

Figura 11 – Controller com validação de entradas e erros padronizados.

Figura 12 – Serviço de cálculo do Fator R.

Figura 13 – Documentação Swagger/OpenAPI da API.

Figura 14 – Componente do gráfico de ponto de equilíbrio (requisito extra).

Figura 15 – Testes de endpoints com Jest + Supertest.

# Dificuldades e Limitações

Uma das principais dificuldades do trabalho foi a interpretação correta e detalhada das regras tributárias de 2026 de cada profissão, já que a aplicação depende diretamente desses cálculos para apresentar um resultado confiável: tabela progressiva do IRPF com redutor mensal, alíquota efetiva do Simples Nacional por faixa de receita acumulada, Fator R com comparação em centavos inteiros e transição CBS/IBS. Outro desafio foi organizar essa lógica exclusivamente no servidor, de forma clara e testável, evitando repetição de código e facilitando futuras atualizações de parâmetros pelo banco de dados.

Também deve ser considerado o fato de o projeto ter sido desenvolvido individualmente, o que exigiu maior organização para conciliar planejamento, implementação de front-end e back-end, validação, testes, documentação e apresentação, sempre com divisão em branches, commits temáticos e integração por pull request com CI verde.

Quanto às limitações, a aplicação fica restrita às profissões previstas no escopo e ao faturamento mensal de até R$ 15.000,00, tem finalidade acadêmica e de orientação no atendimento do NAF, e não substitui uma análise tributária oficial nem emite guias de recolhimento. A publicação em nuvem e o envio real de e-mails dependem de contas e credenciais externas (Neon, Render, Vercel e SMTP), cuja configuração está pronta no repositório e cuja ativação é feita nas respectivas contas; sem credenciais SMTP, o envio de e-mail opera em modo simulado, respondendo 202 e informando que não foi enviado. O print da auditoria Lighthouse permanece a anexar.

# Conclusão

Com este trabalho, foi concluído o desenvolvimento completo e individual da aplicação Calculadora Tributária NAF, entregando todos os itens obrigatórios e opcionais previstos: front-end e back-end separados, cálculo PF × PJ exclusivamente no servidor com Fator R, redutor do IRPF e transição CBS/IBS, profissões e parâmetros servidos do banco de dados, validação rigorosa com erros padronizados, histórico autenticado, PDF comparativo, documentação interativa Swagger/OpenAPI, 135 testes automatizados com integração contínua verde, envio de e-mail pelo back-end e configuração de publicação em nuvem, além do requisito extra do gráfico de ponto de equilíbrio.

A entrega seguiu o procedimento padrão de fork, branch de desenvolvimento e pull request com CI verde antes do merge, com código comentado e documentação técnica detalhada, permitindo aplicar e integrar, em um cenário real de atendimento do NAF, os conhecimentos de frameworks web estudados ao longo do semestre e deixando uma base sólida e manutenível para as próximas equipes.



| Campo | Descrição |

|---|---|

| Projeto | Calculadora Tributária NAF — comparativo Pessoa Física (PF) × Pessoa Jurídica (PJ) |

| Disciplina | Desenvolvimento de Aplicações com Frameworks Web |

| Instituição | Universidade Christus |

| Professor | Prof. Me. Maurício Moreira Neto |

| Período | 2026.2 (Trabalho NP3) |

| Aluna | Licya Oliveira — matrícula 25.2.00114 — r.licyaoliveira@gmail.com |

| Equipe | Equipe Licya (trabalho individual) |

| Repositório | https://github.com/licyafreoli/Calculadora-Tributaria-NAF |

| Branch de desenvolvimento | feat/licya-projeto-completo (PR #1, merge 7a56a84) |

| Versão do documento | 2.0.0 — 16/12/2026 |



| Responsável | Atividade | Situação |

|---|---|---|

| Licya Oliveira | Leitura e análise do edital (itens obrigatórios e opcionais) | Concluído |

| Licya Oliveira | Levantamento dos requisitos da aplicação | Concluído |

| Licya Oliveira | Planejamento da estrutura do sistema (fork, branch e arquitetura) | Concluído |

| Licya Oliveira | Back-end: API REST, cálculo PF/PJ no servidor e Fator R (commit f2bad86) | Concluído |

| Licya Oliveira | Validação de entradas e tratamento padronizado de erros (f2bad86, 55dec3a) | Concluído |

| Licya Oliveira | Front-end azul responsivo e acessível, tema claro/escuro (93b716d) | Concluído |

| Licya Oliveira | Testes automatizados de back-end e de interface (35561ff, 55dec3a) | Concluído |

| Licya Oliveira | Documentação da API com Swagger/OpenAPI — 15 operações (3eb9c98) | Concluído |

| Licya Oliveira | Integração contínua e deploy em nuvem (6dc6d56) | Concluído |

| Licya Oliveira | Requisito extra: gráfico de ponto de equilíbrio PF × PJ | Concluído |

| Licya Oliveira | Comentários de documentação no código (60 arquivos) | Concluído |

| Licya Oliveira | Elaboração da documentação técnica com prints (21594a2 e revisão NP3) | Concluído |

| Licya Oliveira | Integração via PR #1 com CI verde e merge na main (7a56a84) | Concluído |

| Licya Oliveira | Apresentação NP3 (slides e roteiro) | Concluído |



| Identificador | Requisito | Classificação |

|---|---|---|

| RF01 | O sistema deve permitir o cadastro de usuários com senha armazenada com hash, nunca retornada. | Obrigatório |

| RF02 | O sistema deve permitir o login emitindo token JWT válido por 1 dia; rotas de simulação exigem o token. | Obrigatório |

| RF03 | O sistema deve listar as profissões ativas do catálogo, indicando quais utilizam o Fator R (GET /api/profissoes). | Obrigatório |

| RF04 | O sistema deve retornar os parâmetros tributários do ano informado (GET /api/parametros?ano=2026). | Obrigatório |

| RF05 | O sistema deve calcular no servidor a simulação PF × PJ (Fator R, redutor do IRPF, previdência e CBS/IBS), salvar e retornar o comparativo com memória de cálculo (POST /api/simulacoes). | Obrigatório |

| RF06 | O sistema deve limitar a renda mensal a R$ 15.000,00 e rejeitar renda menor ou igual a zero com status 400. | Obrigatório |

| RF07 | O sistema deve listar o histórico de simulações exclusivamente do usuário autenticado (GET /api/simulacoes). | Obrigatório |

| RF08 | O sistema deve filtrar o histórico por profissão e período e paginar os resultados. | Obrigatório |

| RF09 | O sistema deve consultar o detalhe de uma simulação salva (GET /api/simulacoes/:id). | Obrigatório |

| RF10 | O sistema deve excluir uma simulação da própria conta (DELETE /api/simulacoes/:id). | Obrigatório |

| RF11 | O sistema deve gerar o PDF comparativo com gráfico PF × PJ, memória de cálculo, cabeçalho do NAF/Universidade Christus, data/hora de emissão e aviso de estimativas. | Obrigatório |

| RF12 | O sistema deve permitir a exportação do histórico em CSV. | Obrigatório |

| RF13 | O sistema deve responder GET /health com status 200 para verificação de disponibilidade. | Obrigatório |

| RF14 | O sistema deve prever o Fator R por cenário mensal e calculá-lo pelo histórico real de 12 meses. | Obrigatório |

| RF15 | O sistema deve disponibilizar páginas públicas de FAQ e Sobre, com contato do NAF. | Obrigatório |

| RF16 | O sistema deve enviar o comparativo salvo por e-mail a partir do back-end. | Opcional |

| RF17 | O sistema deve enviar mensagem de contato ao NAF pelo back-end. | Opcional |

| RF18 | O sistema deve documentar interativamente a API em /docs (Swagger UI) e /openapi.json. | Opcional |

| RF19 | O sistema deve apresentar o gráfico de ponto de equilíbrio PF × PJ (requisito extra criado). | Opcional |

| RF20 | O sistema deve alternar e lembrar o tema claro/escuro da interface azul. | Opcional |



| Identificador | Requisito | Classificação |

|---|---|---|

| RNF01 | A aplicação deve ser desenvolvida utilizando ReactJS, com componentes funcionais e Hooks. | Obrigatório |

| RNF02 | O back-end deve ser uma API REST em Node.js/Express, em pasta separada, com rotas, controllers e regras de negócio (services) em arquivos distintos. | Obrigatório |

| RNF03 | A persistência deve utilizar PostgreSQL, com acesso mediado pelo ORM Prisma, migrations versionadas e seed de profissões e parâmetros de 2026. | Obrigatório |

| RNF04 | As regras de cálculo devem existir exclusivamente no back-end; o front-end apenas envia dados e exibe o resultado. | Obrigatório |

| RNF05 | Profissões e parâmetros tributários devem ser mantidos no banco de dados; alterar uma alíquota não exige alteração de código. | Obrigatório |

| RNF06 | A autenticação das rotas protegidas deve ser realizada por JSON Web Token (JWT), com senhas com hash (bcrypt) e segredos apenas em variáveis de ambiente. | Obrigatório |

| RNF07 | Todas as respostas de erro da API devem seguir o mesmo formato { "error": "mensagem" }, com status HTTP adequado (400, 401, 404, 413, 500, 503), sem vazar detalhes internos. | Obrigatório |

| RNF08 | CORS deve estar habilitado; porta e conexão do banco devem ser lidas de variáveis de ambiente, com .env.example versionado e .env fora do controle de versão. | Obrigatório |

| RNF09 | A interface deve ser clara, responsiva e acessível, utilizável em telas móveis e de computador, com auditoria Lighthouse de pontuação mínima 90 registrada no relatório técnico (print a anexar). | Obrigatório |

| RNF10 | O código deve utilizar nomes claros, organização modular e comentários de documentação nos arquivos de rotas, controllers, serviços e componentes. | Obrigatório |

| RNF11 | Devem existir testes automatizados de back-end (Jest + Supertest, mínimo de 8) e de front-end (React Testing Library, mínimo de 8), executados em integração contínua. | Opcional |

| RNF12 | Deve existir configuração de publicação em nuvem (front-end, back-end e banco) com deploy automático. | Opcional |

| RNF13 | O código-fonte deve ser armazenado no GitHub, com divisão em branches e integração por pull request com CI verde. | Obrigatório |

| RNF14 | A aplicação deve ser executável no momento da apresentação, inclusive com um único comando via Docker Compose. | Obrigatório |
