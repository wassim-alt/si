const QUESTIONS = [
  {
    category: "BÊTE À CORNES",
    system: "PORTAIL AUTOMATISÉ",
    question: "Dans le diagramme « Bête à cornes » d'un portail automatisé, quelle réponse correspond à « Sur quoi agit-il ? »",
    options: [
      "Sur les véhicules ou piétons demandant l'accès",
      "Sur la télécommande radio 433 MHz",
      "Sur la batterie de secours 12 V",
      "Sur le compteur électrique du logement"
    ],
    correct: 0,
    explanation: "La matière d'œuvre sur laquelle agit le système est l'élément modifié par son action."
  },
  {
    category: "PIEUVRE / APTE",
    system: "ROBOT ASPIRATEUR",
    question: "Dans un diagramme Pieuvre (APTE) d'un robot aspirateur, qu'est-ce qui caractérise une Fonction Principale (FP) ?",
    options: [
      "Elle relie uniquement le système à la prise secteur",
      "Elle relie deux éléments du milieu extérieur à travers le système",
      "Elle fixe la référence commerciale du filtre HEPA",
      "Elle remplace le cahier des charges fonctionnel"
    ],
    correct: 1,
    explanation: "Une FP relie deux milieux extérieurs à travers le système."
  },
  {
    category: "FP / FC",
    system: "DRONE QUADRICOPTÈRE",
    question: "Pour un drone, l'exigence « Résister à des rafales de vent jusqu'à 35 km/h » correspond à :",
    options: ["Une Fonction Principale (FP)", "Une solution constructive d'hélice", "Une Fonction Contrainte (FC)", "Une donnée de sortie SADT"],
    correct: 2,
    explanation: "Une FC traduit l'adaptation du système à un élément du milieu extérieur."
  },
  {
    category: "CRITÈRES & NIVEAUX",
    system: "STORE AUTOMATIQUE",
    question: "Dans le CdCF d'un store automatique, pour « Seuil de repli au vent : 40 km/h », quels sont le critère et le niveau ?",
    options: [
      "Critère : 40 km/h — Niveau : store",
      "Critère : vitesse du vent de repli — Niveau : 40 km/h",
      "Critère : toile acrylique — Niveau : IP54",
      "Critère : moteur tubulaire — Niveau : 230 V"
    ],
    correct: 1,
    explanation: "Le critère est la grandeur observable ; le niveau est la valeur cible."
  },
  {
    category: "FAST",
    system: "CAFETIÈRE EXPRESSO",
    question: "En lisant un diagramme FAST de gauche à droite, quelle question relie une fonction à sa solution technique ?",
    options: ["Pourquoi ?", "Comment ?", "Combien ?", "Où ?"],
    correct: 1,
    explanation: "De gauche à droite, FAST répond à « Comment ? »."
  },
  {
    category: "SADT / A-0",
    system: "PORTAIL AUTOMATISÉ",
    question: "Sur un actigramme SADT (A-0), où se situent l'énergie électrique, les consignes et les réglages ?",
    options: ["En haut du bloc (données de contrôle)", "À gauche uniquement", "À droite", "En dehors du périmètre"],
    correct: 0,
    explanation: "Les flèches entrant par le haut représentent les données de contrôle."
  },
  {
    category: "CHAÎNE FONCTIONNELLE",
    system: "TROTTINETTE ÉLECTRIQUE",
    question: "Quel bloc transforme l'énergie électrique en mouvement ?",
    options: ["Acquérir", "Traiter", "Convertir", "Communiquer"],
    correct: 2,
    explanation: "Le bloc Convertir transforme l'énergie (ex. moteur)."
  },
  {
    category: "CdCF",
    system: "ROBOT ASPIRATEUR",
    question: "Quel élément appartient légitimement à un Cahier des Charges Fonctionnel (CdCF) ?",
    options: ["« Autonomie ≥ 90 min sur sol dur »", "« Microcontrôleur STM32F401 »", "« Visserie inox M4×12 »", "« PCB 4 couches »"],
    correct: 0,
    explanation: "Le CdCF fixe des performances vérifiables sans imposer un composant précis."
  },
  {
    category: "DIAGNOSTIC",
    system: "STORE AUTOMATIQUE",
    question: "Le store s'ouvre mais ne se ferme plus : quelle vérification prioriser ?",
    options: ["La fonction « Acquérir / Détecter » (capteurs de fin de course)", "La couleur de la notice", "La Bête à cornes", "Le numéro de série"],
    correct: 0,
    explanation: "Un défaut d'arrêt directionnel oriente vers l'acquisition d'état/position."
  },
  {
    category: "SADT / A-0",
    system: "DRONE QUADRICOPTÈRE",
    question: "Quelle est la différence entre MOE et MOS sur le bloc A-0 ?",
    options: ["Aucune", "La sortie reflète l'état final / valeur ajoutée", "L'entrée est toujours hydraulique", "La sortie est le support"],
    correct: 1,
    explanation: "Le système modifie l'état de la matière d'œuvre entre l'entrée (MOE) et la sortie (MOS)."
  }
];

