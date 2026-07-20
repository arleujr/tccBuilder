import { saveAs } from 'file-saver';
import { useState } from 'react';

const initialFormData = {
  NOME_AUTOR: '',
  TITULO: '',
  ANO: '',
  DATA_APROVACAO: '',
  ORIENTADOR: '',
  TEM_COORIENTADOR: false,
  COORIENTADOR_A: '',
  COORIENTADOR_B: '',
  TEM_AGRADECIMENTOS: false,
  AGRADECIMENTOS: '',
  TEM_EPIGRAFE: false,
  TEXTO_EPIGRAFE: '',
  AUTOR_EPIGRAFE: '',
  SOBRE_AUTOR: '',
  MES_ANO: '',
  TEXTO_RESUMO: '',
  PALAVRAS_CHAVES: '',
  TITLE: '',
  TEXTO_ABSTRACT: '',
  KEYWORDS: '',
  TEXTO_INTRODUCAO: '',
  TEXTO_REVISAO: '',
  TEXTO_MATERIAL: '',
  TEXTO_RESULTADOS: '',
  TEXTO_CONCLUSAO: '',
  TEXTO_REFERENCIA: '',
  TEM_DEDICATORIA: false,
  FRASE_DEDICATORIA: '',
};

function App() {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = ({ target }) => {
    const { name, value, type, checked } = target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const generateDocument = async () => {
    try {
      const response = await fetch('http://localhost:3000/gerar-tcc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('The server could not generate the document.');
      }

      const documentBlob = await response.blob();
      saveAs(
        documentBlob,
        `TCC_${formData.NOME_AUTOR || 'Formatado'}.docx`,
      );
      alert('TCC Gerado com Sucesso!');
    } catch (error) {
      console.error('Document generation failed:', error);
      alert(
        'Erro ao gerar o arquivo. Verifique se a API (Backend) está rodando.',
      );
    }
  };

  return (
    <div
      style={{
        padding: '40px',
        maxWidth: '800px',
        margin: '0 auto',
        fontFamily: 'Arial',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <img
          src="/logotcc.png"
          alt="tccBuilder"
          style={{ width: '120px' }}
        />
      </div>

      <p
        style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '30px',
        }}
      >
        Preencha os dados e obtenha seu arquivo formatado.
      </p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div style={cardStyle}>
          <h3>Capa e Aprovação</h3>
          <input
            type="text"
            name="NOME_AUTOR"
            value={formData.NOME_AUTOR}
            placeholder="Seu Nome Completo"
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            type="text"
            name="TITULO"
            value={formData.TITULO}
            placeholder="Título da Monografia"
            onChange={handleChange}
            maxLength={150}
            style={inputStyle}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              name="ANO"
              value={formData.ANO}
              placeholder="Ano (Ex: 26)"
              onChange={handleChange}
              maxLength={2}
              style={{ ...inputStyle, flex: 1 }}
            />
            <input
              type="text"
              name="DATA_APROVACAO"
              value={formData.DATA_APROVACAO}
              placeholder="Data de Aprovação (Ex: 18 de outubro de 2026)"
              onChange={handleChange}
              style={{ ...inputStyle, flex: 2 }}
            />
          </div>
        </div>

        <div style={cardStyle}>
          <h3>Orientação</h3>
          <input
            type="text"
            name="ORIENTADOR"
            value={formData.ORIENTADOR}
            placeholder="Nome do Orientador"
            onChange={handleChange}
            style={inputStyle}
          />
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              name="TEM_COORIENTADOR"
              checked={formData.TEM_COORIENTADOR}
              onChange={handleChange}
            />
            Incluir Coorientadores?
          </label>
          {formData.TEM_COORIENTADOR && (
            <div
              style={{
                display: 'flex',
                gap: '10px',
                marginTop: '10px',
              }}
            >
              <input
                type="text"
                name="COORIENTADOR_A"
                value={formData.COORIENTADOR_A}
                placeholder="Coorientador 1"
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="text"
                name="COORIENTADOR_B"
                value={formData.COORIENTADOR_B}
                placeholder="Coorientador 2 (Opcional)"
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          )}
        </div>

        <div style={cardStyle}>
          <h3>Páginas Opcionais</h3>
          <label style={checkboxLabelStyle}>
  <input
    type="checkbox"
    name="TEM_DEDICATORIA"
    checked={formData.TEM_DEDICATORIA}
    onChange={handleChange}
  />
  Página de Dedicatória
</label>

{formData.TEM_DEDICATORIA && (
  <textarea
    name="FRASE_DEDICATORIA"
    value={formData.FRASE_DEDICATORIA}
    placeholder="Texto da dedicatória"
    onChange={handleChange}
    rows={3}
    style={inputStyle}
  />
)}

          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              name="TEM_AGRADECIMENTOS"
              checked={formData.TEM_AGRADECIMENTOS}
              onChange={handleChange}
            />
            Página de Agradecimentos
          </label>
          {formData.TEM_AGRADECIMENTOS && (
            <textarea
              name="AGRADECIMENTOS"
              value={formData.AGRADECIMENTOS}
              placeholder="A Deus, aos meus pais..."
              onChange={handleChange}
              rows={3}
              style={inputStyle}
            />
          )}

          <label
            style={{ ...checkboxLabelStyle, marginTop: '10px' }}
          >
            <input
              type="checkbox"
              name="TEM_EPIGRAFE"
              checked={formData.TEM_EPIGRAFE}
              onChange={handleChange}
            />
            Página de Epígrafe (Citação)
          </label>
          {formData.TEM_EPIGRAFE && (
            <div style={{ marginTop: '10px' }}>
              <textarea
                name="TEXTO_EPIGRAFE"
                value={formData.TEXTO_EPIGRAFE}
                placeholder="O único lugar aonde o sucesso vem antes..."
                onChange={handleChange}
                rows={2}
                style={inputStyle}
              />
              <input
                type="text"
                name="AUTOR_EPIGRAFE"
                value={formData.AUTOR_EPIGRAFE}
                placeholder="Autor da frase (Ex: Albert Einstein)"
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          )}
        </div>

        <div style={cardStyle}>
          <h3>Resumo</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              name="SOBRE_AUTOR"
              value={formData.SOBRE_AUTOR}
              placeholder="Seu Sobrenome (MAIÚSCULO)"
              onChange={handleChange}
              style={inputStyle}
            />
            <input
              type="text"
              name="MES_ANO"
              value={formData.MES_ANO}
              placeholder="Mês/Ano (Ex: outubro de 2026)"
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <h4 style={{ margin: '10px 0 5px' }}>Resumo</h4>
          <textarea
            name="TEXTO_RESUMO"
            value={formData.TEXTO_RESUMO}
            placeholder="Texto do resumo..."
            onChange={handleChange}
            rows={4}
            style={inputStyle}
          />
          <input
            type="text"
            name="PALAVRAS_CHAVES"
            value={formData.PALAVRAS_CHAVES}
            placeholder="Palavras-chave (Ex: Planta; Nutrição.)"
            onChange={handleChange}
            style={inputStyle}
          />

          <h4 style={{ margin: '10px 0 5px' }}>
            Abstract (English)
          </h4>
          <input
            type="text"
            name="TITLE"
            value={formData.TITLE}
            placeholder="Title in English"
            onChange={handleChange}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_ABSTRACT"
            value={formData.TEXTO_ABSTRACT}
            placeholder="Abstract text..."
            onChange={handleChange}
            rows={4}
            style={inputStyle}
          />
          <input
            type="text"
            name="KEYWORDS"
            value={formData.KEYWORDS}
            placeholder="Keywords (Ex: Plant; Nutrition.)"
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={cardStyle}>
          <h3>O Corpo do Trabalho</h3>
          <textarea
            name="TEXTO_INTRODUCAO"
            value={formData.TEXTO_INTRODUCAO}
            placeholder="1. INTRODUÇÃO"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_REVISAO"
            value={formData.TEXTO_REVISAO}
            placeholder="2. REVISÃO DE LITERATURA"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_MATERIAL"
            value={formData.TEXTO_MATERIAL}
            placeholder="3. MATERIAL E MÉTODOS"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_RESULTADOS"
            value={formData.TEXTO_RESULTADOS}
            placeholder="4. RESULTADOS E DISCUSSÃO"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_CONCLUSAO"
            value={formData.TEXTO_CONCLUSAO}
            placeholder="5. CONCLUSÕES"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
          <textarea
            name="TEXTO_REFERENCIA"
            value={formData.TEXTO_REFERENCIA}
            placeholder="REFERÊNCIAS"
            onChange={handleChange}
            rows={5}
            style={inputStyle}
          />
        </div>

        <button
          type="button"
          onClick={generateDocument}
          style={buttonStyle}
        >
          Gerar e Baixar TCC
        </button>

        <div
          style={{
            textAlign: 'center',
            marginTop: '30px',
            color: '#777',
            fontSize: '14px',
          }}
        >
          Developed by Arleu Júnior
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  border: '1px solid #ddd',
  padding: '20px',
  borderRadius: '8px',
  backgroundColor: '#f9f9f9',
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '10px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  boxSizing: 'border-box',
};

const checkboxLabelStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontWeight: 'bold',
  color: '#444',
  cursor: 'pointer',
};

const buttonStyle = {
  padding: '15px',
  backgroundColor: '#0056b3',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '18px',
  cursor: 'pointer',
  fontWeight: 'bold',
  width: '100%',
  marginTop: '10px',
};

export default App;
