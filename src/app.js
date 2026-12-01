// =========================================================================
// 1. INICIALIZACIÓN GENERAL Y AÑO ACTUAL
// =========================================================================
const yearSpan = document.getElementById('yearSpan');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Efecto especular Liquid Glass (solo dispositivos con puntero fino)
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.specular-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

// Animaciones suaves al hacer scroll (Intersection Observer)
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// =========================================================================
// 2. MENÚ MÓVIL RESPONSIVO
// =========================================================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

function toggleMobileMenu() {
  const isHidden = mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', !isHidden);
  mobileMenu.classList.toggle('flex', isHidden);
  menuIconOpen.classList.toggle('hidden', isHidden);
  menuIconClose.classList.toggle('hidden', !isHidden);
  mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);
document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (!mobileMenu.classList.contains('hidden')) toggleMobileMenu();
  });
});

// =========================================================================
// 3. NOTIFICACIÓN TOAST Y COPIA SEGURA AL PORTAPAPELES
// =========================================================================
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  document.getElementById('toastText').textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3400);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
    showToast(successMsg || 'Copiado al portapapeles');
  } catch {
    showToast('No se pudo copiar automáticamente');
  }
}

// =========================================================================
// 4. CICLO INTERACTIVO DE 5 FASES (Evaluamos -> Ajustamos)
// =========================================================================
const cycleData = [
  {
    title: 'Fase 01 · Evaluamos',
    badge: 'Diagnóstico Inicial',
    desc: 'Analizamos tu peso, talla, experiencia previa, nivel de entrenamiento, disponibilidad semanal y objetivo prioritario antes de diseñar una sola serie.',
    metric: 'Ficha biomecánica y punto de partida',
  },
  {
    title: 'Fase 02 · Planificamos',
    badge: 'Arquitectura a Medida',
    desc: 'Estructuramos tu rutina con ejercicios específicos, series, repeticiones, cardio si aplica y tu plan alimenticio personalizado de 20 días.',
    metric: 'Rutina + Plan nutricional de 20 días',
  },
  {
    title: 'Fase 03 · Ejecutamos',
    badge: 'Acción Guiada',
    desc: 'Pones en marcha el plan con indicaciones claras de técnica, ejecución en sala, distribución de comidas e hidratación diaria.',
    metric: 'Soporte técnico y ejecución limpia',
  },
  {
    title: 'Fase 04 · Medimos',
    badge: 'Control de Progreso',
    desc: 'Revisamos adherencia, evolución de marcas de fuerza, medidas corporales y sensaciones de energía para tomar decisiones basadas en datos.',
    metric: 'Check-ins y evaluación de avances',
  },
  {
    title: 'Fase 05 · Ajustamos',
    badge: 'Progresión Activa',
    desc: 'Tu programa nunca se queda estático: modificamos volumen, intensidad, cargas y cantidades de alimento conforme tu cuerpo responde.',
    metric: 'Evolución continua sin estancamientos',
  },
];

function renderCyclePhase(index) {
  const data = cycleData[index];
  document.querySelectorAll('.cycle-tab').forEach((btn, i) => {
    const active = i === index;
    btn.className =
      (active
        ? 'cycle-tab px-4 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all bg-gold text-obsidian shadow-lg shadow-gold/30'
        : 'cycle-tab px-4 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all bg-white/5 text-zinc-300 border border-white/10 hover:border-gold/40') +
      (i === 4 ? ' col-span-2 sm:col-span-1' : '');
    btn.setAttribute('aria-pressed', String(active));
  });

  document.getElementById('cycleContent').innerHTML = `
    <div class="space-y-2 max-w-2xl">
      <span class="inline-block px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold text-[10px] font-black uppercase tracking-widest">${data.badge}</span>
      <h4 class="text-lg sm:text-xl font-black text-white">${data.title}</h4>
      <p class="text-sm text-zinc-300 leading-relaxed">${data.desc}</p>
    </div>
    <div class="shrink-0 liquid-glass rounded-2xl px-5 py-3.5 text-center border border-gold/25">
      <div class="text-[10px] uppercase tracking-widest text-zinc-400">Entregable Clave</div>
      <div class="text-xs font-extrabold text-gold mt-1">${data.metric}</div>
    </div>
  `;
}