let currentIndex = -1;
const answers = Array(QUESTIONS.length).fill(null);

const dialTicks = document.getElementById('dial-ticks');
const dialNumber = document.getElementById('dial-number');
const dialLabel = document.getElementById('dial-label');
const categoryPill = document.getElementById('category-pill');
const liveScore = document.getElementById('live-score');
const topProgress = document.getElementById('top-progress');

const viewCover = document.getElementById('view-cover');
const viewQuestion = document.getElementById('view-question');
const viewResults = document.getElementById('view-results');

const qSystem = document.getElementById('q-system');
const qStatusTag = document.getElementById('q-status-tag');
const qText = document.getElementById('q-text');
const qOptions = document.getElementById('q-options');
const qFeedback = document.getElementById('q-feedback');
const qFeedbackTitle = document.getElementById('q-feedback-title');
const qFeedbackText = document.getElementById('q-feedback-text');

const navCounter = document.getElementById('nav-counter');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnPlan = document.getElementById('btn-plan');
const planModal = document.getElementById('plan-modal');
const planGrid = document.getElementById('plan-grid');

function buildDialTicks() {
  let markup = '';
  for (let i = 0; i < 24; i++) {
    const angle = (i * 360) / 24;
    const isMajor = i % 6 === 0;
    const r1 = isMajor ? 41 : 44;
    const rad = (angle * Math.PI) / 180;
    const x1 = 50 + r1 * Math.cos(rad);
    const y1 = 50 + r1 * Math.sin(rad);
    const x2 = 50 + 48 * Math.cos(rad);
    const y2 = 50 + 48 * Math.sin(rad);
    markup += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#1d29d6' : '#64748b'}" stroke-width="${isMajor ? '2' : '1'}" opacity="0.65" />`;
  }
  dialTicks.innerHTML = markup;
}

function getScore() {
  return answers.reduce((acc, val, idx) => acc + (val === QUESTIONS[idx].correct ? 1 : 0), 0);
}

function triggerCardAnim() {
  const card = document.getElementById('main-card');
  card.classList.remove('slide-fade');
  void card.offsetWidth;
  card.classList.add('slide-fade');
}

function render() {
  const score = getScore();
  liveScore.textContent = `${score} / ${QUESTIONS.length}`;

  viewCover.classList.add('hidden');
  viewQuestion.classList.add('hidden');
  viewResults.classList.add('hidden');

  if (currentIndex === -1) {
    viewCover.classList.remove('hidden');
    dialNumber.textContent = '00';
    dialLabel.textContent = 'ACCUEIL';
    categoryPill.textContent = "SCIENCES DE L'INGÉNIEUR • ANALYSE FONCTIONNELLE";
    navCounter.textContent = `0 / ${QUESTIONS.length}`;
    topProgress.style.width = '0%';
    btnPrev.disabled = true;
    btnNext.textContent = 'Commencer →';
  } else if (currentIndex < QUESTIONS.length) {
    const q = QUESTIONS[currentIndex];
    const selected = answers[currentIndex];
    viewQuestion.classList.remove('hidden');

    dialNumber.textContent = String(currentIndex + 1).padStart(2, '0');
    dialLabel.textContent = `Q${String(currentIndex + 1).padStart(2, '0')}`;
    categoryPill.textContent = q.category;
    navCounter.textContent = `${currentIndex + 1} / ${QUESTIONS.length}`;
    topProgress.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;

    qSystem.textContent = `SYSTÈME : ${q.system}`;
    qText.textContent = q.question;

    const letters = ['A', 'B', 'C', 'D'];
    qOptions.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';

      if (selected !== null) {
        btn.disabled = true;
        if (idx === q.correct) btn.classList.add('is-correct');
        else if (idx === selected) btn.classList.add('is-incorrect');
        else btn.classList.add('is-dimmed');
      }

      const badge = document.createElement('span');
      badge.className = 'option-letter';
      badge.textContent = letters[idx];

      const label = document.createElement('span');
      label.className = 'option-label';
      label.textContent = opt;

      btn.append(badge, label);
      btn.addEventListener('click', () => {
        answers[currentIndex] = idx;
        render();
      });
      qOptions.appendChild(btn);
    });

    if (selected !== null) {
      const ok = selected === q.correct;
      qStatusTag.textContent = ok ? 'Validée' : 'À revoir';
      qStatusTag.className = `q-status ${ok ? 'ok' : 'ko'}`;
      qFeedback.className = `feedback-box ${ok ? 'ok' : 'ko'}`;
      qFeedbackTitle.textContent = ok ? 'Réponse correcte' : 'Réponse incorrecte';
      qFeedbackText.textContent = q.explanation;
    } else {
      qStatusTag.textContent = 'Non répondu';
      qStatusTag.className = 'q-status';
      qFeedback.className = 'feedback-box hidden';
    }

    btnPrev.disabled = false;
    btnNext.textContent = currentIndex === QUESTIONS.length - 1 ? 'Bilan →' : 'Suivant →';
  } else {
    renderResults(score);
  }
}

