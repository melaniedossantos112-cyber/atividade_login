document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.querySelector('form');

    formulario.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede a página de atualizar

        // Captura os dados usando exatamente os IDs do seu HTML
        const dados = {
            nome: document.getElementById('nome').value,
            dataNascimento: document.getElementById('idade').value,
            cpf: document.getElementById('email').value, // Seu HTML usa id="email" no CPF
            telefone: document.getElementById('telefone').value,
            rua: document.getElementById('rua').value,
            bairro: document.getElementById('bairro').value,
            cidade: document.getElementById('cidade').value,
            cep: document.getElementById('cep').value,
            estado: document.getElementById('estado').value
        };

        // Salva tudo no navegador
        localStorage.setItem('dadosFormulario', JSON.stringify(dados));

        // Mostra a mensagem de confirmação
        alert('Sucesso! As informações foram salvas.');

        // Limpa a tela após enviar
        formulario.reset();
    });
});

