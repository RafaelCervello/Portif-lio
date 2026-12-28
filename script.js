const EMAIL = 'rafacervello@gmail.com';
const PHONE = 'tel:+5511946706027';
const GH = 'https://github.com/RafaelCervello';

const NAV = [
  ['inicio', '⌂', 'Início', 'Home'],
  ['sobre', '◷', 'Sobre', 'About'],
  ['habilidades', '⌘', 'Habilidades', 'Skills'],
  ['projetos', '▣', 'Projetos', 'Projects'],
  ['contato', '✉', 'Contato', 'Contact']
];

const SKILLS = [
  { title: ['Front-end', 'Front-end'], items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
  { title: ['Desenvolvimento', 'Development'], items: ['Android'] },
  { title: ['Ferramentas', 'Tools'], items: ['Git', 'GitHub', 'IA'] }
];

const PROJECTS = [
  {
    name: 'Stryker',
    initial: 'S',
    image: 'Photos/project-stryker.png',
    type: 'Android',
    state: ['Versão 1.0.0 disponível', 'Version 1.0.0 available'],
    desc: [
      'Aplicativo Android para organizar e acompanhar treinos.',
      'Android application to organize and track workouts.'
    ],
    tags: ['Android'],
    repo: '/Stryker'
  },
  {
    name: 'PerfectCam',
    initial: 'P',
    image: 'Photos/project-perfectcam.png',
    type: 'Android',
    state: ['Em desenvolvimento', 'In development'],
    desc: [
      'Projeto de aplicativo voltado à análise de cenas e orientação para fotografias.',
      'An app project focused on scene analysis and photography guidance.'
    ],
    tags: ['Android']
  },
  {
    name: 'Globo Rolamentos',
    initial: 'GR',
    image: 'Photos/project-globo-rolamentos.png',
    type: 'Web',
    desc: [
      'Site responsivo para uma distribuidora, com troca de tema, tabela de séries e formulário.',
      'Responsive website for a distributor, with theme switching, a series table and a form.'
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    site: 'https://rafaelcervello.github.io/globorolamentos/'
  },
  {
    name: 'INFO T16 SENAC',
    initial: 'T16',
    image: 'Photos/project-info-t16.png',
    type: 'Web',
    desc: [
      'Página de memórias da turma do curso técnico em informática.',
      'A memories page for an IT technician class.'
    ],
    tags: ['HTML', 'CSS', 'Bootstrap'],
    site: 'https://rafaelcervello.github.io/INFOT16/'
  }
];

const TIMELINE = [
  { title: ['Técnico em Informática', 'IT Technician'], place: 'SENAC' },
  { title: ['Estagiário', 'Intern'], place: 'Padaria São Bento' },
  { title: ['Vendedor', 'Salesperson'], place: 'Live Cell' },
  {
    title: ['Jovem Aprendiz', 'Apprentice'],
    place: ['Rede D’Or · Programa pelo CAMP Pinheiros', 'Rede D’Or · CAMP Pinheiros program']
  },
  {
    title: ['Ciência da Computação', 'Computer Science'],
    place: ['ENIAC · Em andamento', 'ENIAC · In progress']
  }
];

let lang = 0;

const tr = (pt, en) => lang ? en : pt;
const app = document.querySelector('#content');

function gmailComposeUrl() {
  const subject = tr(
    'Contato pelo portfólio',
    'Portfolio contact'
  );
  const body = tr(
    'Olá, Rafael!\n\nVi seu portfólio e gostaria de conversar sobre uma oportunidade.\n\nNome:\nEmpresa:\nMensagem:',
    'Hello, Rafael!\n\nI saw your portfolio and would like to discuss an opportunity.\n\nName:\nCompany:\nMessage:'
  );

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const esc = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

function navMarkup() {
  return NAV.map(([id, icon, pt, en]) =>
    `<a class="nav-link" href="#${id}" data-section="${id}">
      <span class="nav-icon" aria-hidden="true">${icon}</span>
      <span class="nav-label">${lang ? en : pt}</span>
    </a>`
  ).join('');
}

function render() {
  document.documentElement.lang = lang ? 'en' : 'pt-BR';
  document.querySelector('#language').textContent = lang ? 'PT' : 'EN';
  document.querySelector('#language').setAttribute(
    'aria-label',
    lang ? 'Switch to Portuguese' : 'Switch to English'
  );

  document.querySelector('#desktop-nav').innerHTML = navMarkup();
  document.querySelector('#mobile-nav').innerHTML = NAV.map(([id, , pt, en]) =>
    `<a href="#${id}" data-section="${id}">${lang ? en : pt}</a>`
  ).join('');

  app.innerHTML = `
    <section class="hero" id="inicio">
      <div class="hero-copy">
        <div class="eyebrow">${tr(
          'Ciência da Computação · Desenvolvedor em formação',
          'Computer Science · Developer in training'
        )}</div>
        <h1>Rafael Cervello<br><span>da Rocha</span></h1>
        <p class="lead">${tr(
          'Gosto de tirar uma ideia do papel e ver funcionando. Estudo Ciência da Computação e busco minha primeira oportunidade em desenvolvimento de software, com objetivo de evoluir para Full Stack.',
          'I enjoy turning ideas into working products. I study Computer Science and am looking for an opportunity in software development, with the goal of growing into a Full Stack developer.'
        )}</p>
        <div class="hero-meta">
          <span><i class="dot"></i>${tr('Aberto a oportunidades', 'Open to opportunities')}</span>
          <span>⌖ Guarulhos, SP — Brasil</span>
        </div>
        <div class="actions">
          <a class="btn" href="#projetos">${tr('Explorar projetos', 'Explore projects')} <span>↗</span></a>
          <a class="btn secondary" href="${gmailComposeUrl()}" target="_blank" rel="noopener noreferrer">${tr('Entrar em contato', 'Get in touch')}</a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="portrait-frame">
          <img src="Photos/foto-perfil.png" alt="Retrato de Rafael Cervello" onerror="this.style.display='none'">
        </div>
        <div class="terminal" aria-label="${tr(
          'Painel demonstrativo com informações do perfil',
          'Demonstration panel with profile information'
        )}">
          <div class="terminal-bar">
            <span class="traffic"></span>
            <span class="traffic"></span>
            <span class="traffic"></span>
            <span class="terminal-title">rafael@portfolio: ~</span>
          </div>
          <pre><span class="prompt">$</span> cat perfil.json
{
  <span class="value">"formacao"</span>: "Ciência da Computação",
  <span class="value">"instituicao"</span>: "ENIAC",
  <span class="value">"foco"</span>: "Desenvolvimento de software",
  <span class="value">"objetivo"</span>: "Full Stack"
}
<span class="prompt">$</span> ls projetos/
<span class="comment">Stryker/  PerfectCam/  GloboRolamentos/  INFOT16/</span>
<span class="prompt">$</span> <span class="comment">_</span></pre>
        </div>
      </div>
    </section>

    <section id="sobre" class="fade">
      <div class="section-head">
        <div>
          <div class="section-kicker">${tr('Trajetória', 'Background')}</div>
          <h2>${tr('Sobre mim', 'About me')}</h2>
        </div>
        <p class="section-intro">${tr(
          'Uma trajetória em construção, combinando formação técnica, experiência profissional e projetos próprios.',
          'A journey in progress, combining technical education, professional experience and personal projects.'
        )}</p>
      </div>
      <div class="about-grid">
        <div class="about-copy">
          <p>${tr(
            'Concluí o Técnico em Informática no SENAC e curso Ciência da Computação no ENIAC. Também estou realizando um treinamento na área de Tecnologia da Informação pela Hashtag.',
            'I completed the IT Technician course at SENAC and study Computer Science at ENIAC. I am also taking an Information Technology training program at Hashtag.'
          )}</p>
          <p>${tr(
            'Tenho interesse em desenvolvimento de software e gosto especialmente de transformar ideias em aplicações e soluções que possam ser utilizadas na prática. Busco uma oportunidade de estágio para aprender com projetos reais e contribuir com a equipe.',
            'I am interested in software development and especially enjoy turning ideas into practical applications and solutions. I am looking for an internship where I can learn through real projects and contribute to a team.'
          )}</p>
          <p class="muted">${tr(
            'Inglês: nível A2, em evolução para B1.',
            'English: A2 level, progressing toward B1.'
          )}</p>
        </div>
        <div class="timeline">
          ${TIMELINE.map(item => `
            <div class="timeline-item">
              <small>${Array.isArray(item.title) ? item.title[lang] : item.title}</small>
              <h3>${Array.isArray(item.place) ? item.place[lang] : item.place}</h3>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section id="habilidades" class="fade">
      <div class="section-head">
        <div>
          <div class="section-kicker">${tr('Caixa de ferramentas', 'Toolbox')}</div>
          <h2>${tr('Habilidades', 'Skills')}</h2>
        </div>
        <p class="section-intro">${tr(
          'Tecnologias e ferramentas presentes nos meus estudos e projetos.',
          'Technologies and tools used in my studies and projects.'
        )}</p>
      </div>
      <div class="skill-grid">
        ${SKILLS.map(group => `
          <article class="skill-group">
            <h3>${group.title[lang]}</h3>
            <div class="chips">
              ${group.items.map(item =>
                `<span class="chip"><i aria-hidden="true">&lt;/&gt;</i>${esc(item)}</span>`
              ).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section id="projetos" class="fade">
      <div class="section-head">
        <div>
          <div class="section-kicker">${tr('Trabalhos selecionados', 'Selected work')}</div>
          <h2>${tr('Projetos', 'Projects')}</h2>
        </div>
        <p class="section-intro">${tr(
          'Projetos acadêmicos e pessoais que representam meu aprendizado e minha evolução.',
          'Academic and personal projects that reflect my learning and progress.'
        )}</p>
      </div>
      <div class="project-list">
        ${PROJECTS.map(project => `
          <article class="project${project.site ? ' project-website' : ''}">
            <div class="project-art">
              <img src="${project.image}" alt="${esc(project.name)}">
            </div>
            <div class="project-content">
              <h3>
                ${esc(project.name)}
                ${project.state ? `<span class="status-tag">${project.state[lang]}</span>` : ''}
              </h3>
              <span class="muted" style="font-size:.76rem">${esc(project.type)}</span>
              <p>${project.desc[lang]}</p>
              <div class="project-tags">
                ${project.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}
              </div>
              <div class="project-links">
                ${project.site
                  ? `<a href="${project.site}" target="_blank" rel="noopener noreferrer">${tr('Visitar site', 'Visit website')} ↗</a>`
                  : ''}
                ${project.repo
                  ? `<a href="${GH + project.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                  : ''}
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section id="contato" class="fade">
      <div class="section-kicker">${tr('Vamos conversar', 'Get in touch')}</div>
      <div class="contact-panel">
        <h3>${tr(
          'Estou aberto a oportunidades de estágio e desenvolvimento. Quero aprender, evoluir e contribuir com projetos reais.',
          'I am open to internship and development opportunities. I want to learn, grow and contribute to real projects.'
        )}</h3>
        <p class="muted">${tr(
          'Se você procura alguém curioso, comprometido e disposto a aprender, vamos conversar.',
          'If you are looking for someone curious, committed and eager to learn, let’s talk.'
        )}</p>
        <div class="actions">
          <a class="btn" href="${gmailComposeUrl()}" target="_blank" rel="noopener noreferrer">${tr('Enviar e-mail', 'Send an email')} ↗</a>
          <a class="btn secondary" href="${GH}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <div class="contact-details">
          <span>✉ ${EMAIL}</span>
          <a href="${PHONE}" style="text-decoration:none;color:inherit">☎ (11) 94670-6027</a>
          <span>⌖ Guarulhos, SP</span>
        </div>
      </div>
    </section>
  `;

  document.querySelector('#year').textContent = new Date().getFullYear();
  observeSections();
}

const sidebar = document.querySelector('#sidebar');

document.querySelector('#sidebar-toggle').addEventListener('click', () => {
  const expanded = sidebar.classList.toggle('expanded');
  document.querySelector('#sidebar-toggle').setAttribute('aria-expanded', String(expanded));
});

document.querySelector('#language').addEventListener('click', () => {
  lang = 1 - lang;
  render();
});

const reveal = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

const active = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('[data-section]').forEach(link => {
        link.classList.toggle('active', link.dataset.section === entry.target.id);
      });
    }
  });
}, { rootMargin: '-38% 0px -52% 0px' });

function observeSections() {
  document.querySelectorAll('.fade').forEach(element => reveal.observe(element));
  document.querySelectorAll('main section').forEach(element => active.observe(element));
}

if (matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    document.querySelector('#glow').style.setProperty('--x', `${event.clientX}px`);
    document.querySelector('#glow').style.setProperty('--y', `${event.clientY}px`);
  }, { passive: true });
}

render();