function renderResults(score) {
  viewResults.classList.remove('hidden');
  dialNumber.textContent = 'FIN';
  dialLabel.textContent = 'BILAN';
  categoryPill.textContent = 'RÉSULTATS & RÉCAPITULATIF';
  navCounter.textContent = `${QUESTIONS.length} / ${QUESTIONS.length}`;
  topProgress.style.width = '100%';
  btnPrev.disabled = false;
  btnNext.textContent = 'Accueil';

  const pct = Math.round((score / QUESTIONS.length) * 100);
  document.getElementById('res-score').textContent = `${score}/${QUESTIONS.length}`;
  document.getElementById('res-percent').textContent = `${pct}%`;
  document.getElementById('res-title').textContent = pct >= 80 ? 'Excellente maîtrise' : pct >= 50 ? 'Bon niveau' : 'Révision recommandée';
  document.getElementById('res-summary').textContent = 'Cliquez sur une question pour la revoir.';

  const recap = document.getElementById('res-recap');
  recap.innerHTML = '';
  QUESTIONS.forEach((q, idx) => {
    const userAns = answers[idx];
    const ok = userAns === q.correct;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = `frosted-tile recap-row ${ok ? 'ok' : 'ko'}`;
    row.innerHTML = `
      <div class="recap-top">
        <span>Q${String(idx + 1).padStart(2, '0')} • ${q.category}</span>
        <span class="${ok ? 'badge-ok' : 'badge-ko'}">${ok ? 'CORRECT' : 'INCORRECT'}</span>
      </div>
      <div class="recap-q">${q.question}</div>
      <div class="recap-sub">Votre réponse : ${userAns !== null ? q.options[userAns] : 'Sans réponse'}</div>
    `;
    row.addEventListener('click', () => {
      currentIndex = idx;
      triggerCardAnim();
      render();
    });
    recap.appendChild(row);
  });
}

function openPlan() {
  planGrid.innerHTML = '';
  QUESTIONS.forEach((q, idx) => {
    const ans = answers[idx];
    const badge = ans === null ? 'En attente' : ans === q.correct ? 'Correct' : 'Incorrect';
    const badgeClass = ans === null ? 'pending' : ans === q.correct ? 'ok' : 'ko';

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'frosted-tile plan-item';
    item.innerHTML = `
      <div class="plan-item-top">
        <span class="plan-item-cat">Q${String(idx + 1).padStart(2, '0')} • ${q.category}</span>
        <span class="plan-badge ${badgeClass}">${badge}</span>
      </div>
      <div class="plan-item-q">${q.question}</div>
    `;
    item.addEventListener('click', () => {
      currentIndex = idx;
      closePlan();
      triggerCardAnim();
      render();
    });
    planGrid.appendChild(item);
  });
  planModal.classList.remove('hidden');
}

function closePlan() { planModal.classList.add('hidden'); }

document.getElementById('btn-start').addEventListener('click', () => { currentIndex = 0; triggerCardAnim(); render(); });
document.getElementById('btn-open-plan-cover').addEventListener('click', openPlan);
btnPlan.addEventListener('click', openPlan);
document.getElementById('btn-close-plan').addEventListener('click', closePlan);
planModal.addEventListener('click', (e) => { if (e.target === planModal) closePlan(); });

btnPrev.addEventListener('click', () => { if (currentIndex > -1) { currentIndex--; triggerCardAnim(); render(); } });
btnNext.addEventListener('click', () => {
  if (currentIndex === -1) currentIndex = 0;
  else if (currentIndex < QUESTIONS.length) currentIndex++;
  else currentIndex = -1;
  triggerCardAnim();
  render();
});

document.getElementById('btn-restart').addEventListener('click', () => {
  answers.fill(null);
  currentIndex = 0;
  triggerCardAnim();
  render();
});

document.getElementById('btn-fullscreen').addEventListener('click', () => {
  try {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  } catch (_) {}
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !planModal.classList.contains('hidden')) return closePlan();
  if (e.key === 'ArrowRight') btnNext.click();
  else if (e.key === 'ArrowLeft' && !btnPrev.disabled) btnPrev.click();
});

buildDialTicks();
render();