document.querySelectorAll('.cycle-tab').forEach((btn) => {
  btn.addEventListener('click', () => renderCyclePhase(parseInt(btn.dataset.phase, 10)));
});
renderCyclePhase(0);

// =========================================================================
// 5. SIMULADOR INTERACTIVO "DIAGNÓSTICO PUNTO DE PARTIDA"
// =========================================================================
const diagState = {
  goal: 'fatloss',
  goalLabel: 'Pérdida de grasa',
  sex: 'male',
  level: 'Intermedio',
  weight: 74,
  height: 172,
  age: 27,
  days: 5,
  calories: 2180,
  protein: 155,
  carbs: 240,
  fat: 64,
  water: 2.8,
  bmi: 25.0,
  recommendedPlan: 'Plan Premium · 20 Sesiones L-V (S/ 300)',
};

const goalConfigs = {
  fatloss: { label: 'Pérdida de grasa', calFactor: -380, protPerKg: 2.1, fatPct: 0.25, note: 'Déficit controlado para preservar masa muscular' },
  muscle: { label: 'Ganancia muscular', calFactor: 280, protPerKg: 2.0, fatPct: 0.24, note: 'Superávit limpio orientado a hipertrofia' },
  recomp: { label: 'Recomposición corporal', calFactor: -80, protPerKg: 2.2, fatPct: 0.25, note: 'Balance preciso para reducir grasa y ganar tono' },
  strength: { label: 'Fuerza', calFactor: 150, protPerKg: 1.9, fatPct: 0.26, note: 'Energía óptima para progresión de cargas' },
  fitness: { label: 'Condición física', calFactor: 0, protPerKg: 1.8, fatPct: 0.27, note: 'Mantenimiento equilibrado y rendimiento integral' },
};

