/* ==========================================================================
   DESIGN ENGINEER PORTFOLIO - INTERACTIVE LOGIC (ES6)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Glow Cursor Tracking
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // 2. Project Filtering System
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 3. Design Engineering Sandbox Controls
  const sliderRadius = document.getElementById('sliderRadius');
  const sliderGlow = document.getElementById('sliderGlow');
  const selectAccent = document.getElementById('selectAccent');

  const valRadius = document.getElementById('valRadius');
  const valGlow = document.getElementById('valGlow');
  const valAccent = document.getElementById('valAccent');

  const root = document.documentElement;

  if (sliderRadius && sliderGlow && selectAccent) {
    sliderRadius.addEventListener('input', (e) => {
      const radiusVal = `${e.target.value}px`;
      valRadius.textContent = radiusVal;
      root.style.setProperty('--sandbox-radius', radiusVal);
    });

    sliderGlow.addEventListener('input', (e) => {
      const glowVal = `${e.target.value}px`;
      valGlow.textContent = glowVal;
      root.style.setProperty('--sandbox-glow', glowVal);
    });

    selectAccent.addEventListener('change', (e) => {
      let colorVal = e.target.value;
      if (colorVal === 'emerald') colorVal = '#10b981';
      valAccent.textContent = e.target.options[e.target.selectedIndex].text.split(' ')[0];
      root.style.setProperty('--sandbox-accent', colorVal);
    });
  }

  // 4. Modal Drawer for Project Demos
  const modalOverlay = document.getElementById('demoModal');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');
  const demoBtns = document.querySelectorAll('.project-btn-demo');

  const projectDetailsMap = {
    '1': {
      title: 'Aetheria Luxury Design System',
      badge: 'Design System & Tokens',
      image: './assets/project1.jpg',
      overview: 'Aetheria es una arquitectura completa de tokens y componentes escalables diseñada para aplicaciones web premium. Incluye soporte para temas dinámicos, accesibilidad WCAG AAA y un CLI interno de generación de componentes.',
      features: [
        'Sistema de tokens JSON transformables a CSS, SCSS y JavaScript',
        'Más de 45 componentes de alta fidelidad con micro-interacciones a 60fps',
        'Docgen automatizado con pruebas de regresión visual'
      ],
      codeSnippet: `// Aetheria Token Engine
const tokens = {
  color: { primary: { obsidian: '#07080a', gold: '#d4af37' } },
  elevation: { luxury: '0 20px 50px rgba(0, 0, 0, 0.8)' }
};
export const applyTokens = (theme) => document.documentElement.dataset.theme = theme;`
    },
    '2': {
      title: 'LuxConfig 3D Real-time Configurator',
      badge: '3D & WebGL Canvas',
      image: './assets/project2.jpg',
      overview: 'Estudio de configuración 3D interactivo que permite renderizar materiales de lujo en tiempo real dentro del navegador usando Three.js y shaders personalizados en GLSL.',
      features: [
        'Carga diferida de modelos GLTF/GLB optimizados con compresión Draco',
        'Shaders de simulación de iluminación física (PBR) para reflejos metálicos',
        'Interfaz de usuario flotante con respuesta táctil y orientación 360°'
      ],
      codeSnippet: `// Custom Shader Chunk for Metal Surface Glow
const customFragmentShader = \`
  uniform vec3 uGoldTone;
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.7 - dot(vNormal, vec3(0, 0, 1.0)), 2.0);
    gl_FragColor = vec4(uGoldTone * intensity, 1.0);
  }\`;`
    },
    '3': {
      title: 'Nova AI Luxury Analytics Dashboard',
      badge: 'Data Visualization & AI',
      image: './assets/project3.jpg',
      overview: 'Dashboard de monitoreo financiero e inteligencia artificial con renderizado de gráficos vectoriales avanzados mediante D3.js y diseño de tarjetas modulares.',
      features: [
        'Stream de datos en tiempo real mediante WebSockets con amortiguación de cuadros',
        'Paleta nocturna abisal optimizada para reducir la fatiga visual',
        'Exportación de informes vectoriales y componentes interactivos'
      ],
      codeSnippet: `// High Precision Render Loop
function renderChartStream(dataStream) {
  requestAnimationFrame(() => {
    d3.select('#chartCanvas')
      .selectAll('.line-segment')
      .data(dataStream)
      .join('path')
      .attr('stroke', 'var(--accent-gold)');
  });
}`
    }
  };

  demoBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pId = btn.getAttribute('data-project');
      const details = projectDetailsMap[pId];

      if (details) {
        modalContent.innerHTML = `
          <span class="project-category-badge" style="position:static; display:inline-block; margin-bottom:1rem;">${details.badge}</span>
          <h2 style="font-family:var(--font-heading); font-size:2rem; margin-bottom:1rem; color:var(--text-primary);">${details.title}</h2>
          <img src="${details.image}" alt="${details.title}" style="width:100%; height:250px; object-fit:cover; border-radius:12px; margin-bottom:1.5rem; border:1px solid var(--border-gold);">
          <p style="color:var(--text-secondary); line-height:1.7; margin-bottom:1.5rem;">${details.overview}</p>
          <h4 style="font-family:var(--font-heading); color:var(--accent-gold-light); margin-bottom:0.75rem;">Highlights Técnicos:</h4>
          <ul style="color:var(--text-secondary); margin-left:1.25rem; margin-bottom:1.5rem; line-height:1.8;">
            ${details.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
          <h4 style="font-family:var(--font-heading); color:var(--accent-gold-light); margin-bottom:0.75rem;">Snippet de Arquitectura:</h4>
          <pre style="background:rgba(7,8,10,0.9); padding:1rem; border-radius:8px; border:1px solid var(--border-subtle); color:var(--accent-silver); font-family:var(--font-mono); font-size:0.82rem; overflow-x:auto;"><code>${details.codeSnippet}</code></pre>
        `;
        modalOverlay.classList.add('active');
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  // 5. Contact Form Submission & Toast Notification
  const contactForm = document.getElementById('contactForm');
  const toastContainer = document.getElementById('toastContainer');

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span> <div><strong>Mensaje Enviado</strong><div style="font-size:0.82rem; color:var(--text-secondary);">${message}</div></div>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      showToast(`Gracias ${name}, tu mensaje ha sido registrado exitosamente.`);
      contactForm.reset();
    });
  }

});
