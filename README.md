# tccBuilder

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-20.19+-green?logo=node.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

> **Portuguese documentation:** [README.pt-BR.md](README.pt-BR.md)
> <video align="right" width="450" src="https://github.com/user-attachments/assets/09774d8b-0b6f-4444-963a-bd22eb0fb475" controls="controls" muted="muted"></video>

**tccBuilder** is a local web application independently developed to automate and streamline the completion of the editable Undergraduate Thesis template provided by the FIT 499 course in the Agronomy program at the Universidade Federal de Viçosa.

After analyzing the standardized structure of the institutional document, I identified an opportunity to apply my software development knowledge to a real academic context. I created this tool with two main goals:

* **Reduce the time and effort required from students** during the initial completion and organization of the document.
* **Strengthen practical software development experience** by transforming an academic need into a functional portfolio project.

The application allows users to enter their academic information through a form in the browser and automatically generate a Microsoft Word document in `.docx` format. The generated file remains fully editable and is based on the institutional template.

> **Note:** tccBuilder is being developed concurrently with the writing of my own Undergraduate Thesis. Although both projects are progressing during the same period, the academic research is independent of this application. tccBuilder was created on my own initiative as a practical solution and as a software development portfolio project.

---

## Technologies

* **Frontend:** React and Vite
* **Backend:** Node.js and Express
* **Document generation:** Docxtemplater and PizZip
* **Template:** Microsoft Word document containing dynamic placeholders

---

## Project Structure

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

The `template.docx` file contains the placeholders used by the backend to insert the information submitted through the form.

Examples:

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

## Running the Application Locally

### Prerequisites

* Node.js 20.19 or later
* npm
* Git

### Installation

Clone the repository:

```bash
git clone https://github.com/arleujr/tccBuilder.git
cd tccBuilder
```

Install the dependencies:

```bash
npm ci
```

### Start the Backend

In one terminal, run:

```bash
node server.js
```

The backend will be available at:

```text
http://localhost:3000
```

### Start the Frontend

In another terminal, run:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

---

## Production Build

To generate the frontend production build, run:

```bash
npm run build
```

The generated files will be stored in the `dist` directory.

---

## How Document Generation Works

The frontend sends the completed form fields to the server running on the local machine.

The backend receives the data, opens the `template.docx` file, replaces the corresponding placeholders, and returns a new Microsoft Word document for download.

The generated document remains fully editable in Microsoft Word or any other editor compatible with the `.docx` format.

---

## Limitations

tccBuilder uses a template specifically designed for the FIT 499 course.

The application does not review the academic quality of the submitted text, automatically correct references, or provide complete validation against formatting standards.

Users should review the generated document before submitting the final version of their thesis.

---

## Next Steps

* Implement stricter formatting rules to ensure that each section is positioned correctly in the final document, without unintended page breaks or unnecessary spacing.

* Integrate the [RefEngine](https://github.com/arleujr/RefEngine) application through an API, enabling the automatic generation of bibliographic references from PDF, BibTeX, or RIS files and their insertion into the final thesis document.

* Prepare a distributable version of the application with a simplified installation and startup process, allowing other students to use tccBuilder without configuring a development environment, cloning the repository, or running terminal commands.

* Add automated tests and a continuous integration pipeline to improve project reliability.

---

## Privacy

The application runs locally.

The information entered by the user is exchanged only between the browser and the server running on the same computer. There is no database, cloud storage, or transfer of academic content to external services.

---

## Author

Developed by **Arleu Júnior**

[![GitHub](https://img.shields.io/badge/GitHub-arleujr-181717?logo=github)](https://github.com/arleujr)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Arleu%20Júnior-0A66C2?logo=linkedin)](https://www.linkedin.com/in/arleujunior/)

---

## License

This project is distributed under the MIT License. See the [LICENSE](LICENSE) file for more information.