function updateDiagnostic() {
  const cfg = goalConfigs[diagState.goal];
  diagState.goalLabel = cfg.label;

  // Fórmula Mifflin-St Jeor para TMB
  const bmr =
    diagState.sex === 'male'
      ? 10 * diagState.weight + 6.25 * diagState.height - 5 * diagState.age + 5
      : 10 * diagState.weight + 6.25 * diagState.height - 5 * diagState.age - 161;

  const activityMult = diagState.days === 5 ? 1.55 : diagState.days === 4 ? 1.46 : 1.375;
  const tdee = bmr * activityMult;
  const targetCal = Math.max(1350, Math.round((tdee + cfg.calFactor) / 10) * 10);

  const protein = Math.round(diagState.weight * cfg.protPerKg);
  const fat = Math.round((targetCal * cfg.fatPct) / 9);
  const carbs = Math.max(80, Math.round((targetCal - protein * 4 - fat * 9) / 4));

  const water = (diagState.weight * 0.036 + (diagState.days >= 4 ? 0.3 : 0.1)).toFixed(1);
  const bmi = (diagState.weight / Math.pow(diagState.height / 100, 2)).toFixed(1);

  let planName = 'PLAN PREMIUM • 20 SESIONES';
  let planPrice = 'S/ 300';
  let planDesc = 'Ideal para tu ritmo de Lunes a Viernes con seguimiento diario y máxima evolución.';
  let planFull = 'Plan Premium · 20 Sesiones L-V (S/ 300)';

  if (diagState.days === 4) {
    planName = 'PLAN PERSONALIZADO • 15 SESIONES';
    planPrice = 'S/ 200';
    planDesc = 'Equilibrio perfecto para entrenar 3 a 4 veces por semana con plan de alimentación y ajustes.';
    planFull = 'Plan Personalizado · 15 Sesiones (S/ 200)';
  } else if (diagState.days === 3) {
    planName = 'PLAN PERSONALIZADO • 10 SESIONES';
    planPrice = 'S/ 150';
    planDesc = 'Diseñado para agendas ajustadas (2 a 3 días/sem) sin sacrificar resultados ni nutrición.';
    planFull = 'Plan Personalizado · 10 Sesiones (S/ 150)';
  }

  Object.assign(diagState, {
    calories: targetCal,
    protein,
    carbs,
    fat,
    water,
    bmi,
    recommendedPlan: planFull,
  });

  document.getElementById('weightVal').textContent = diagState.weight;
  document.getElementById('heightVal').textContent = diagState.height;
  document.getElementById('ageVal').textContent = diagState.age;
  document.getElementById('bmiDisplay').textContent = bmi;
  document.getElementById('calDisplay').textContent = targetCal.toLocaleString('es-PE');
  document.getElementById('calStrategy').textContent = cfg.note;
  document.getElementById('waterDisplay').textContent = water;

  document.getElementById('protVal').textContent = protein;
  document.getElementById('carbVal').textContent = carbs;
  document.getElementById('fatVal').textContent = fat;

  const totalMacroCal = protein * 4 + carbs * 4 + fat * 9;
  document.getElementById('protBar').style.width = `${Math.round(((protein * 4) / totalMacroCal) * 100)}%`;
  document.getElementById('carbBar').style.width = `${Math.round(((carbs * 4) / totalMacroCal) * 100)}%`;
  document.getElementById('fatBar').style.width = `${Math.round(((fat * 9) / totalMacroCal) * 100)}%`;

  document.getElementById('recPlanName').textContent = planName;
  document.getElementById('recPlanPrice').textContent = planPrice;
  document.getElementById('recPlanDesc').textContent = planDesc;

  document.querySelectorAll('.goal-btn').forEach((b) => {
    const active = b.dataset.goal === diagState.goal;
    b.className =
      (active
        ? 'goal-btn px-3 py-2.5 rounded-xl text-xs font-extrabold border transition text-center bg-gold text-obsidian border-gold shadow-md shadow-gold/25'
        : 'goal-btn px-3 py-2.5 rounded-xl text-xs font-semibold border transition text-center bg-white/5 text-zinc-300 border-white/10 hover:border-gold/40') +
      (b.dataset.goal === 'fitness' ? ' col-span-2' : '');
  });

  document.querySelectorAll('.sex-btn').forEach((b) => {
    const active = b.dataset.sex === diagState.sex;
    b.className = active
      ? 'sex-btn py-2.5 rounded-xl text-xs font-extrabold border transition bg-gold text-obsidian border-gold'
      : 'sex-btn py-2.5 rounded-xl text-xs font-semibold border transition bg-white/5 text-zinc-300 border-white/10 hover:border-gold/40';
  });

  document.querySelectorAll('.days-btn').forEach((b) => {
    const active = parseInt(b.dataset.days, 10) === diagState.days;
    b.className = active
      ? 'days-btn py-3 rounded-xl text-xs font-extrabold border transition bg-gold text-obsidian border-gold shadow-md shadow-gold/25'
      : 'days-btn py-3 rounded-xl text-xs font-semibold border transition bg-white/5 text-zinc-300 border-white/10 hover:border-gold/40';
  });
}

document.querySelectorAll('.goal-btn').forEach((btn) =>
  btn.addEventListener('click', () => {
    diagState.goal = btn.dataset.goal;
    updateDiagnostic();
  })
);
document.querySelectorAll('.sex-btn').forEach((btn) =>
  btn.addEventListener('click', () => {
    diagState.sex = btn.dataset.sex;
    updateDiagnostic();
  })
);
document.querySelectorAll('.days-btn').forEach((btn) =>
  btn.addEventListener('click', () => {
    diagState.days = parseInt(btn.dataset.days, 10);
    updateDiagnostic();
  })
);
document.getElementById('levelInput').addEventListener('change', (e) => {
  diagState.level = e.target.value;
});
document.getElementById('weightSlider').addEventListener('input', (e) => {
  diagState.weight = parseInt(e.target.value, 10);
  updateDiagnostic();
});
document.getElementById('heightSlider').addEventListener('input', (e) => {
  diagState.height = parseInt(e.target.value, 10);
  updateDiagnostic();
});
document.getElementById('ageSlider').addEventListener('input', (e) => {
  diagState.age = parseInt(e.target.value, 10);
  updateDiagnostic();
});

