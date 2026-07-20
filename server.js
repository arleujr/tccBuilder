import cors from 'cors';
import Docxtemplater from 'docxtemplater';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PizZip from 'pizzip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 3000;
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

app.use(
  cors({
    origin: allowedOrigins,
  }),
);

app.use(
  express.json({
    limit: '10mb',
  }),
);

function createTemplateData(payload) {
  return {
    ...payload,
    // The Word template uses TEXT_ABSTRACT, while the form uses TEXTO_ABSTRACT.
    TEXT_ABSTRACT: payload.TEXTO_ABSTRACT ?? '',
  };
}

app.get('/health', (_request, response) => {
  response.json({
    status: 'ready',
    application: 'tccBuilder',
    version: '1.0.0',
  });
});

app.post('/gerar-tcc', (request, response) => {
  try {
    const templatePath = path.resolve(__dirname, 'template.docx');
    const templateContent = fs.readFileSync(templatePath);
    const zip = new PizZip(templateContent);

    const document = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
      delimiters: {
        start: '<<',
        end: '>>',
      },
      nullGetter: () => '',
    });

    document.render(createTemplateData(request.body));

    const output = document.getZip().generate({
      type: 'nodebuffer',
      compression: 'DEFLATE',
    });

    response.setHeader(
      'Content-Disposition',
      'attachment; filename="TCC_Formatado.docx"',
    );
    response.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    response.send(output);
  } catch (error) {
    console.error('Document generation failed:', error);

    response.status(500).json({
      error: 'Unable to generate the document.',
    });
  }
});

app.listen(port, () => {
  console.log(`tccBuilder API is running on port ${port}.`);
});
