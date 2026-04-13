function getSecurePassword(passwordLength = 16) {
    let chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()+?><:{}[]";
    
    // Aplica filtros baseados nas opções selecionadas
    const uppercase = document.getElementById('uppercase').checked;
    const lowercase = document.getElementById('lowercase').checked;
    const numbers = document.getElementById('numbers').checked;
    const symbols = document.getElementById('symbols').checked;
    
    if (!uppercase) chars = chars.replace(/[A-Z]/g, '');
    if (!lowercase) chars = chars.replace(/[a-z]/g, '');
    if (!numbers) chars = chars.replace(/[0-9]/g, '');
    if (!symbols) chars = chars.replace(/[!@#$%^&*()+?><:{}[\]]/g, '');
    
    // Se nenhum tipo de caractere foi selecionado, usa todos
    if (chars.length === 0) {
        chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()+?><:{}[]";
        // Marca todas as checkboxes
        document.getElementById('uppercase').checked = true;
        document.getElementById('lowercase').checked = true;
        document.getElementById('numbers').checked = true;
        document.getElementById('symbols').checked = true;
    }
    
    let password = "";
    const array = new Uint8Array(passwordLength);
    window.crypto.getRandomValues(array);
    
    for (let i = 0; i < passwordLength; i++) {
        password += chars[array[i] % chars.length];
    }
    
    document.getElementById('password').value = password;
    updatePasswordStrength(password);
    
    return password;
}

function getSimplePassword(passwordLength = 12) {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()-+={}[]|";
    let password = "";
    
    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars.charAt(randomIndex);
    }
    
    document.getElementById('password').value = password;
    updatePasswordStrength(password);
    
    return password;
}

function updatePasswordStrength(password) {
    let strength = 0;
    const length = password.length;
    
    // Pontuação baseada no comprimento
    if (length >= 8) strength += 1;
    if (length >= 12) strength += 1;
    if (length >= 16) strength += 1;
    
    // Pontuação baseada na variedade de caracteres
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    // Atualiza a barra de força
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    let width = 0;
    let text = '';
    let color = '';
    
    if (strength <= 2) {
        width = 25;
        text = 'Fraca';
        color = '#ef4444';
    } else if (strength <= 4) {
        width = 50;
        text = 'Média';
        color = '#f59e0b';
    } else if (strength <= 6) {
        width = 75;
        text = 'Forte';
        color = '#10b981';
    } else {
        width = 100;
        text = 'Muito Forte';
        color = '#10b981';
    }
    
    strengthBar.style.width = `${width}%`;
    strengthBar.style.background = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

function copyToClipboard() {
    const passwordField = document.getElementById('password');
    passwordField.select();
    passwordField.setSelectionRange(0, 99999); // Para dispositivos móveis
    
    try {
        const successful = document.execCommand('copy');
        showNotification(successful ? 'Senha copiada com sucesso!' : 'Erro ao copiar senha');
    } catch (err) {
        // Método moderno usando Clipboard API
        navigator.clipboard.writeText(passwordField.value)
            .then(() => showNotification('Senha copiada com sucesso!'))
            .catch(() => showNotification('Erro ao copiar senha'));
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Gera uma senha inicial
    getSecurePassword();
    
    // Atualiza o valor exibido do comprimento
    const lengthSlider = document.getElementById('password-length');
    const lengthValue = document.getElementById('length-value');
    
    lengthSlider.addEventListener('input', function() {
        lengthValue.textContent = this.value;
    });
    
    // Botão de copiar
    document.getElementById('copy-btn').addEventListener('click', copyToClipboard);
    
    // Botão de gerar nova senha simples
    document.getElementById('generate-btn').addEventListener('click', function() {
        const length = parseInt(lengthSlider.value);
        getSimplePassword(length);
    });
    
    // Botão de gerar senha segura
    document.getElementById('secure-generate-btn').addEventListener('click', function() {
        const length = parseInt(lengthSlider.value);
        getSecurePassword(length);
    });
    
    // Botão de gerar senha rápida
    document.getElementById('simple-generate-btn').addEventListener('click', function() {
        const length = parseInt(lengthSlider.value);
        getSimplePassword(length);
    });
    
    // Atualiza força da senha quando as opções mudam
    const checkboxes = document.querySelectorAll('.checkbox-group input');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const currentPassword = document.getElementById('password').value;
            if (currentPassword) {
                updatePasswordStrength(currentPassword);
            }
        });
    });
});