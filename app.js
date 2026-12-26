const PHASES = {
  1: "Fase 1 — Não cair em golpe",
  2: "Fase 2 — Proteger contas e aparelhos",
  3: "Fase 3 — Entender como a internet funciona",
  4: "Fase 4 — Hacker do bem na prática"
};

const MODULES = [
  [1,1,"Como o golpe funciona","Reconhecer engenharia social: pressa, medo, ganância e autoridade falsa em mensagens, e-mails e ligações.","Analisar 5 mensagens suspeitas sem clicar e anotar os sinais de golpe de cada uma.","Explicar com suas palavras os 4 truques que fazem a vítima agir sem pensar."],
  [1,2,"Links e páginas falsas","Ler um endereço de site letra por letra, diferenciar site oficial de cópia e entender os limites do cadeado HTTPS.","Comparar endereços oficiais com imitações em exemplos de estudo e salvar seus sites oficiais nos favoritos.","Conferir um link em menos de 1 minuto e saber quando não clicar."],
  [1,3,"Pix falso e golpe do WhatsApp","Reconhecer comprovante falso, pedido de dinheiro por conta clonada ou foto roubada, falso suporte e falsa central do banco.","Montar um roteiro de confirmação com palavra-código da família, ligação para o número conhecido e conferência do Pix no aplicativo do banco.","Roteiro escrito e compartilhado com pelo menos uma pessoa da família."],
  [1,4,"Senhas fortes e gerenciador","Usar senha longa e única por conta, gerenciador de senhas, verificação em duas etapas e códigos de recuperação.","Migrar as contas importantes para o gerenciador, ativar 2FA e guardar códigos de recuperação em papel.","Nenhuma conta importante com senha repetida ou fraca."],
  [1,5,"Arquivos, downloads e repositórios","Conferir origem antes de baixar: site oficial, reputação do projeto, licença, última atualização e avisos do próprio projeto.","Revisar um repositório e escrever um parecer curto: o que é, se é confiável e quais são os riscos.","Decidir baixar ou não baixar com base em evidências, não em promessa."],
  [2,6,"Android protegido","Atualizações, bloqueio de tela, permissões de aplicativos, loja oficial e localização/apagamento remoto.","Auditar o próprio celular: permissões, aplicativos esquecidos, contas conectadas e tela bloqueada.","Celular aprovado na própria auditoria, com lista do que foi corrigido."],
  [2,7,"PC protegido","Atualizações do sistema e do navegador, antivírus do próprio sistema, contas de usuário e downloads seguros.","Auditar o próprio PC: programas instalados, extensões do navegador e downloads não reconhecidos.","PC atualizado, sem extensão estranha e com lista de programas confiáveis."],
  [2,8,"Privacidade nas redes sociais","Entender o que o perfil revela, quem pode ver postagens, localização, fotos sensíveis e golpes por perfil falso.","Revisar a privacidade das próprias redes e procurar perfis falsos usando seu nome ou foto.","Redes mostrando só o que você escolheu mostrar."],
  [2,9,"Backup que funciona","Manter cópia em dois lugares, um fora do aparelho, e testar a restauração.","Fazer backup de fotos, documentos e conversas importantes e restaurar um arquivo de teste.","Um arquivo recuperado do backup com sucesso."],
  [2,10,"Conta invadida: recuperação e ajuda","Reconhecer sinais de invasão, trocar senha de aparelho limpo, encerrar sessões, recuperar contas e registrar ocorrência.","Escrever um plano de emergência de uma página e ajudar um familiar, com permissão, a ativar 2FA.","Plano escrito e uma pessoa ajudada de verdade."],
  [3,11,"Como a internet conversa","Entender endereço IP, DNS, servidor e cliente e o caminho de um clique até a página abrir.","Descobrir o IP de um site seu com ferramentas do sistema e desenhar o caminho da requisição.","Explicar DNS e IP sem decorar, com um exemplo seu."],
  [3,12,"HTTP, HTTPS e cookies","Entender o que viaja entre navegador e site, o que o cadeado protege e o que não protege, cookies e sessões.","Observar pedidos, cookies e cabeçalhos de segurança de um site seu nas ferramentas do navegador.","Saber o que um site seu guarda no navegador de quem visita."],
  [3,13,"Redes e Wi-Fi de casa","Configurar roteador, senha do Wi-Fi, rede de visitas, aparelhos conectados e cuidados com Wi-Fi público.","Auditar a rede de casa, trocar senha padrão, revisar aparelhos conectados e atualizar o roteador.","Rede de casa sem nenhuma senha de fábrica."],
  [3,14,"Malware sem mistério","Reconhecer vírus, trojan, ransomware e aplicativo espião: como entram, sinais de infecção e defesa sem paranoia.","Criar um roteiro de suspeita: isolar o aparelho, não pagar resgate, restaurar backup e pedir ajuda confiável.","Reconhecer os sinais e saber os 4 primeiros passos."],
  [3,15,"Vazamentos de dados","Entender como vazamentos acontecem, o que fazer quando um e-mail aparece num deles e por que senha única protege.","Verificar os próprios e-mails em serviço conhecido de vazamentos e tratar contas expostas.","Contas expostas tratadas e registradas no caderno."],
  [3,16,"Criptografia básica","Entender chave, cifra e resumo (hash) em linguagem simples e o que protege mensagens, senhas e arquivos.","Criptografar um arquivo seu com senha forte, abrir de volta e comparar o hash de um download oficial.","Explicar hash e criptografia para um leigo em 2 minutos."],
  [3,17,"Linux e terminal iniciante","Navegar em pastas, ver arquivos, permissões básicas e comandos de leitura, sem copiar comando sem entender.","Praticar 20 comandos básicos nos próprios arquivos em ambiente de estudo.","Usar o terminal para tarefas simples com entendimento."],
  [4,18,"Laboratórios legais: primeiros passos","Conhecer plataformas feitas para treinar, suas regras e trilhas de iniciante, anotando cada laboratório.","Completar os primeiros laboratórios de iniciante e registrar o que cada um ensinou.","Primeiros laboratórios concluídos só dentro das plataformas."],
  [4,19,"Segurança de sites: o mapa OWASP","Conhecer as falhas mais comuns em sites segundo a OWASP, em linguagem simples.","Relacionar cada categoria da OWASP com algo já visto nos seus projetos.","Reconhecer as categorias de falha mais comuns."],
  [4,20,"Testando seu próprio site (1)","Fazer revisão autorizada do seu site: páginas públicas, formulários, links quebrados e informações expostas.","Auditar um site seu usando só o que um visitante comum enxerga.","Lista de achados escrita, sem tocar em dados de ninguém."],
  [4,21,"Testando seu próprio site (2)","Aplicar cabeçalhos de segurança, HTTPS, senhas de administração, atualizações e cópias de segurança do site.","Corrigir os achados da semana anterior e confirmar cada correção.","Site visivelmente mais seguro que antes da auditoria."],
  [4,22,"Laboratórios de falhas web","Entender, só no ambiente de treino, como falhas de login e de acesso acontecem.","Completar laboratórios de iniciante sobre autenticação e controle de acesso, anotando a defesa de cada um.","Para cada falha estudada, saber dizer como se defender dela."],
  [4,23,"Relatório simples de achados","Escrever achado, risco, evidência e correção de um jeito que qualquer pessoa entenda, sem exagero.","Transformar a auditoria num relatório de 2 páginas e guardar como portfólio.","Alguém de fora entende o relatório sem explicação adicional."],
  [4,24,"Guia anti-golpe para a família","Transformar o aprendizado em linguagem simples: golpes mais comuns e roteiro de confirmação.","Escrever o guia e testar com 2 pessoas, ajustando o que elas não entenderem.","Guia lido, entendido e guardado por quem recebeu."],
  [4,25,"Ensinando outras pessoas","Ajudar sem pegar senha de ninguém, sem prometer milagre e sabendo indicar banco, polícia ou suporte oficial.","Fazer uma sessão de ajuda guiada, com a pessoa digitando tudo.","Pessoa ajudada sem tocar em senha alheia e mais segura ao final."],
  [4,26,"Revisão geral e próximos passos","Repassar o caderno, repetir a auditoria das contas e escolher a especialização seguinte.","Reauditar contas, celular e site, comparar com o começo e escrever o plano dos próximos 3 meses.","Mostrar, com registros, o quanto a segurança melhorou em 6 meses."]
].map(([phase, number, title, objective, exercise, criterion]) => ({ phase, number, title, objective, exercise, criterion }));