function buildDiagnosticText() {
  return `FICHA PUNTO DE PARTIDA - ADRIAN BELCA\nObjetivo: ${diagState.goalLabel}\nNivel: ${diagState.level}\nDatos: ${diagState.weight} kg | ${diagState.height} cm | ${diagState.age} años (IMC ${diagState.bmi})\nDisponibilidad: ${diagState.days} días/semana\nEstimación: ${diagState.calories} kcal/día (P: ${diagState.protein}g | C: ${diagState.carbs}g | G: ${diagState.fat}g) · Agua: ${diagState.water}L\nPlan sugerido: ${diagState.recommendedPlan}`;
}

function copyDiagnosticSummary() {
  copyText(buildDiagnosticText(), 'Ficha de Punto de Partida copiada');
}

function openBookingWithDiagnostic() {
  openBookingModal(diagState.recommendedPlan, buildDiagnosticText());
}

updateDiagnostic();

// =========================================================================
// 6. VISTA PREVIA INTERACTIVA DE ENTREGABLES
// =========================================================================
const previewViews = {
  workout: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-extrabold uppercase tracking-wider mb-1">Bloque Principal · Tren Superior</div>
        <div class="font-bold text-white text-sm">Press Inclinado con Mancuernas</div>
        <div class="text-zinc-400 mt-2">4 series × 8-10 reps · Descanso 90s</div>
        <div class="text-gold/90 mt-1">Ejecución: Control excéntrico 3s, retracción escapular.</div>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-extrabold uppercase tracking-wider mb-1">Bloque Técnico · Espalda</div>
        <div class="font-bold text-white text-sm">Jalón al Pecho Agarre Neutro</div>
        <div class="text-zinc-400 mt-2">4 series × 10-12 reps · Descanso 75s</div>
        <div class="text-gold/90 mt-1">Progresión: +2.5 kg al completar el rango superior.</div>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-extrabold uppercase tracking-wider mb-1">Cardio Dosificado</div>
        <div class="font-bold text-white text-sm">Caminata Inclinada Zona 2</div>
        <div class="text-zinc-400 mt-2">20 min post-entrenamiento · Inclinación 8%</div>
        <div class="text-gold/90 mt-1">Adaptado a tu gasto calórico y recuperación.</div>
      </div>
    </div>
  `,
  nutrition: `
    <div class="grid grid-cols-1 md:grid-cols-4 gap-3.5 text-xs">
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-black uppercase">Comida 1 · Desayuno</div>
        <p class="text-zinc-200 mt-2">Huevos enteros + claras, avena cocida con fruta de temporada y café o infusión.</p>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-black uppercase">Comida 2 · Almuerzo</div>
        <p class="text-zinc-200 mt-2">Pechuga de pollo o pescado a la plancha, porción exacta de arroz/papa, ensalada fresca y palta.</p>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-black uppercase">Comida 3 · Pre/Post</div>
        <p class="text-zinc-200 mt-2">Yogurt griego natural con frutos rojos y fuente práctica de carbohidratos.</p>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <div class="text-gold font-black uppercase">Hidratación · Día 1-20</div>
        <p class="text-zinc-200 mt-2">Distribución estratégica de agua y electrolitos según tus horas de entrenamiento.</p>
      </div>
    </div>
  `,
  tracking: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
      <div class="p-4 rounded-xl bg-white/5 border border-gold/25">
        <div class="text-zinc-400 uppercase font-bold">Semana 1 → Semana 4</div>
        <div class="text-xl font-black text-gold mt-1">Control de Adherencia</div>
        <p class="text-zinc-300 mt-1.5">Revisamos cumplimiento de sesiones, técnica en video/sala y saciedad con el plan de 20 días.</p>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-gold/25">
        <div class="text-zinc-400 uppercase font-bold">Ajuste Dinámico</div>
        <div class="text-xl font-black text-white mt-1">Progresión de Cargas</div>
        <p class="text-zinc-300 mt-1.5">Cuando dominas tus marcas actuales, recalculamos volumen e intensidad para evitar mesetas.</p>
      </div>
      <div class="p-4 rounded-xl bg-white/5 border border-gold/25">
        <div class="text-zinc-400 uppercase font-bold">Soporte Directo</div>
        <div class="text-xl font-black text-gold mt-1">Feedback Personal</div>
        <p class="text-zinc-300 mt-1.5">Orientación continua ante viajes, cambios de horario o sustituciones de alimentos.</p>
      </div>
    </div>
  `,
};

