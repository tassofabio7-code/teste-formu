// ==================== Seleciona o formulário ====================
const form = document.getElementById('contact-form');

// ==================== URL do seu Google Apps Script ====================
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz3sQkZbGQzcBJw1CdEECZz3tMSJrGLm0Y9Ixngxs4BoD1MEi05tKE1lch2J1cn8ssS/exec';

// ==================== Função de envio ====================
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // evita recarregar a página

  // Pega os dados do formulário
  const data = {
    nome: form.nome.value,
    cidade: form.cidade.value,
    email: form.email.value,
    telefone: form.telefone.value,
    plano: form.plano.value
  };

  try {
    // Envia os dados para o Google Sheets
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });

    const result = await response.json();

    if(result.result === "success"){
      alert('Formulário enviado com sucesso! Obrigado.');
      form.reset(); // limpa o formulário
    } else {
      alert('Ocorreu um erro: ' + result.message);
    }

  } catch(err) {
    console.error('Erro ao enviar formulário:', err);
    alert('Ocorreu um erro ao enviar. Tente novamente mais tarde.');
  }
});