const QUIZ = [
  { q:"Um número novo diz ser seu familiar, trocou de celular e pede Pix urgente. O que fazer?", options:["Fazer o Pix rápido para ajudar","Ligar para o número antigo que você já conhece e confirmar","Pedir uma foto para confirmar"], answer:1, why:"Foto qualquer um copia. Confirme por outro canal, no número conhecido." },
  { q:"Chega um link dizendo que sua conta do banco será bloqueada e pedindo sua senha. O que fazer?", options:["Não clicar; abrir o aplicativo oficial do banco ou ligar no número do cartão","Clicar e digitar a senha para não perder a conta","Responder pedindo mais informações"], answer:0, why:"Banco não pede senha por link. Use só os canais oficiais que você já conhece." },
  { q:"Um site tem cadeado HTTPS. Isso significa que ele é verdadeiro?", options:["Sim, o cadeado garante que o site é oficial","Não. O cadeado só indica conexão criptografada; o site pode ser falso","Sim, se o nome parecer conhecido"], answer:1, why:"HTTPS protege a conexão, não prova a identidade nem a honestidade do site." },
  { q:"Alguém dizendo ser do suporte pede o código que chegou no seu celular. O que fazer?", options:["Passar o código para proteger a conta","Passar só os primeiros números","Não passar código nenhum e encerrar a conversa"], answer:2, why:"Código de verificação é só seu. Nenhum suporte sério pede esse código." },
  { q:"Você “ganhou” um prêmio inesperado, mas precisa pagar uma taxa para receber. Qual é o truque?", options:["Ganância: a vontade de ganhar faz a pessoa pagar sem conferir","Autoridade falsa apenas","Nenhum, é normal pagar para receber prêmio"], answer:0, why:"Prêmio inesperado com taxa para receber é sinal clássico de golpe." }
];