function setPreviewTab(key) {
  document.querySelectorAll('.preview-tab').forEach((btn) => {
    const active = btn.dataset.preview === key;
    btn.className = active
      ? 'preview-tab px-4 py-2 rounded-xl text-xs font-extrabold bg-gold text-obsidian transition'
      : 'preview-tab px-4 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-white transition';
    btn.setAttribute('aria-pressed', String(active));
  });
  document.getElementById('previewStage').innerHTML = previewViews[key];
}

document.querySelectorAll('.preview-tab').forEach((btn) => {
  btn.addEventListener('click', () => setPreviewTab(btn.dataset.preview));
});
setPreviewTab('workout');

// =========================================================================
// 7. INSPECTOR DE CERTIFICACIONES
// =========================================================================
const certifications = [
  {
    badge: 'Diploma Internacional · Florida Global University',
    title: 'Executive Certified Diploma — Personal Trainer',
    holder: 'Jesús Omar Adriánzen Cruz (Adrian Belca)',
    institution: 'Florida Global University & Escuela Más Fitness (CEL)',
    hours: '90 horas académicas',
    date: 'Octubre 2026',
    code: '1110753493',
    desc: 'Certificación internacional ejecutiva que valida el dominio profesional en diseño de programas de entrenamiento personalizado, evaluación física y liderazgo deportivo.',
  },
  {
    badge: 'Certificación Profesional · Perú',
    title: 'Personal Trainer Certificado — Escuela Más Fitness',
    holder: 'Jesús Omar Adriánzen Cruz (Adrian Belca)',
    institution: 'Escuela Más Fitness (Validación RENADE / IPD)',
    hours: '90 horas pedagógicas teóricas y prácticas',
    date: 'Lima, enero 2026',
    code: 'EMF00654',
    desc: 'Aprobación completa de exámenes teóricos y prácticos requeridos para ejercer como Personal Trainer con respaldo académico nacional.',
  },
  {
    badge: 'Acreditación Deportiva Oficial',
    title: 'Personal Trainer Certificado por IPD',
    holder: 'Jesús Omar Adriánzen Cruz (Adrian Belca)',
    institution: 'Registro Nacional del Deporte (RENADE / IPD)',
    hours: 'Entrenador en sala acreditado',
    date: 'Resolución vigente',
    code: 'RENADE-IPD',
    desc: 'Formación orientada al acompañamiento seguro y efectivo en sala de musculación, corrección biomecánica y progresión planificada.',
  },
  {
    badge: 'Especialización Aplicada',
    title: 'Formación en Nutrición Deportiva',
    holder: 'Jesús Omar Adriánzen Cruz (Adrian Belca)',
    institution: 'Escuela Más Fitness',
    hours: '90 horas pedagógicas teóricas y prácticas',
    date: 'Formación Completada',
    code: 'NUT-DEP-90H',
    desc: 'Base sólida para estructurar planes alimenticios de 20 días, distribución de macronutrientes, fuentes de proteína y carbohidratos e hidratación según el objetivo del alumno.',
  },
];

