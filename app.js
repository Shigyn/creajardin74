(() => {
  const mois = [...document.querySelectorAll('#pelouse button')];
  const fiches = [...document.querySelectorAll('.fiche')];
  mois.forEach((b, n) => b.addEventListener('click', () => {
    mois.forEach((x, i) => x.setAttribute('aria-pressed', String(i === n)));
    fiches.forEach((f, i) => { f.hidden = i !== n; });
  }));

  const form = document.getElementById('formulaire');
  if (form) {
    const retour = form.querySelector('.retour');
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!form.nom.value.trim() || !form.tel.value.trim()) { retour.textContent = 'Indiquez votre nom et votre téléphone pour être rappelé.'; return; }
      retour.textContent = 'C’est un aperçu : sur le vrai site, la demande arrivera directement chez vous.';
      form.reset();
    });
  }
})();
