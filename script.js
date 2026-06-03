document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');

    // Recupera o e-mail salvo se o usuário marcou "Lembrar de mim" anteriormente
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
    }

    // Gerencia o envio do formulário
    loginForm.addEventListener('submit', (event) => {
        // Evita que a página recarregue e limpe os dados antes de salvar
        event.preventDefault();

        const emailValue = emailInput.value;
        const rememberMeCheckbox = document.querySelector('.remember-me input');

        // Se "Lembrar de mim" estiver marcado, salva o e-mail. Se não, apaga do histórico.
        if (rememberMeCheckbox && rememberMeCheckbox.checked) {
            localStorage.setItem('userEmail', emailValue);
        } else {
            localStorage.removeItem('userEmail');
        }

        // Simula o redirecionamento para outra página do seu sistema
        // Altere "dashboard.html" para o nome do arquivo da sua nova tela
        window.location.href = 'dashboard.html';
    });
});
