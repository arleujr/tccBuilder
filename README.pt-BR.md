# tccBuilder

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-20.19+-green?logo=node.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

> **English documentation:** [README.md](README.md)
> <video align="right" width="450" src="https://github.com/user-attachments/assets/09774d8b-0b6f-4444-963a-bd22eb0fb475" controls="controls" muted="muted"></video>

O **tccBuilder** é uma aplicação web local desenvolvida de forma independente para automatizar e agilizar o preenchimento do arquivo editável de Trabalho de Conclusão de Curso disponibilizado pela disciplina FIT 499 do curso de Agronomia da Universidade Federal de Viçosa.

Ao analisar a estrutura padronizada do documento institucional, identifiquei uma oportunidade de aplicar meus conhecimentos em desenvolvimento de software em um contexto acadêmico real. Assim, criei esta ferramenta com dois propósitos principais:

* **Reduzir o tempo e o esforço dos estudantes** durante o preenchimento e a organização inicial do documento.
* **Consolidar experiência prática em desenvolvimento de software**, transformando uma necessidade acadêmica em um projeto funcional de portfólio.

A aplicação permite que o usuário insira os dados diretamente em um formulário no navegador e gere automaticamente um documento Microsoft Word no formato `.docx`, totalmente editável e baseado no modelo institucional.

> **Nota:** O desenvolvimento do tccBuilder ocorre concomitantemente à escrita do meu Trabalho de Conclusão de Curso. Embora avancem no mesmo período, o trabalho acadêmico é independente desta aplicação. O tccBuilder foi criado por iniciativa própria como uma solução prática e como projeto de portfólio em desenvolvimento de software.

---

## Tecnologias

* **Frontend:** React e Vite
* **Backend:** Node.js e Express
* **Geração de documentos:** Docxtemplater e PizZip
* **Template:** arquivo Microsoft Word com marcadores dinâmicos

---

## Estrutura do Projeto

```text
.
├── public/
│   └── logotcc.png
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── server.js
├── template.docx
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── README.pt-BR.md
└── LICENSE
```

O arquivo `template.docx` contém os marcadores utilizados pelo backend para inserir os dados informados no formulário.

Exemplos:

```text
<<NOME_AUTOR>>
<<TITULO>>
<<ORIENTADOR>>
<<COORIENTADOR_A>>
<<COORIENTADOR_B>>
<<TEXTO_RESUMO>>
<<TEXTO_INTRODUCAO>>
```

---

## Como Executar Localmente

### Pré-requisitos

* Node.js 20.19 ou superior
* npm
* Git

### Instalação

Clone o repositório:

```bash
git clone https://github.com/arleujr/tccBuilder.git
cd tccBuilder
```

Instale as dependências:

```bash
npm ci
```

### Iniciar o backend

Em um terminal, execute:

```bash
node server.js
```

O backend será iniciado em:

```text
http://localhost:3000
```

### Iniciar o frontend

Em outro terminal, execute:

```bash
npm run dev
```

Acesse a aplicação em:

```text
http://localhost:5173
```

---

## Gerar o Build

Para gerar os arquivos de produção do frontend:

```bash
npm run build
```

Os arquivos serão criados na pasta `dist`.

---

## Como a Geração Funciona

O frontend envia os campos preenchidos para o servidor executado localmente.

O backend recebe os dados, abre o arquivo `template.docx`, substitui os marcadores correspondentes e devolve um novo documento Word para download.

O arquivo gerado continua totalmente editável no Microsoft Word ou em outro editor compatível com o formato `.docx`.

---

## Limitações

O tccBuilder utiliza um template específico da disciplina FIT 499.

A aplicação não realiza revisão acadêmica dos textos, correção automática de referências ou validação completa das normas de formatação.

O usuário deve conferir o arquivo gerado antes da entrega oficial do trabalho.

---

## Próximos Passos

* Implementar regras mais rígidas de formatação, garantindo que cada seção seja posicionada corretamente no documento final, sem quebras indevidas de página ou espaços desnecessários.

* Integrar a aplicação [RefEngine](https://github.com/arleujr/RefEngine) por meio de uma API, permitindo a geração automática de referências bibliográficas a partir de arquivos PDF, BibTeX ou RIS e sua inserção no documento final do TCC.

* Preparar uma versão distribuível da aplicação, com instalação e inicialização simplificadas, permitindo que outros estudantes utilizem o tccBuilder sem precisar configurar um ambiente de desenvolvimento, clonar o repositório ou executar comandos no terminal.

* Adicionar testes automatizados e um pipeline de integração contínua para aumentar a confiabilidade do projeto.

---

## Privacidade

A aplicação funciona localmente.

Os dados preenchidos são enviados somente entre o navegador e o servidor executado no próprio computador. Não há banco de dados, armazenamento em nuvem ou envio dos textos acadêmicos para serviços externos.

---

## Autor

Desenvolvido por **Arleu Júnior**

[![GitHub](https://img.shields.io/badge/GitHub-arleujr-181717?logo=github)](https://github.com/arleujr)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Arleu%20Júnior-0A66C2?logo=linkedin)](https://www.linkedin.com/in/arleujunior/)

---

## Licença

Este projeto é distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais informações.