const CHECKLIST = [
  "Parei e respirei, sem agir na pressa.",
  "Conferi quem enviou: número ou endereço completo, não só foto e nome.",
  "Li o link letra por letra e desconfiei de palavras extras ou final estranho.",
  "Não vou passar senha, código de verificação nem código de Pix.",
  "Se envolve dinheiro, vou confirmar por outro canal e conferir no aplicativo oficial.",
  "Na dúvida, não clico: abro o aplicativo oficial ou digito o endereço que já conheço."
];

const STORAGE_KEY = "seguranca-digital-progresso-v1";
const CHECK_KEY = "seguranca-digital-checklist-v1";
let completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let checks = new Set(JSON.parse(localStorage.getItem(CHECK_KEY) || "[]"));

const modulesList = document.getElementById("modulesList");
const searchInput = document.getElementById("searchInput");
const phaseFilter = document.getElementById("phaseFilter");
const statusFilter = document.getElementById("statusFilter");
const filterInfo = document.getElementById("filterInfo");

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  updateProgress();
  renderModules();
}
function updateProgress() {
  const total = MODULES.length;
  const done = completed.size;
  const pct = Math.round((done / total) * 100);
  document.getElementById("progressText").textContent = `${done} de ${total} módulos concluídos`;
  document.getElementById("progressPercent").textContent = `${pct}%`;
  document.getElementById("progressBar").style.width = `${pct}%`;
  document.getElementById("progressBarWrap").setAttribute("aria-valuenow", String(done));
}
function renderModules() {
  const term = searchInput.value.trim().toLowerCase();
  const phase = phaseFilter.value;
  const status = statusFilter.value;
  const visible = MODULES.filter(m => {
    const text = `${m.number} ${m.title} ${m.objective} ${m.exercise}`.toLowerCase();
    const done = completed.has(m.number);
    return (!term || text.includes(term)) && (!phase || m.phase === Number(phase)) &&
      (!status || (status === "done" ? done : !done));
  });
  filterInfo.textContent = visible.length === MODULES.length ? "Mostrando os 26 módulos." : `Mostrando ${visible.length} de 26 módulos.`;
  modulesList.innerHTML = "";
  [1,2,3,4].forEach(p => {
    const items = visible.filter(m => m.phase === p);
    if (!items.length) return;
    const section = document.createElement("section");
    section.className = "phase";
    section.innerHTML = `<h3>${PHASES[p]}</h3>`;
    items.forEach(m => {
      const done = completed.has(m.number);
      const card = document.createElement("article");
      card.className = `module${done ? " done" : ""}`;
      card.id = `modulo-${m.number}`;
      card.innerHTML = `
        <div class="number" aria-hidden="true">${done ? "✓" : m.number}</div>
        <div>
          <span class="badge ${done ? "done" : ""}">${done ? "Concluído" : "Aula completa disponível"}</span>
          <h4>Módulo ${m.number} — ${m.title}</h4>
          <p><strong>Objetivo:</strong> ${m.objective}</p>
          <p><strong>Projeto da semana:</strong> ${m.exercise}</p>
          <p><strong>Critério de conclusão:</strong> ${m.criterion}</p>
          <button class="btn primary" type="button" data-open="${m.number}">Abrir módulo ${m.number}</button>
          <button class="btn ${done ? "done-btn" : "ghost-dark"}" type="button" data-toggle="${m.number}">${done ? "Desmarcar conclusão" : "Marcar como concluído"}</button>
        </div>`;
      section.appendChild(card);
    });
    modulesList.appendChild(section);
  });
  if (!visible.length) modulesList.innerHTML = "<p>Nenhum módulo encontrado com esses filtros.</p>";
}