function openCertModal(index) {
  const c = certifications[index];
  document.getElementById('certModalBody').innerHTML = `
    <span class="inline-block px-3 py-1 rounded-full bg-gold text-obsidian text-[10px] font-black uppercase tracking-widest">${c.badge}</span>
    <h3 class="text-2xl font-black text-white leading-tight">${c.title}</h3>
    <p class="text-sm text-zinc-200 leading-relaxed">${c.desc}</p>
    <div class="grid grid-cols-2 gap-3 pt-2 text-xs">
      <div class="rounded-xl bg-obsidian/70 border border-white/10 p-3">
        <div class="text-zinc-400">Titular</div>
        <div class="font-bold text-white mt-0.5">${c.holder}</div>
      </div>
      <div class="rounded-xl bg-obsidian/70 border border-white/10 p-3">
        <div class="text-zinc-400">Código / Registro</div>
        <div class="font-mono font-bold text-gold mt-0.5">${c.code}</div>
      </div>
      <div class="rounded-xl bg-obsidian/70 border border-white/10 p-3">
        <div class="text-zinc-400">Carga Horaria</div>
        <div class="font-bold text-white mt-0.5">${c.hours}</div>
      </div>
      <div class="rounded-xl bg-obsidian/70 border border-white/10 p-3">
        <div class="text-zinc-400">Emisión</div>
        <div class="font-bold text-white mt-0.5">${c.date}</div>
      </div>
    </div>
  `;
  const modal = document.getElementById('certModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCertModal() {
  const modal = document.getElementById('certModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// =========================================================================
// 8. TOGGLE DE PRECIOS (Total vs Por Sesión)
// =========================================================================
function setPriceMode(mode) {
  const totalBtn = document.getElementById('priceTotalBtn');
  const sessionBtn = document.getElementById('priceSessionBtn');

  if (mode === 'total') {
    totalBtn.className = 'px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider bg-gold text-obsidian transition';
    sessionBtn.className = 'px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider text-zinc-300 hover:text-white transition';
  } else {
    sessionBtn.className = 'px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider bg-gold text-obsidian transition';
    totalBtn.className = 'px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider text-zinc-300 hover:text-white transition';
  }

  document.querySelectorAll('.plan-price').forEach((el, idx) => {
    el.textContent = mode === 'total' ? el.dataset.total : el.dataset.session;
    const unitEl = document.querySelectorAll('.plan-unit')[idx];
    const sessions = idx === 0 ? '10 sesiones' : idx === 1 ? '20 sesiones' : '15 sesiones';
    unitEl.textContent = mode === 'total' ? `/ ${sessions}` : '/ por sesión';
  });
}

// =========================================================================
// 9. MODAL DE RESERVA Y FORMULARIO DE REDES SOCIALES
// =========================================================================
function openBookingModal(planText, prefillNotes) {
  document.getElementById('selectedPlanLabel').textContent = planText;
  document.getElementById('bookNotes').value =
    prefillNotes ||
    `Objetivo: ${diagState.goalLabel} | Nivel: ${diagState.level} | Disponibilidad: ${diagState.days} días/sem.`;
  const modal = document.getElementById('bookingModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('bookName').value.trim();
  const phone = document.getElementById('bookPhone').value.trim();
  const ig = document.getElementById('bookIg').value.trim();
  const plan = document.getElementById('selectedPlanLabel').textContent;
  const notes = document.getElementById('bookNotes').value.trim();
  const contactParts = [`WhatsApp: ${phone}`];
  if (ig) contactParts.push(`IG: ${ig}`);
  const summary = `Hola Adrian Belca, soy ${name} (${contactParts.join(' | ')}). Quiero iniciar con: ${plan}.\n${notes}`;
  copyText(summary, `¡Listo ${name}! Solicitud copiada para enviarla a Adrian.`);
  closeBookingModal();
  e.target.reset();
});

document.getElementById('socialConnectForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('socialName').value.trim();
  const platform = document.getElementById('socialPlatform').value;
  const handle = document.getElementById('socialHandle').value.trim();
  const goal = document.getElementById('socialGoal').value;
  const msg = `Hola Adrian Belca, soy ${name}. Me gustaría recibir orientación sobre "${goal}" vía ${platform} (${handle}).`;
  copyText(msg, `Mensaje copiado. Envíalo a Adrian por ${platform} (${handle}).`);
  e.target.reset();
});

// Cerrar modales al hacer clic fuera o presionar Escape
['bookingModal', 'certModal'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.target.id === id) {
      document.getElementById(id).classList.add('hidden');
      document.getElementById(id).classList.remove('flex');
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeBookingModal();
  closeCertModal();
  const assistantPanel = document.getElementById('assistantPanel');
  if (assistantPanel && !assistantPanel.classList.contains('hidden')) {
    assistantPanel.classList.add('hidden');
  }
  if (!mobileMenu.classList.contains('hidden')) {
    toggleMobileMenu();
  }
});

// =========================================================================
// 10. ASISTENTE VIRTUAL "MÉTODO BELCA"
// =========================================================================
function toggleAssistant() {
  const panel = document.getElementById('assistantPanel');
  const isHidden = panel.classList.toggle('hidden');
  const toggleBtn = document.getElementById('assistantToggleBtn');
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(!isHidden));
}

