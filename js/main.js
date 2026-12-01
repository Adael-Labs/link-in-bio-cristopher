if (window.lucide) {
  lucide.createIcons();
}

// Configura aquí tus enlaces fijos antes de subir el proyecto a GitHub
const profileConfig = {
  portfolio: 'https://cristophervasquez.dev',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  getonboard: 'https://www.getonbrd.com',
  email: 'cristopher.vasquez@dev.cl',
  cvFile: 'assets/docs/CV-Cristopher-Vasquez.pdf'
};

document.addEventListener('DOMContentLoaded', () => {
  const portfolioBtn = document.getElementById('portfolio-direct-btn');
  const linkedinBtn = document.getElementById('linkedin-direct-btn');
  const githubBtn = document.getElementById('github-direct-btn');
  const emailBtn = document.getElementById('email-direct-btn');
  const getonboardBtn = document.getElementById('getonboard-direct-btn');
  const cvBtn = document.getElementById('cv-download-btn');

  const footerLinkedin = document.getElementById('footer-linkedin-link');
  const footerGithub = document.getElementById('footer-github-link');
  const footerGetonboard = document.getElementById('footer-getonboard-link');
  const footerPortfolio = document.getElementById('footer-portfolio-link');

  if (portfolioBtn) portfolioBtn.href = profileConfig.portfolio;
  if (linkedinBtn) linkedinBtn.href = profileConfig.linkedin;
  if (githubBtn) githubBtn.href = profileConfig.github;
  if (emailBtn) {
    emailBtn.href = `mailto:${profileConfig.email}?subject=Contacto%20desde%20Link%20in%20Bio`;
  }
  if (getonboardBtn) getonboardBtn.href = profileConfig.getonboard;
  if (cvBtn) cvBtn.href = profileConfig.cvFile;

  if (footerLinkedin) footerLinkedin.href = profileConfig.linkedin;
  if (footerGithub) footerGithub.href = profileConfig.github;
  if (footerGetonboard) footerGetonboard.href = profileConfig.getonboard;
  if (footerPortfolio) footerPortfolio.href = profileConfig.portfolio;
});

function toggleBackgroundFX() {
  const label = document.getElementById('fx-label');
  const indicator = document.getElementById('fx-indicator');

  if (fxLevel === 'high') {
    fxLevel = 'subtle';
    label.textContent = 'FX: SUTIL';
    indicator.classList.replace('bg-purple-400', 'bg-slate-500');
    showToast('Fondo de código en modo sutil');
  } else {
    fxLevel = 'high';
    label.textContent = 'FX: ON';
    indicator.classList.replace('bg-slate-500', 'bg-purple-400');
    showToast('Fondo de código activado');
  }
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('projects-modal');
  }
});

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  toastMsg.textContent = message;

  toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
  }, 2600);
}
document.addEventListener(
  'click',
  (e) => {
    const emailBtn = e.target.closest('#email-direct-btn');
    if (!emailBtn) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1&to=' +
      encodeURIComponent('cristopher.vasquez2@virginiogomez.cl') +
      '&su=' +
      encodeURIComponent('Contacto desde Link in Bio');

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  },
  true
);