document.addEventListener("click", event => {
  const toggle = event.target.closest("[data-toggle]");
  const complete = event.target.closest("[data-complete]");
  if (toggle) {
    const n = Number(toggle.dataset.toggle);
    completed.has(n) ? completed.delete(n) : completed.add(n);
    saveProgress();
  }
  if (complete) {
    completed.add(Number(complete.dataset.complete));
    saveProgress();
    document.getElementById("modulos").scrollIntoView({ behavior:"smooth" });
  }
});
[searchInput, phaseFilter, statusFilter].forEach(el => el.addEventListener("input", renderModules));

document.getElementById("continueBtn").addEventListener("click", () => {
  const next = MODULES.find(m => !completed.has(m.number));
  if (!next) {
    document.getElementById("modulos").scrollIntoView({ behavior:"smooth" });
    return;
  }
  openModule(next.number);
});

const quizForm = document.getElementById("quizForm");
QUIZ.forEach((item, i) => {
  const fieldset = document.createElement("fieldset");
  fieldset.className = "question";
  fieldset.innerHTML = `<legend>${i + 1}. ${item.q}</legend>` +
    item.options.map((option, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${option}</label>`).join("") +
    `<p class="feedback" id="feedback-${i}"></p>`;
  quizForm.appendChild(fieldset);
});
document.getElementById("checkQuizBtn").addEventListener("click", () => {
  let score = 0, answered = 0;
  QUIZ.forEach((item, i) => {
    const chosen = quizForm.querySelector(`input[name="q${i}"]:checked`);
    const feedback = document.getElementById(`feedback-${i}`);
    if (!chosen) {
      feedback.className = "feedback show no";
      feedback.textContent = "Escolha uma resposta para esta situação.";
      return;
    }
    answered++;
    const ok = Number(chosen.value) === item.answer;
    if (ok) score++;
    feedback.className = `feedback show ${ok ? "ok" : "no"}`;
    feedback.textContent = `${ok ? "✅ Certo." : "❌ Não é essa."} ${item.why}`;
  });
  document.getElementById("quizResult").textContent = answered < QUIZ.length
    ? `Você respondeu ${answered} de ${QUIZ.length}. Complete todas para ver o resultado.`
    : `Resultado: ${score} de ${QUIZ.length}. ${score >= 4 ? "Você atingiu o critério do exercício do Módulo 1. 🎉" : "Releia os sinais de golpe e tente de novo, sem pressa."}`;
});

const checklist = document.getElementById("checklist");
CHECKLIST.forEach((text, i) => {
  const label = document.createElement("label");
  label.innerHTML = `<input type="checkbox" data-check="${i}" ${checks.has(i) ? "checked" : ""}> <span>${text}</span>`;
  checklist.appendChild(label);
});
checklist.addEventListener("change", event => {
  const i = Number(event.target.dataset.check);
  event.target.checked ? checks.add(i) : checks.delete(i);
  localStorage.setItem(CHECK_KEY, JSON.stringify([...checks]));
});

/* ---------- Leitor de módulos 2 a 26 ---------- */
const CONTENT = window.COURSE_CONTENT || {};
const MODULE_CHECK_KEY = "seguranca-digital-checklists-v1";
let moduleChecks = JSON.parse(localStorage.getItem(MODULE_CHECK_KEY) || "{}");
let currentModule = null;

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function openModule(number) {
  if (number === 1) {
    document.getElementById("aula-1").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const m = MODULES.find(x => x.number === number);
  const c = CONTENT[number];
  const leitor = document.getElementById("leitor");
  const box = document.getElementById("leitorConteudo");
  if (!m || !c) return;
  currentModule = number;
  const done = completed.has(number);
  const savedChecks = new Set(moduleChecks[number] || []);
  box.innerHTML = `
    <p class="eyebrow dark">${PHASES[m.phase]} · Módulo ${m.number} de 26 · ${esc(c.duration)}</p>
    <h2 id="leitor-titulo">Módulo ${m.number} — ${esc(m.title)}</h2>
    <p><strong>Objetivo:</strong> ${esc(m.objective)}</p>
    <p>${esc(c.intro)}</p>
    ${c.sections.map(s => `<h3>${esc(s.h)}</h3>${s.body}`).join("")}
    <h3>Prática guiada</h3>
    <ol class="steps">${c.practice.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
    <h3>Exercício: situações para responder</h3>
    <form id="moduleQuizForm">
      ${c.quiz.map((item, i) => `
        <fieldset class="question">
          <legend>${i + 1}. ${esc(item.q)}</legend>
          ${item.options.map((option, j) => `<label><input type="radio" name="mq${i}" value="${j}"> ${esc(option)}</label>`).join("")}
          <p class="feedback" id="mfeedback-${i}"></p>
        </fieldset>`).join("")}
    </form>
    <button id="checkModuleQuizBtn" class="btn primary" type="button">Conferir respostas</button>
    <p id="moduleQuizResult" class="result" aria-live="polite"></p>
    <h3>Checklist do módulo</h3>
    <div class="checklist" id="moduleChecklist">
      ${c.checklist.map((text, i) => `<label><input type="checkbox" data-mcheck="${i}" ${savedChecks.has(i) ? "checked" : ""}> <span>${esc(text)}</span></label>`).join("")}
    </div>
    <h3>Projeto da semana</h3>
    <p>${esc(c.project)}</p>
    <h3>Critério de conclusão</h3>
    <p>${esc(m.criterion)}</p>
    <div class="lesson-nav">
      <button class="btn ghost-dark" type="button" data-open="${number - 1}">← Módulo ${number - 1}</button>
      <button class="btn primary" type="button" data-complete-module="${number}">${done ? "Módulo concluído ✓" : `Marcar Módulo ${number} como concluído`}</button>
      ${number < 26 ? `<button class="btn ghost-dark" type="button" data-open="${number + 1}">Módulo ${number + 1} →</button>` : `<a class="btn ghost-dark" href="#modulos">Voltar aos módulos</a>`}
    </div>`;
  leitor.classList.remove("hidden");
  leitor.scrollIntoView({ behavior: "smooth" });

  document.getElementById("checkModuleQuizBtn").addEventListener("click", () => {
    const form = document.getElementById("moduleQuizForm");
    let score = 0, answered = 0;
    c.quiz.forEach((item, i) => {
      const chosen = form.querySelector(`input[name="mq${i}"]:checked`);
      const feedback = document.getElementById(`mfeedback-${i}`);
      if (!chosen) {
        feedback.className = "feedback show no";
        feedback.textContent = "Escolha uma resposta para esta situação.";
        return;
      }
      answered++;
      const ok = Number(chosen.value) === item.answer;
      if (ok) score++;
      feedback.className = `feedback show ${ok ? "ok" : "no"}`;
      feedback.textContent = `${ok ? "✅ Certo." : "❌ Não é essa."} ${item.why}`;
    });
    document.getElementById("moduleQuizResult").textContent = answered < c.quiz.length
      ? `Você respondeu ${answered} de ${c.quiz.length}. Complete todas para ver o resultado.`
      : `Resultado: ${score} de ${c.quiz.length}. ${score >= Math.ceil(c.quiz.length * 0.8) ? "Ótimo! Você entendeu o módulo. 🎉" : "Releia as seções e tente de novo, sem pressa."}`;
  });

  document.getElementById("moduleChecklist").addEventListener("change", event => {
    const i = Number(event.target.dataset.mcheck);
    const set = new Set(moduleChecks[number] || []);
    event.target.checked ? set.add(i) : set.delete(i);
    moduleChecks[number] = [...set];
    localStorage.setItem(MODULE_CHECK_KEY, JSON.stringify(moduleChecks));
  });
}

document.addEventListener("click", event => {
  const open = event.target.closest("[data-open]");
  const completeModule = event.target.closest("[data-complete-module]");
  if (open) openModule(Number(open.dataset.open));
  if (completeModule) {
    completed.add(Number(completeModule.dataset.completeModule));
    saveProgress();
    openModule(Number(completeModule.dataset.completeModule));
  }
});

updateProgress();
renderModules();
