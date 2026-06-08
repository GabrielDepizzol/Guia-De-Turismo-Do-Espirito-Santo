// ===========================
// POP-UP DE BOAS-VINDAS
// ===========================

const popup = document.createElement('div');
popup.id = 'popup-boas-vindas';
popup.innerHTML = `
  <div id="popup-conteudo">
    <span id="popup-icone">🌿</span>
    <h2>Bem-vindo ao Guia Turístico do Espírito Santo!</h2>
    <p>Descubra os lugares mais incríveis do nosso estado, de praias paradisíacas às serras encantadoras.</p>
    <button id="popup-fechar">Explorar agora →</button>
  </div>
`;
document.body.appendChild(popup);

document.getElementById('popup-fechar').addEventListener('click', () => {
  popup.classList.add('popup-saindo');
  setTimeout(() => popup.remove(), 400);
});

popup.addEventListener('click', (e) => {
  if (e.target === popup) {
    popup.classList.add('popup-saindo');
    setTimeout(() => popup.remove(), 400);
  }
});


// ===========================
// MODO ESCURO
// ===========================

const btnDarkMode = document.createElement('button');
btnDarkMode.id = 'btn-dark-mode';
btnDarkMode.title = 'Alternar modo escuro';
btnDarkMode.innerHTML = '🌙';
document.body.appendChild(btnDarkMode);

if (localStorage.getItem('darkMode') === 'on') {
  document.body.classList.add('dark-mode');
  btnDarkMode.innerHTML = '☀️';
}

btnDarkMode.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  btnDarkMode.innerHTML = isDark ? '☀️' : '🌙';
  localStorage.setItem('darkMode', isDark ? 'on' : 'off');
});