function appendChatBubble(text, isUser) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = isUser
    ? 'ml-auto max-w-[85%] bg-gold text-obsidian font-semibold rounded-2xl rounded-tr-sm p-3'
    : 'mr-auto max-w-[90%] bg-white/10 border border-white/10 text-zinc-200 rounded-2xl rounded-tl-sm p-3 leading-relaxed';
  if (isUser) {
    div.textContent = text;
  } else {
    div.innerHTML = text;
  }
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function getExpertReply(query) {
  const q = query.toLowerCase();
  if (q.includes('precio') || q.includes('plan') || q.includes('cuesta') || q.includes('soles') || q.includes('inversion') || q.includes('inversión')) {
    return 'Tenemos 3 planes adaptados a tu disponibilidad:<br>• <strong>Plan Personalizado (10 sesiones):</strong> S/ 150<br>• <strong>Plan Personalizado (15 sesiones):</strong> S/ 200<br>• <strong>Plan Premium (20 sesiones, L-V):</strong> S/ 300.<br>Todos incluyen entrenamiento, plan alimenticio, seguimiento y ajustes.';
  }
  if (q.includes('nutri') || q.includes('aliment') || q.includes('dieta') || q.includes('comida') || q.includes('20')) {
    return 'La alimentación incluye un <strong>plan personalizado de 20 días</strong> con cantidades exactas, distribución de comidas, fuentes de proteína y carbohidratos, frutas, verduras y recomendaciones de hidratación.';
  }
  if (q.includes('certific') || q.includes('diploma') || q.includes('ipd') || q.includes('quien') || q.includes('florida')) {
    return 'Adrian Belca (Jesús Omar Adriánzen Cruz) cuenta con <strong>Executive Certified Diploma de Florida Global University</strong> (90h), certificación <strong>Personal Trainer de Escuela Más Fitness</strong> (90h, RENADE/IPD), acreditación <strong>IPD</strong> y formación en <strong>Nutrición Deportiva</strong> (90h).';
  }
  if (q.includes('red') || q.includes('instagram') || q.includes('whatsapp') || q.includes('contacto') || q.includes('tiktok')) {
    return 'Puedes conectar directamente en la sección <strong>Redes Sociales</strong> (Instagram @adrianbelca, TikTok @adrianbelca, YouTube y WhatsApp) o dejar tu usuario para que Adrian te escriba.';
  }
  if (q.includes('empezar') || q.includes('iniciar') || q.includes('evalua')) {
    return 'Te recomiendo usar el <strong>Simulador de Punto de Partida</strong> arriba para calcular tus macros y descubrir tu plan ideal, y luego presionar <em>“Enviar Diagnóstico a Adrian”</em>.';
  }
  return 'El método de Adrian sigue 5 etapas vivas: <strong>Evaluamos → Planificamos → Ejecutamos → Medimos → Ajustamos</strong>. Si quieres, pregúntame por <em>precios</em>, <em>plan de 20 días</em> o <em>certificaciones</em>.';
}

function askAssistant(message) {
  appendChatBubble(message, true);
  setTimeout(() => {
    appendChatBubble(getExpertReply(message), false);
  }, 320);
}

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  const val = input.value.trim();
  if (!val) return;
  askAssistant(val);
  input.value = '';
});
