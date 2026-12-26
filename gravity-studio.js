(() => {
  "use strict";

  const topics = [
    {
      id: "nbody", title: "N-body gravitation", label: "N-body gravity", symbol: "∑F",
      description: "Watch a small star cluster evolve as every body pulls on every other body.",
      equation: "Fᵢ = ∑ⱼ G mᵢmⱼ (rⱼ − rᵢ) / |rⱼ − rᵢ|³",
      model: "A softened Newtonian, all-to-all gravity model. Each orbit is an educational approximation; long-term orbits can become chaotic.",
      badge: "NEWTONIAN GRAVITY",
      controls: [
        { key: "count", label: "Number of bodies", min: 3, max: 12, step: 1, value: 7, unit: "bodies" },
        { key: "gravity", label: "Gravitational strength", min: 0.3, max: 1.8, step: 0.1, value: 1, unit: "×" },
        { key: "speed", label: "Initial orbital speed", min: 0.5, max: 1.5, step: 0.05, value: 1, unit: "×" },
      ],
    },
    {
      id: "orbit", title: "Orbital mechanics & spacecraft trajectories", label: "Orbital mechanics", symbol: "↗",
      description: "Explore how altitude, orbital speed, and a small thrust change a spacecraft's path.",
      equation: "v₍cᵢᵣcᵤₗₐᵣ₎ = √(GM / r)   ·   ε = v²/2 − GM/r",
      model: "A two-body, patched-free visualization of a spacecraft around one central planet. Thrust is represented as a simple change in trajectory, not mission-design guidance.",
      badge: "TWO-BODY ORBIT",
      controls: [
        { key: "altitude", label: "Orbit altitude", min: 70, max: 230, step: 5, value: 145, unit: "u" },
        { key: "speed", label: "Launch speed", min: 0.55, max: 1.5, step: 0.05, value: 1, unit: "× circular" },
        { key: "burn", label: "Prograde thrust", min: 0, max: 1, step: 0.05, value: 0.2, unit: "×" },
      ],
    },
    {
      id: "rigid", title: "Rigid-body rotational dynamics", label: "Rotational dynamics", symbol: "↻",
      description: "Apply a torque and see how a wheel's moment of inertia resists angular acceleration.",
      equation: "τ = Iα   ·   L = Iω   ·   Kᵣₒₜ = ½Iω²",
      model: "A rigid disk with constant applied torque and a simple viscous drag term. The spoke motion makes angular speed and direction visible.",
      badge: "RIGID-BODY MODEL",
      controls: [
        { key: "torque", label: "Applied torque", min: -1, max: 1, step: 0.05, value: 0.6, unit: "N·m" },
        { key: "inertia", label: "Moment of inertia", min: 0.25, max: 1.5, step: 0.05, value: 0.7, unit: "kg·m²" },
        { key: "drag", label: "Rotational drag", min: 0, max: 0.8, step: 0.05, value: 0.15, unit: "×" },
      ],
    },
    {
      id: "chaos", title: "Chaos & nonlinear oscillators", label: "Chaos & oscillators", symbol: "∿",
      description: "Drive a pendulum beyond simple harmonic motion and watch its response become nonlinear.",
      equation: "θ̈ + βθ̇ + (g/L)sin θ = A cos(Ωt)",
      model: "A numerically stepped, driven damped pendulum. Strong driving can produce sensitive, irregular motion; this is a qualitative model, not a chaos certification.",
      badge: "DRIVEN PENDULUM",
      controls: [
        { key: "drive", label: "Driving amplitude", min: 0, max: 1.5, step: 0.05, value: 0.9, unit: "×" },
        { key: "damping", label: "Damping", min: 0, max: 0.8, step: 0.05, value: 0.18, unit: "×" },
        { key: "frequency", label: "Drive frequency", min: 0.4, max: 2, step: 0.05, value: 1.1, unit: "rad/s" },
      ],
    },
    {
      id: "waves", title: "Standing waves & acoustic resonance", label: "Standing waves", symbol: "∩",
      description: "Find the nodes and antinodes that form when waves reflect and resonate.",
      equation: "y(x,t) = A sin(nπx/L) cos(ωt)",
      model: "A fixed-end string showing one normal mode. Harmonic number sets the node count; the animation is scaled for visibility.",
      badge: "NORMAL MODES",
      controls: [
        { key: "harmonic", label: "Harmonic number", min: 1, max: 8, step: 1, value: 3, unit: "n" },
        { key: "amplitude", label: "Wave amplitude", min: 0.2, max: 1, step: 0.05, value: 0.7, unit: "×" },
        { key: "frequency", label: "Oscillation rate", min: 0.4, max: 1.8, step: 0.05, value: 1, unit: "×" },
      ],
    },
    {
      id: "fracture", title: "Fracture mechanics & material stress", label: "Fracture & stress", symbol: "⟐",
      description: "See stress concentrate around a crack tip, and compare the load with a material's toughness.",
      equation: "Kᵢ = Yσ√(πa)   ·   crack growth when Kᵢ ≥ Kᵢc",
      model: "A qualitative, mode-I crack-tip stress field. The stress-intensity indicator compares a simplified load with the selected toughness; it is not an engineering safety assessment.",
      badge: "CRACK-TIP MODEL",
      controls: [
        { key: "load", label: "Applied stress", min: 0.1, max: 1, step: 0.05, value: 0.55, unit: "×" },
        { key: "crack", label: "Initial crack length", min: 0.1, max: 0.9, step: 0.05, value: 0.45, unit: "a" },
        { key: "toughness", label: "Material toughness", min: 0.3, max: 1.5, step: 0.05, value: 0.85, unit: "Kᵢc" },
      ],
    },
    {
      id: "fluid", title: "Turbulent fluid flow", label: "Fluid flow", symbol: "≈",
      description: "Follow moving tracers as a fluid passes an obstacle and forms a wake.",
      equation: "Re = ρvD/μ   ·   ∇ · u = 0",
      model: "A two-dimensional visual flow field with an obstacle and Reynolds-number-inspired wake. Real turbulence is three-dimensional and has many more interacting scales.",
      badge: "2D FLOW MODEL",
      controls: [
        { key: "speed", label: "Flow speed", min: 0.2, max: 1.5, step: 0.05, value: 0.8, unit: "m/s" },
        { key: "viscosity", label: "Viscosity", min: 0.1, max: 1, step: 0.05, value: 0.35, unit: "×" },
        { key: "obstacle", label: "Obstacle diameter", min: 0.25, max: 0.9, step: 0.05, value: 0.55, unit: "×" },
      ],
    },
    {
      id: "climate", title: "Weather & climate modeling", label: "Weather & climate", symbol: "☼",
      description: "Change sunlight, reflectivity, and greenhouse trapping in a simple planetary energy-balance model.",
      equation: "absorbed sunlight = outgoing heat   ·   C dT/dt = F",
      model: "A global energy-balance teaching model, not a forecast. It illustrates how planetary albedo and greenhouse forcing affect an average temperature.",
      badge: "ENERGY-BALANCE MODEL",
      controls: [
        { key: "solar", label: "Incoming sunlight", min: 900, max: 1500, step: 10, value: 1360, unit: "W/m²" },
        { key: "albedo", label: "Planetary albedo", min: 5, max: 70, step: 1, value: 30, unit: "%" },
        { key: "greenhouse", label: "Greenhouse trapping", min: 0, max: 1, step: 0.05, value: 0.55, unit: "×" },
      ],
    },
    {
      id: "heat", title: "Heat transfer & phase change", label: "Heat & phase change", symbol: "♨",
      description: "Watch heat diffuse across a material and see regions cross a simplified melting threshold.",
      equation: "∂T/∂t = α∇²T   ·   Q = mcΔT + mL",
      model: "A finite-difference heat-plate visualization with a latent-heat slowdown near the phase threshold. Temperature and phase are normalized for teaching.",
      badge: "HEAT-DIFFUSION MODEL",
      controls: [
        { key: "heater", label: "Heater power", min: 0.1, max: 1, step: 0.05, value: 0.75, unit: "×" },
        { key: "conductivity", label: "Thermal conductivity", min: 0.1, max: 1, step: 0.05, value: 0.5, unit: "×" },
        { key: "latent", label: "Latent heat", min: 0.1, max: 1, step: 0.05, value: 0.55, unit: "×" },
      ],
    },
    {
      id: "optics", title: "Wave optics: diffraction & interference", label: "Wave optics", symbol: "◎",
      description: "Change wavelength and slit geometry to see an interference pattern spread across a screen.",
      equation: "bright fringes: d sin θ = mλ   ·   diffraction envelope ∝ sinc²",
      model: "A far-field double-slit intensity pattern with a single-slit envelope. The screen is schematic; distances are not to scale.",
      badge: "DOUBLE-SLIT MODEL",
      controls: [
        { key: "wavelength", label: "Wavelength", min: 380, max: 700, step: 5, value: 550, unit: "nm" },
        { key: "separation", label: "Slit separation", min: 0.3, max: 2.5, step: 0.1, value: 1.2, unit: "mm" },
        { key: "slitWidth", label: "Slit width", min: 0.1, max: 0.8, step: 0.05, value: 0.4, unit: "mm" },
      ],
    },
    {
      id: "plasma", title: "Magnetohydrodynamics & plasma confinement", label: "Plasma confinement", symbol: "⊙",
      description: "Explore how charged particles spiral around magnetic-field lines inside a confinement chamber.",
      equation: "F = q(E + v × B)   ·   rₗ = mv⊥/(|q|B)",
      model: "A single-particle gyro-orbit inside a schematic magnetic bottle. It introduces Lorentz-force confinement; it is not a plasma-device design or performance model.",
      badge: "LORENTZ-FORCE MODEL",
      controls: [
        { key: "field", label: "Magnetic field", min: 0.15, max: 1.5, step: 0.05, value: 0.8, unit: "T" },
        { key: "charge", label: "Particle charge", min: 0.2, max: 1.5, step: 0.05, value: 0.9, unit: "q" },
        { key: "speed", label: "Particle speed", min: 0.3, max: 1.5, step: 0.05, value: 0.8, unit: "×" },
      ],
    },
    {
      id: "quantum", title: "Many-body quantum mechanics", label: "Many-body quantum", symbol: "ψ",
      description: "Compare occupied quantum states and their probability density inside a one-dimensional well.",
      equation: "n(x) = ∑ᵢ |ψᵢ(x)|²   ·   Eₙ ∝ n²/L²",
      model: "An illustrative one-dimensional multi-particle well using occupied standing-wave states and a tunable interaction term. It is not a full ab initio quantum-chemistry calculation.",
      badge: "1D MANY-BODY MODEL",
      controls: [
        { key: "particles", label: "Occupied states", min: 1, max: 7, step: 1, value: 3, unit: "states" },
        { key: "interaction", label: "Interaction strength", min: 0, max: 1, step: 0.05, value: 0.35, unit: "×" },
        { key: "well", label: "Well width", min: 0.35, max: 1, step: 0.05, value: 0.75, unit: "×" },
      ],
    },
    {
      id: "molecular", title: "Molecular dynamics", label: "Molecular dynamics", symbol: "⠿",
      description: "Observe a two-dimensional particle system as temperature and density change.",
      equation: "m d²rᵢ/dt² = −∇ᵢU   ·   Uₗⱼ = 4ε[(σ/r)¹² − (σ/r)⁶]",
      model: "A small 2D Lennard–Jones particle box with periodic boundaries and a simple temperature rescale. It demonstrates molecular motion, not laboratory material properties.",
      badge: "LJ PARTICLE MODEL",
      controls: [
        { key: "temperature", label: "Temperature", min: 0.1, max: 1, step: 0.05, value: 0.45, unit: "×" },
        { key: "density", label: "Relative density", min: 0.2, max: 0.8, step: 0.05, value: 0.5, unit: "×" },
        { key: "count", label: "Particle count", min: 16, max: 64, step: 4, value: 36, unit: "atoms" },
      ],
    },
    {
      id: "fission", title: "Nuclear fission & radiation transport", label: "Fission & transport", symbol: "☢",
      description: "Follow a simplified neutron population through absorption and branching fission events.",
      equation: "neutron balance: births − absorptions − leakage",
      model: "An abstract branching and transport teaching model. It illustrates multiplication, absorption, and leakage only; it is not a reactor, weapon, or radiation-shielding design tool.",
      badge: "ABSTRACT BRANCHING MODEL",
      controls: [
        { key: "yield", label: "Neutrons per event", min: 1, max: 3.5, step: 0.1, value: 2.2, unit: "average" },
        { key: "absorption", label: "Absorber fraction", min: 0, max: 0.8, step: 0.05, value: 0.25, unit: "×" },
        { key: "moderation", label: "Moderation", min: 0, max: 1, step: 0.05, value: 0.5, unit: "×" },
      ],
    },
  ];

  const palette = {
    bg: "#08111f", panel: "#111e30", line: "rgba(155, 181, 210, .16)",
    muted: "#8e9db2", text: "#eaf0f8", mint: "#86edc1",
    blue: "#79baff", pink: "#ff9aab", amber: "#ffc878", orange: "#ff9b72",
  };
  const canvas = document.getElementById("simulationCanvas");
  const ctx = canvas.getContext("2d");
  const celebrationCanvas = document.getElementById("celebrationCanvas");
  const celebrationContext = celebrationCanvas.getContext("2d");
  const tabs = document.getElementById("topicTabs");
  const controlList = document.getElementById("controlList");
  const metricsRow = document.getElementById("metricsRow");
  const settings = {};
  let activeTopic = topics[0];
  let simulation = {};
  let running = true;
  let lastFrame = 0;
  let lastMetricsUpdate = 0;
  let resizeTimer = 0;
  let fissionEvents = 0;
  const visitedTopics = new Set([activeTopic.id]);
  const celebrationParticles = [];
  let celebrationFrame = 0;
  let celebrationScale = 1;

  function initializeSettings() {
    topics.forEach((topic) => {
      settings[topic.id] = {};
      topic.controls.forEach((control) => { settings[topic.id][control.key] = control.value; });
    });
  }

  function buildTopicNavigation() {
    tabs.replaceChildren();
    document.getElementById("topicCards").replaceChildren();
    topics.forEach((topic, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "topic-tab";
      tab.id = `tab-${topic.id}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "simulationPanel");
      tab.setAttribute("aria-selected", String(index === 0));
      tab.tabIndex = index === 0 ? 0 : -1;
      tab.innerHTML = `<span class="tab-number">${String(index + 1).padStart(2, "0")}</span><span>${topic.label}</span>`;
      tab.addEventListener("click", () => selectTopic(topic.id));
      tab.addEventListener("keydown", handleTabKeydown);
      tabs.appendChild(tab);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "topic-card";
      if (index === 0) card.classList.add("is-active");
      card.dataset.topic = topic.id;
      card.innerHTML = `<span class="card-number">${String(index + 1).padStart(2, "0")}</span><span class="card-symbol" aria-hidden="true">${topic.symbol}</span><strong>${topic.title}</strong><span class="card-arrow" aria-hidden="true">↗</span>`;
      card.addEventListener("click", () => {
        selectTopic(topic.id);
        document.querySelector(".lab-layout").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      document.getElementById("topicCards").appendChild(card);
    });
  }

  function handleTabKeydown(event) {
    const buttons = Array.from(tabs.querySelectorAll('[role="tab"]'));
    const index = buttons.indexOf(event.currentTarget);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault();
    buttons[next].focus();
    selectTopic(topics[next].id);
  }

  function buildControls() {
    controlList.replaceChildren();
    activeTopic.controls.forEach((control) => {
      const value = settings[activeTopic.id][control.key];
      const label = document.createElement("label");
      label.className = "slider-control";
      label.innerHTML = `<span class="label-line"><span>${control.label}</span><strong><span class="slider-value">${formatValue(value, control.step)}</span><small>${control.unit}</small></strong></span>`;
      const slider = document.createElement("input");
      slider.type = "range";
      slider.min = String(control.min);
      slider.max = String(control.max);
      slider.step = String(control.step);
      slider.value = String(value);
      slider.setAttribute("aria-label", control.label);
      const ends = document.createElement("span");
      ends.className = "range-ends";
      ends.innerHTML = `<span>${formatValue(control.min, control.step)}</span><span>${formatValue(control.max, control.step)}</span>`;
      label.append(slider, ends);
      slider.addEventListener("input", () => {
        settings[activeTopic.id][control.key] = Number(slider.value);
        label.querySelector(".slider-value").textContent = formatValue(Number(slider.value), control.step);
        updateRangeFill(slider);
        updateMetrics();
        if ((activeTopic.id === "nbody" && (control.key === "count" || control.key === "speed")) ||
            (activeTopic.id === "molecular" && (control.key === "count" || control.key === "density")) ||
            (activeTopic.id === "fission" && control.key === "absorption")) {
          resetSimulation();
        }
      });
      updateRangeFill(slider);
      controlList.appendChild(label);
    });
  }

  function formatValue(value, step) {
    if (step >= 1) return String(Math.round(value));
    if (step >= 0.1) return Number(value).toFixed(1);
    return Number(value).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  function updateRangeFill(input) {
    const percent = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min)) * 100;
    input.style.setProperty("--range-progress", `${percent}%`);
  }

  function selectTopic(id) {
    const selected = topics.find((topic) => topic.id === id);
    if (!selected || selected.id === activeTopic.id) return;
    visitedTopics.add(id);
    activeTopic = selected;
    document.querySelectorAll(".topic-tab").forEach((tab, index) => {
      const active = topics[index].id === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    const activeTab = tabs.querySelector(`#tab-${id}`);
    tabs.scrollTo({
      left: Math.max(0, activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2),
      behavior: "smooth",
    });
    document.querySelectorAll(".topic-card").forEach((card) => card.classList.toggle("is-active", card.dataset.topic === id));
    updateTopicCopy();
    buildControls();
    resetSimulation();
    const tabBounds = activeTab.getBoundingClientRect();
    const isFinalTopic =
      id === topics[topics.length - 1].id || visitedTopics.size === topics.length;
    burstCelebration(
      isFinalTopic ? "finale" : "topic",
      tabBounds.left + tabBounds.width / 2,
      tabBounds.top + tabBounds.height / 2
    );
  }

  function resizeCelebrationCanvas() {
    celebrationScale = Math.min(window.devicePixelRatio || 1, 2);
    celebrationCanvas.width = Math.round(window.innerWidth * celebrationScale);
    celebrationCanvas.height = Math.round(window.innerHeight * celebrationScale);
    celebrationContext.setTransform(celebrationScale, 0, 0, celebrationScale, 0, 0);
  }

  function burstCelebration(type, originX = window.innerWidth / 2, originY = window.innerHeight * 0.35) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const burstCount = type === "finale" ? 5 : type === "welcome" ? 4 : 3;
    const particlesPerBurst = type === "finale" ? 95 : type === "welcome" ? 58 : 42;
    const colors = ["#86edc1", "#79baff", "#ff9aab", "#ffc878", "#d6a6ff", "#ffffff"];

    for (let burst = 0; burst < burstCount; burst += 1) {
      window.setTimeout(() => {
        const spread = type === "finale" || type === "welcome" ? window.innerWidth * 0.55 : 90;
        const x = type === "topic"
          ? originX + (Math.random() - 0.5) * spread
          : window.innerWidth * ((burst + 0.5) / burstCount) + (Math.random() - 0.5) * spread * 0.25;
        const y = type === "topic"
          ? originY
          : window.innerHeight * (type === "finale" ? 0.18 + Math.random() * 0.35 : 0.12 + Math.random() * 0.25);

        for (let index = 0; index < particlesPerBurst; index += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 3 + Math.random() * (type === "finale" ? 8 : 5);
          const life = 75 + Math.random() * 70;
          celebrationParticles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2,
            gravity: 0.11 + Math.random() * 0.08,
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.22,
            size: 4 + Math.random() * 7,
            color: colors[Math.floor(Math.random() * colors.length)],
            life,
            maxLife: life,
            sparkle: Math.random() < (type === "finale" ? 0.42 : 0.22),
          });
        }

        if (!celebrationFrame) {
          celebrationFrame = window.requestAnimationFrame(drawCelebrationFrame);
        }
      }, burst * (type === "finale" ? 170 : 130));
    }
  }

  function drawCelebrationFrame() {
    celebrationFrame = 0;
    celebrationContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

    celebrationParticles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.vx *= 0.995;
      particle.rotation += particle.spin;
      particle.life -= 1;

      celebrationContext.save();
      celebrationContext.globalAlpha = Math.max(0, Math.min(1, particle.life / particle.maxLife));
      celebrationContext.fillStyle = particle.color;
      celebrationContext.translate(particle.x, particle.y);
      celebrationContext.rotate(particle.rotation);

      if (particle.sparkle) {
        drawSparkle(particle.size);
      } else {
        celebrationContext.fillRect(
          -particle.size / 2,
          -particle.size * 0.32,
          particle.size,
          particle.size * 0.64
        );
      }

      celebrationContext.restore();
    });

    for (let index = celebrationParticles.length - 1; index >= 0; index -= 1) {
      const particle = celebrationParticles[index];
      if (particle.life <= 0 || particle.y > window.innerHeight + 32) {
        celebrationParticles.splice(index, 1);
      }
    }

    if (celebrationParticles.length) {
      celebrationFrame = window.requestAnimationFrame(drawCelebrationFrame);
    } else {
      celebrationContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function drawSparkle(size) {
    celebrationContext.beginPath();
    for (let point = 0; point < 8; point += 1) {
      const radius = point % 2 === 0 ? size : size * 0.22;
      const angle = (point * Math.PI) / 4 - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) celebrationContext.moveTo(x, y);
      else celebrationContext.lineTo(x, y);
    }
    celebrationContext.closePath();
    celebrationContext.fill();
  }

  function updateTopicCopy() {
    const index = topics.indexOf(activeTopic);
    document.getElementById("topicCounter").textContent = `${String(index + 1).padStart(2, "0")} / 14 · ${activeTopic.label.toUpperCase()}`;
    document.getElementById("topicTitle").textContent = activeTopic.title;
    document.getElementById("topicDescription").textContent = activeTopic.description;
    document.getElementById("modelBadge").textContent = activeTopic.badge;
    document.getElementById("modelDescription").textContent = activeTopic.model;
    document.getElementById("equationText").textContent = activeTopic.equation;
    canvas.setAttribute("aria-label", `${activeTopic.title} simulation`);
    document.querySelector(".controls-panel").setAttribute("aria-label", `${activeTopic.title} controls`);
  }

  function randomGenerator(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function resetSimulation() {
    const random = randomGenerator(topics.indexOf(activeTopic) * 991 + 43);
    const values = settings[activeTopic.id];
    running = true;
    lastFrame = 0;
    fissionEvents = 0;
    simulation = { time: 0, trail: [], random };

    if (activeTopic.id === "nbody") {
      const width = canvas.clientWidth || 760;
      const height = canvas.clientHeight || 420;
      const radius = Math.min(width, height) * 0.26;
      const count = Math.round(values.count);
      simulation.bodies = Array.from({ length: count }, (_, index) => {
        const angle = 2 * Math.PI * index / count + (random() - 0.5) * 0.2;
        const distance = radius * (0.55 + random() * 0.65);
        const mass = 0.7 + random() * 0.8;
        const orbitSpeed = Math.sqrt(420 * values.gravity / distance) * values.speed;
        return {
          x: Math.cos(angle) * distance, y: Math.sin(angle) * distance,
          vx: -Math.sin(angle) * orbitSpeed, vy: Math.cos(angle) * orbitSpeed,
          mass, trail: [],
        };
      });
    }

    if (activeTopic.id === "chaos") {
      simulation.theta = 1.1;
      simulation.omega = 0;
      simulation.phase = 0;
      simulation.pendulumTrail = [];
    }

    if (activeTopic.id === "fluid") {
      simulation.particles = Array.from({ length: 155 }, () => ({
        x: random() * 1.1, y: random(), age: random(),
      }));
    }

    if (activeTopic.id === "heat") {
      simulation.gridWidth = 48;
      simulation.gridHeight = 30;
      simulation.heat = new Float32Array(simulation.gridWidth * simulation.gridHeight);
    }

    if (activeTopic.id === "molecular") {
      initializeMolecules(random);
    }

    if (activeTopic.id === "fission") {
      simulation.fuel = Array.from({ length: 75 }, (_, index) => ({
        x: 0.17 + (index % 10) * 0.073,
        y: 0.17 + Math.floor(index / 10) * 0.092,
        active: true,
      }));
      simulation.neutrons = Array.from({ length: 7 }, () => ({
        x: 0.07, y: 0.15 + random() * 0.7,
        vx: 0.25 + random() * 0.15, vy: (random() - 0.5) * 0.25,
        age: random(),
      }));
    }
    updateRunButton();
    updateMetrics();
  }

  function initializeMolecules(random) {
    const values = settings.molecular;
    const count = Math.round(values.count);
    const cols = Math.ceil(Math.sqrt(count * 1.5));
    const rows = Math.ceil(count / cols);
    const spacing = Math.sqrt(count / (0.55 + values.density));
    const boxWidth = Math.sqrt(spacing * spacing * count * 1.5);
    const boxHeight = boxWidth * 0.67;
    simulation.molecularBox = { width: boxWidth, height: boxHeight };
    simulation.particles = Array.from({ length: count }, (_, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return {
        x: (col + 0.5 + (random() - 0.5) * 0.14) * boxWidth / cols,
        y: (row + 0.5 + (random() - 0.5) * 0.14) * boxHeight / rows,
        vx: (random() - 0.5) * values.temperature * 2.5,
        vy: (random() - 0.5) * values.temperature * 2.5,
        trail: [],
      };
    });
    simulation.molecularClock = 0;
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(bounds.width * dpr);
    const pixelHeight = Math.round(bounds.height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function frameBackground(width, height) {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#0b1727");
    gradient.addColorStop(1, "#07111e");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(130, 157, 184, .045)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 38) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += 38) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
  }

  function drawText(text, x, y, color, size, align) {
    ctx.fillStyle = color || palette.muted;
    ctx.font = `${size || 11}px "DM Mono", monospace`;
    ctx.textAlign = align || "left";
    ctx.fillText(text, x, y);
  }

  function drawLine(x1, y1, x2, y2, color, width, dash) {
    ctx.beginPath();
    ctx.setLineDash(dash || []);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color || palette.line;
    ctx.lineWidth = width || 1;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawCircle(x, y, radius, color, alpha) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawArrow(x1, y1, x2, y2, color, width) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 7 * Math.cos(angle - Math.PI / 6), y2 - 7 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 7 * Math.cos(angle + Math.PI / 6), y2 - 7 * Math.sin(angle + Math.PI / 6));
    ctx.closePath(); ctx.fill();
  }

  function drawNBody(width, height, values) {
    const cx = width / 2;
    const cy = height / 2;
    const g = 420 * values.gravity;
    const bodies = simulation.bodies;
    const dt = 0.11;
    for (let i = 0; i < bodies.length; i++) {
      const a = { x: 0, y: 0 };
      for (let j = 0; j < bodies.length; j++) {
        if (i === j) continue;
        const dx = bodies[j].x - bodies[i].x;
        const dy = bodies[j].y - bodies[i].y;
        const r2 = dx * dx + dy * dy + 36;
        const factor = g * bodies[j].mass / Math.pow(r2, 1.5);
        a.x += factor * dx;
        a.y += factor * dy;
      }
      bodies[i].vx += a.x * dt * 0.5;
      bodies[i].vy += a.y * dt * 0.5;
    }
    bodies.forEach((body) => {
      body.x += body.vx * dt;
      body.y += body.vy * dt;
      const trail = body.trail;
      trail.push({ x: body.x, y: body.y });
      if (trail.length > 100) trail.shift();
    });
    for (let i = 0; i < bodies.length; i++) {
      const a = { x: 0, y: 0 };
      for (let j = 0; j < bodies.length; j++) {
        if (i === j) continue;
        const dx = bodies[j].x - bodies[i].x;
        const dy = bodies[j].y - bodies[i].y;
        const r2 = dx * dx + dy * dy + 36;
        const factor = g * bodies[j].mass / Math.pow(r2, 1.5);
        a.x += factor * dx;
        a.y += factor * dy;
      }
      bodies[i].vx += a.x * dt * 0.5;
      bodies[i].vy += a.y * dt * 0.5;
    }
    const scale = Math.min(width, height) / 410;
    bodies.forEach((body, index) => {
      if (body.trail.length > 1) {
        ctx.beginPath();
        body.trail.forEach((point, pointIndex) => {
          const x = cx + point.x * scale;
          const y = cy + point.y * scale;
          if (pointIndex === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = index % 2 ? "rgba(121,186,255,.25)" : "rgba(134,237,193,.27)";
        ctx.lineWidth = 1; ctx.stroke();
      }
      const x = cx + body.x * scale;
      const y = cy + body.y * scale;
      const radius = (3 + body.mass * 2) * scale;
      drawCircle(x, y, radius * 2.4, index % 2 ? palette.blue : palette.mint, .12);
      drawCircle(x, y, radius, index % 2 ? "#9dcaff" : "#b3f5d6");
    });
    drawText("PAIRWISE GRAVITY · SOFTENED", 18, 24, "#a2b3c9", 9);
    simulation.time += dt;
  }

  function drawOrbit(width, height, values) {
    const cx = width / 2;
    const cy = height / 2;
    const base = Math.min(width, height);
    const a = base * (0.22 + values.altitude / 900);
    const eccentricity = Math.max(0.035, Math.min(0.73, Math.abs(values.speed - 1) * 0.72 + values.burn * 0.32));
    const b = a * Math.sqrt(1 - eccentricity * eccentricity);
    const angle = simulation.time * 0.6;
    ctx.beginPath();
    ctx.ellipse(cx - a * eccentricity, cy, a, b, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(134,237,193,.42)";
    ctx.lineWidth = 1.5; ctx.stroke();
    const radius = 15 * Math.min(1, base / 420);
    const glow = ctx.createRadialGradient(cx, cy, radius * .4, cx, cy, radius * 4);
    glow.addColorStop(0, "rgba(255,200,120,.28)"); glow.addColorStop(1, "rgba(255,160,100,0)");
    drawCircle(cx, cy, radius * 4, glow);
    const planet = ctx.createRadialGradient(cx - 5, cy - 5, 1, cx, cy, radius);
    planet.addColorStop(0, "#fff0bc"); planet.addColorStop(1, "#f18b58");
    drawCircle(cx, cy, radius, planet);
    const r = a * (1 - eccentricity * eccentricity) / (1 + eccentricity * Math.cos(angle));
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fillStyle = "rgba(121,186,255,.15)"; ctx.fill();
    drawCircle(x, y, 5, "#a4d1ff");
    drawArrow(x, y, x + Math.cos(angle + Math.PI / 2) * 30, y + Math.sin(angle + Math.PI / 2) * 30, palette.blue, 1.5);
    if (values.burn > 0) {
      drawArrow(x - 9, y + 9, x - 9 - values.burn * 30, y + 9, palette.orange, 1.5);
      drawText("THRUST", x - 62, y + 24, palette.orange, 8);
    }
    drawText(`e ≈ ${eccentricity.toFixed(2)}`, 18, 24, "#a2b3c9", 10);
    drawText("PLANET", cx + radius + 9, cy + 3, "#e6c496", 8);
    simulation.time += 0.018;
  }

  function drawRigid(width, height, values) {
    const cx = width * .5;
    const cy = height * .48;
    const radius = Math.min(width, height) * .27;
    const angularAcceleration = values.torque / values.inertia;
    const time = simulation.time;
    const angle = (0.4 * time + .5 * angularAcceleration * Math.pow(Math.min(time, 4), 2)) * Math.exp(-values.drag * time * .24);
    ctx.beginPath(); ctx.arc(cx, cy, radius + 9, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(134,237,193,.26)"; ctx.lineWidth = 1; ctx.stroke();
    const disk = ctx.createRadialGradient(cx - radius * .3, cy - radius * .35, 3, cx, cy, radius);
    disk.addColorStop(0, "#274b5b"); disk.addColorStop(1, "#122a3c");
    drawCircle(cx, cy, radius, disk);
    ctx.strokeStyle = "rgba(134,237,193,.5)"; ctx.lineWidth = 1.2;
    for (let spoke = 0; spoke < 8; spoke++) {
      const a = angle + spoke * Math.PI / 4;
      drawLine(cx, cy, cx + Math.cos(a) * radius * .9, cy + Math.sin(a) * radius * .9, "rgba(134,237,193,.58)", 1.2);
    }
    drawCircle(cx, cy, 10, palette.amber);
    const sign = Math.sign(values.torque) || 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 23, sign > 0 ? -Math.PI * .72 : Math.PI * .28, sign > 0 ? Math.PI * .55 : Math.PI * 1.55);
    ctx.strokeStyle = palette.orange; ctx.lineWidth = 2; ctx.stroke();
    drawText(`τ ${values.torque.toFixed(2)} N·m`, 18, 24, "#a2b3c9", 10);
    drawText(`α ${angularAcceleration.toFixed(2)} rad/s²`, 18, 42, palette.mint, 10);
    simulation.time += 0.016;
  }

  function drawChaos(width, height, values, dt) {
    const steps = 5;
    const h = Math.min(dt, .04) / steps * 2;
    for (let i = 0; i < steps; i++) {
      const acceleration = -Math.sin(simulation.theta) - values.damping * simulation.omega
        + values.drive * Math.sin(values.frequency * simulation.phase);
      simulation.omega += acceleration * h;
      simulation.theta += simulation.omega * h;
      simulation.phase += h;
    }
    const cx = width * .5;
    const anchorY = height * .18;
    const length = Math.min(height * .47, width * .3);
    const bobX = cx + Math.sin(simulation.theta) * length;
    const bobY = anchorY + Math.cos(simulation.theta) * length;
    simulation.pendulumTrail.push({ x: bobX, y: bobY });
    if (simulation.pendulumTrail.length > 90) simulation.pendulumTrail.shift();
    if (simulation.pendulumTrail.length > 1) {
      ctx.beginPath();
      simulation.pendulumTrail.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y); else ctx.lineTo(point.x, point.y);
      });
      ctx.strokeStyle = "rgba(121,186,255,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
    }
    drawCircle(cx, anchorY, 5, "#dce8f4");
    drawLine(cx, anchorY, bobX, bobY, "#a9bed2", 2);
    drawCircle(bobX, bobY, 15, "rgba(134,237,193,.17)");
    drawCircle(bobX, bobY, 9, palette.mint);
    const graphX = width * .76;
    const graphY = height * .26;
    drawLine(graphX, graphY, graphX, height * .78, "rgba(157,181,211,.25)");
    drawLine(graphX, height * .52, width * .94, height * .52, "rgba(157,181,211,.25)");
    drawText("PHASE SPACE", graphX, graphY - 10, "#9aabc0", 8);
    drawCircle(graphX + simulation.theta * 27, height * .52 - simulation.omega * 19, 3, palette.blue);
    drawText(`θ ${(simulation.theta * 180 / Math.PI).toFixed(0)}°`, 18, 24, "#a2b3c9", 10);
  }

  function drawWaves(width, height, values, dt) {
    const x0 = width * .1;
    const x1 = width * .9;
    const center = height * .52;
    const amplitude = height * .22 * values.amplitude;
    const phase = simulation.time * values.frequency * 2.3;
    drawLine(x0, center, x1, center, "rgba(157,181,211,.17)", 1, [4, 6]);
    ctx.beginPath();
    const samples = 240;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = x0 + u * (x1 - x0);
      const y = center - amplitude * Math.sin(values.harmonic * Math.PI * u) * Math.cos(phase);
      if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#86edc1"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = x0 + u * (x1 - x0);
      const envelope = amplitude * Math.sin(values.harmonic * Math.PI * u);
      if (!i) ctx.moveTo(x, center - envelope); else ctx.lineTo(x, center - envelope);
    }
    for (let i = samples; i >= 0; i--) {
      const u = i / samples;
      const x = x0 + u * (x1 - x0);
      const envelope = amplitude * Math.sin(values.harmonic * Math.PI * u);
      ctx.lineTo(x, center + envelope);
    }
    ctx.closePath(); ctx.fillStyle = "rgba(134,237,193,.045)"; ctx.fill();
    for (let i = 0; i <= values.harmonic; i++) {
      const x = x0 + (x1 - x0) * i / values.harmonic;
      drawCircle(x, center, 4, palette.amber);
      drawLine(x, center - 10, x, center + 10, "rgba(255,200,120,.25)");
    }
    drawText(`${values.harmonic}ᵗʰ HARMONIC`, 18, 24, "#a2b3c9", 10);
    simulation.time += dt;
  }

  function drawFracture(width, height, values) {
    const plate = { x: width * .15, y: height * .18, w: width * .7, h: height * .64 };
    const crackLength = plate.w * values.crack * .45;
    const crackTipX = plate.x + plate.w * .48;
    const crackY = plate.y + plate.h * .5;
    const intensity = values.load * Math.sqrt(Math.PI * values.crack);
    const ratio = intensity / values.toughness;
    ctx.fillStyle = "#14293a"; ctx.fillRect(plate.x, plate.y, plate.w, plate.h);
    ctx.save(); ctx.beginPath(); ctx.rect(plate.x, plate.y, plate.w, plate.h); ctx.clip();
    const cell = 12;
    for (let y = plate.y; y < plate.y + plate.h; y += cell) {
      for (let x = plate.x; x < plate.x + plate.w; x += cell) {
        const dx = x - crackTipX;
        const dy = y - crackY;
        const r = Math.max(8, Math.hypot(dx, dy));
        const stress = Math.min(1, values.load * (.18 + .9 * Math.sqrt(crackLength / r)));
        const red = Math.round(39 + stress * 200);
        const green = Math.round(116 - stress * 75);
        const blue = Math.round(148 - stress * 105);
        ctx.fillStyle = `rgba(${red},${green},${blue},.62)`;
        ctx.fillRect(x, y, cell + 1, cell + 1);
      }
    }
    ctx.restore();
    ctx.strokeStyle = "#d6e0e9"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(crackTipX - crackLength, crackY); ctx.lineTo(crackTipX, crackY); ctx.stroke();
    if (ratio > 1) {
      ctx.strokeStyle = palette.orange; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(crackTipX, crackY); ctx.lineTo(crackTipX + Math.min(45, 10 + ratio * 13), crackY - 4); ctx.stroke();
    }
    drawArrow(plate.x - 24, plate.y + plate.h * .28, plate.x + 5, plate.y + plate.h * .28, palette.blue, 2);
    drawArrow(plate.x - 24, plate.y + plate.h * .72, plate.x + 5, plate.y + plate.h * .72, palette.blue, 2);
    drawArrow(plate.x + plate.w + 24, plate.y + plate.h * .28, plate.x + plate.w - 5, plate.y + plate.h * .28, palette.blue, 2);
    drawArrow(plate.x + plate.w + 24, plate.y + plate.h * .72, plate.x + plate.w - 5, plate.y + plate.h * .72, palette.blue, 2);
    drawText(`Kᵢ / Kᵢc = ${ratio.toFixed(2)}`, 18, 24, ratio >= 1 ? palette.orange : "#a2b3c9", 10);
    drawText(ratio >= 1 ? "THRESHOLD EXCEEDED · SCHEMATIC" : "SUBCRITICAL · SCHEMATIC", 18, height - 18, ratio >= 1 ? palette.orange : palette.mint, 9);
  }

  function drawFluid(width, height, values, dt) {
    const obstacleX = width * .37;
    const obstacleY = height * .5;
    const obstacleR = Math.min(width, height) * .08 * values.obstacle;
    const speed = values.speed;
    simulation.particles.forEach((particle) => {
      particle.x += dt * (.15 + speed * .42);
      const dx = particle.x * width - obstacleX;
      const dy = particle.y * height - obstacleY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (Math.abs(dx) < obstacleR * 1.25 && distance < obstacleR * 1.4) {
        particle.y += (dy >= 0 ? 1 : -1) * dt * speed * .35;
      }
      if (particle.x > 1.05) {
        particle.x = -0.02;
        particle.y = .08 + simulation.random() * .84;
      }
      if (particle.y < .05 || particle.y > .95) particle.y = .1 + simulation.random() * .8;
      if (particle.x > .43) {
        const wake = Math.sin((particle.x - .43) * 28 - simulation.time * 5) * Math.exp(-(particle.x - .43) * 1.4);
        particle.y += wake * dt * speed * .08;
      }
      const x = particle.x * width;
      const y = particle.y * height;
      drawCircle(x, y, particle.x > .43 ? 1.7 : 1.4, particle.x > .43 ? palette.mint : palette.blue, .7);
    });
    ctx.beginPath(); ctx.arc(obstacleX, obstacleY, obstacleR, 0, Math.PI * 2);
    ctx.fillStyle = "#203a4e"; ctx.fill();
    ctx.strokeStyle = "rgba(134,237,193,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
    drawArrow(width * .08, height * .13, width * .22, height * .13, palette.blue, 1.6);
    drawText("FLOW", width * .08, height * .1, "#a2b3c9", 8);
    const reynolds = Math.round(1000 * speed / Math.max(values.viscosity, .1));
    const regime = reynolds < 1800 ? "LAMINAR" : reynolds < 3400 ? "TRANSITIONAL" : "TURBULENT WAKE";
    drawText(`Re ≈ ${reynolds} · ${regime}`, 18, height - 18, reynolds >= 3400 ? palette.orange : "#a2b3c9", 9);
    simulation.time += dt;
  }

  function drawClimate(width, height, values) {
    const temperature = 14 + (values.solar - 1360) * .025 + (30 - values.albedo) * .16 + values.greenhouse * 13
      + Math.sin(simulation.time * .18) * .6;
    const cx = width * .48;
    const cy = height * .52;
    const radius = Math.min(width, height) * .2;
    const sunX = width * .14;
    const sunY = height * .3;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 60);
    sunGlow.addColorStop(0, "rgba(255,200,120,.28)"); sunGlow.addColorStop(1, "rgba(255,200,120,0)");
    drawCircle(sunX, sunY, 60, sunGlow);
    drawCircle(sunX, sunY, 17, palette.amber);
    for (let ray = 0; ray < 4; ray++) {
      const y = sunY + (ray - 1.5) * 20;
      drawArrow(sunX + 28, y, cx - radius - 7, cy + (ray - 1.5) * 22, "rgba(255,200,120,.54)", 1);
    }
    const earth = ctx.createRadialGradient(cx - radius * .4, cy - radius * .4, 1, cx, cy, radius);
    earth.addColorStop(0, "#65bdad"); earth.addColorStop(.52, "#267d91"); earth.addColorStop(1, "#102e4c");
    drawCircle(cx, cy, radius, earth);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.clip();
    for (let cloud = 0; cloud < 7; cloud++) {
      const cloudX = cx + Math.sin(simulation.time * .2 + cloud * 1.7) * radius * .62;
      const cloudY = cy + Math.cos(cloud * 2.1) * radius * .56;
      ctx.beginPath(); ctx.ellipse(cloudX, cloudY, radius * .21, radius * .06, Math.sin(cloud) * .12, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(227,245,245,.3)"; ctx.fill();
    }
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, radius + 12, Math.PI * 1.05, Math.PI * 1.95); ctx.strokeStyle = "rgba(134,237,193,.55)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    drawText("GREENHOUSE LAYER", cx, cy - radius - 22, "#9bdfc0", 8, "center");
    drawArrow(cx + radius * .6, cy + radius * .1, cx + radius * 1.45, cy - radius * .55, palette.orange, 1.6);
    drawText("OUTGOING HEAT", cx + radius * 1.15, cy - radius * .7, palette.orange, 8, "center");
    const thermometerX = width * .82;
    const thermometerY = height * .5;
    ctx.fillStyle = "rgba(210,225,238,.18)"; ctx.fillRect(thermometerX, thermometerY - 65, 12, 115);
    ctx.fillStyle = temperature > 25 ? palette.orange : palette.mint;
    ctx.fillRect(thermometerX + 3, thermometerY + 45 - Math.max(0, Math.min(100, (temperature + 5) * 2)), 6, Math.max(0, Math.min(100, (temperature + 5) * 2)));
    drawCircle(thermometerX + 6, thermometerY + 50, 12, temperature > 25 ? palette.orange : palette.mint);
    drawText(`${temperature.toFixed(1)}°`, thermometerX + 23, thermometerY + 3, palette.text, 13);
    drawText("GLOBAL MEAN · TOY MODEL", 18, 24, "#a2b3c9", 9);
    simulation.time += .02;
  }

  function heatColor(value) {
    const t = Math.max(0, Math.min(1, value));
    if (t < .5) {
      const p = t * 2;
      return `rgb(${Math.round(20 + 20 * p)},${Math.round(78 + 122 * p)},${Math.round(145 - 55 * p)})`;
    }
    const p = (t - .5) * 2;
    return `rgb(${Math.round(40 + 210 * p)},${Math.round(200 - 130 * p)},${Math.round(90 - 65 * p)})`;
  }

  function drawHeat(width, height, values, dt) {
    const cols = simulation.gridWidth;
    const rows = simulation.gridHeight;
    let heat = simulation.heat;
    const next = new Float32Array(heat.length);
    const diffusion = values.conductivity * Math.min(.13, dt * 2.1);
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        const average = (heat[i - 1] + heat[i + 1] + heat[i - cols] + heat[i + cols]) * .25;
        let change = (average - heat[i]) * diffusion;
        if (heat[i] > .43 && heat[i] < .6) change /= 1 + values.latent * 7;
        next[i] = Math.max(0, Math.min(1, heat[i] + change));
      }
    }
    for (let y = 0; y < rows; y++) next[y * cols + Math.round(cols * .24)] += values.heater * dt * .34;
    simulation.heat = next;
    const x0 = width * .14, y0 = height * .17, w = width * .72, h = height * .66;
    const cellW = w / cols, cellH = h / rows;
    let melted = 0, hottest = 0;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const value = next[y * cols + x];
        if (value >= .58) melted++;
        hottest = Math.max(hottest, value);
        ctx.fillStyle = heatColor(value);
        ctx.fillRect(x0 + x * cellW, y0 + y * cellH, cellW + .5, cellH + .5);
      }
    }
    ctx.strokeStyle = "rgba(220,235,245,.25)"; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, w, h);
    drawText("COLD", x0, y0 + h + 18, "#7ca9d5", 8);
    drawText("HEATER", x0 + w * .24, y0 - 10, palette.orange, 8, "center");
    drawArrow(x0 + w * .24, y0 - 3, x0 + w * .24, y0 + 8, palette.orange, 1.3);
    drawText(`MELTED REGION ${(melted / heat.length * 100).toFixed(0)}%`, x0 + w, y0 + h + 18, hottest > .58 ? palette.orange : palette.mint, 8, "right");
  }

  function drawOptics(width, height, values) {
    const screenX = width * .72;
    const centerY = height * .5;
    const slitX = width * .28;
    const λ = values.wavelength / 550;
    const separation = values.separation / 1.2;
    const period = 54 * λ / separation;
    const envelopeWidth = Math.max(22, 145 / values.slitWidth);
    ctx.fillStyle = "#1c3041";
    ctx.fillRect(slitX, centerY - 38, 8, 24);
    ctx.fillRect(slitX, centerY + 14, 8, 24);
    drawText("SLITS", slitX + 4, centerY - 52, "#a2b3c9", 8, "center");
    ctx.fillStyle = "#0e1d2c"; ctx.fillRect(screenX, height * .13, 25, height * .74);
    for (let y = 0; y < height * .74; y++) {
      const offset = y - height * .37;
      const interference = Math.cos(Math.PI * offset / period) ** 2;
      const envelope = Math.abs(offset) < 1 ? 1 : (Math.sin(offset / envelopeWidth) / (offset / envelopeWidth)) ** 2;
      const intensity = Math.min(1, interference * envelope);
      ctx.fillStyle = `rgba(134,237,193,${.04 + intensity * .95})`;
      ctx.fillRect(screenX + 3, height * .13 + y, 19, 1);
    }
    for (let offset = -2; offset <= 2; offset++) {
      const y = centerY + offset * period;
      if (y > height * .13 && y < height * .87) drawLine(slitX + 10, centerY + (offset % 2 ? 18 : -18), screenX, y, "rgba(121,186,255,.16)", 1, [3, 5]);
    }
    drawText(`λ ${values.wavelength} nm · d ${values.separation.toFixed(1)} mm`, 18, 24, "#a2b3c9", 9);
    drawText("INTERFERENCE FRINGES", screenX + 12, height * .13 - 10, palette.mint, 8, "center");
  }

  function drawPlasma(width, height, values) {
    const cx = width * .5;
    const cy = height * .52;
    const rx = width * .3;
    const ry = height * .3;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx + i * 13, ry + i * 7, 0, 0, Math.PI * 2);
      ctx.strokeStyle = i === 0 ? "rgba(134,237,193,.52)" : "rgba(121,186,255,.18)";
      ctx.lineWidth = i === 0 ? 2 : 1; ctx.stroke();
    }
    const fieldFreq = values.field * values.charge * 4;
    const radius = Math.min(width, height) * .12 * values.speed / Math.max(.25, values.field * values.charge);
    const angle = simulation.time * fieldFreq;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius * .7;
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius, radius * .7, 0, 0, angle);
    ctx.strokeStyle = "rgba(255,154,171,.68)"; ctx.lineWidth = 1.5; ctx.stroke();
    drawCircle(px, py, 13, "rgba(255,154,171,.15)");
    drawCircle(px, py, 6, palette.pink);
    for (let x = width * .13; x < width * .9; x += 48) {
      drawArrow(x, height * .17, x + 12, height * .17, "rgba(121,186,255,.4)", 1);
    }
    drawText(`B ${values.field.toFixed(2)} T`, 18, 24, "#a2b3c9", 10);
    drawText(`GYROFREQUENCY ∝ qB`, 18, height - 18, palette.blue, 9);
    simulation.time += .02;
  }

  function drawQuantum(width, height, values) {
    const x0 = width * .12;
    const x1 = width * .88;
    const centerY = height * .64;
    const wellWidth = (x1 - x0) * values.well;
    const left = (width - wellWidth) / 2;
    const right = left + wellWidth;
    const top = height * .2;
    drawLine(left, centerY, left, top, "rgba(255,154,171,.8)", 2);
    drawLine(right, centerY, right, top, "rgba(255,154,171,.8)", 2);
    drawLine(left, centerY, right, centerY, "rgba(255,154,171,.8)", 2);
    const states = Math.round(values.particles);
    ctx.beginPath();
    for (let i = 0; i <= 220; i++) {
      const u = i / 220;
      const x = left + u * wellWidth;
      let density = 0;
      for (let n = 1; n <= states; n++) density += Math.pow(Math.sin(n * Math.PI * u), 2) / states;
      const interaction = 1 + values.interaction * .42 * Math.cos(2 * Math.PI * u);
      const y = centerY - density * interaction * height * .35;
      if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.lineTo(right, centerY); ctx.lineTo(left, centerY); ctx.closePath();
    ctx.fillStyle = "rgba(134,237,193,.16)"; ctx.fill();
    ctx.beginPath();
    for (let i = 0; i <= 220; i++) {
      const u = i / 220;
      const x = left + u * wellWidth;
      let density = 0;
      for (let n = 1; n <= states; n++) density += Math.pow(Math.sin(n * Math.PI * u), 2) / states;
      const interaction = 1 + values.interaction * .42 * Math.cos(2 * Math.PI * u);
      const y = centerY - density * interaction * height * .35;
      if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = palette.mint; ctx.lineWidth = 2.2; ctx.stroke();
    drawText("PROBABILITY DENSITY · 1D TOY MODEL", width / 2, height * .13, "#a2b3c9", 9, "center");
    for (let n = 1; n <= states; n++) {
      const energyY = centerY - height * .08 * n * n / (states * states);
      drawLine(left + 4, energyY, right - 4, energyY, "rgba(121,186,255,.38)", 1);
      drawText(`n=${n}`, left - 12, energyY + 3, "#9dcaff", 8, "right");
    }
    simulation.time += .01;
  }

  function molecularAcceleration(particles, box) {
    const forces = particles.map(() => ({ x: 0, y: 0 }));
    const sigma = .9;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[j].x - particles[i].x;
        let dy = particles[j].y - particles[i].y;
        dx -= Math.round(dx / box.width) * box.width;
        dy -= Math.round(dy / box.height) * box.height;
        const r2 = dx * dx + dy * dy;
        if (r2 > 9 || r2 < .24) continue;
        const sr2 = sigma * sigma / r2;
        const sr6 = sr2 * sr2 * sr2;
        const factor = 24 * (2 * sr6 * sr6 - sr6) / r2;
        const fx = factor * dx;
        const fy = factor * dy;
        forces[i].x -= fx; forces[i].y -= fy;
        forces[j].x += fx; forces[j].y += fy;
      }
    }
    return forces;
  }

  function drawMolecular(width, height, values, dt) {
    const particles = simulation.particles;
    const box = simulation.molecularBox;
    const forceBefore = molecularAcceleration(particles, box);
    const step = .0015;
    particles.forEach((particle, i) => {
      particle.vx += forceBefore[i].x * step * .5;
      particle.vy += forceBefore[i].y * step * .5;
      particle.x += particle.vx * step;
      particle.y += particle.vy * step;
      particle.x = (particle.x + box.width) % box.width;
      particle.y = (particle.y + box.height) % box.height;
    });
    const forceAfter = molecularAcceleration(particles, box);
    particles.forEach((particle, i) => {
      particle.vx += forceAfter[i].x * step * .5;
      particle.vy += forceAfter[i].y * step * .5;
      const target = values.temperature * .55;
      const velocity = Math.hypot(particle.vx, particle.vy);
      if (velocity > .001) {
        const scale = 1 + Math.max(-.02, Math.min(.02, (target - velocity) * .012));
        particle.vx *= scale; particle.vy *= scale;
      }
    });
    simulation.molecularClock += dt;
    const scale = Math.min(width * .7 / box.width, height * .68 / box.height);
    const drawW = box.width * scale;
    const drawH = box.height * scale;
    const ox = (width - drawW) / 2;
    const oy = (height - drawH) / 2;
    ctx.strokeStyle = "rgba(134,237,193,.26)"; ctx.lineWidth = 1; ctx.strokeRect(ox, oy, drawW, drawH);
    particles.forEach((particle) => {
      const x = ox + particle.x * scale;
      const y = oy + particle.y * scale;
      drawCircle(x, y, 9, "rgba(121,186,255,.12)");
      drawCircle(x, y, 4.2, "#8cc4fa");
    });
    drawText(`${particles.length} PARTICLES · PERIODIC BOX`, 18, 24, "#a2b3c9", 9);
    drawText("PAIRWISE LENNARD–JONES FORCES", 18, height - 18, palette.blue, 9);
  }

  function drawFission(width, height, values, dt) {
    simulation.fuel.forEach((atom) => {
      drawCircle(atom.x * width, atom.y * height, 5, atom.active ? "rgba(121,186,255,.72)" : "rgba(121,186,255,.14)");
    });
    const random = simulation.random;
    const nextNeutrons = [];
    simulation.neutrons.forEach((neutron) => {
      const speedMultiplier = 1 - values.moderation * .55;
      neutron.x += neutron.vx * dt * speedMultiplier;
      neutron.y += neutron.vy * dt * speedMultiplier + Math.sin(simulation.time + neutron.age * 20) * dt * .025;
      neutron.age += dt;
      if (neutron.x < 0 || neutron.x > 1 || neutron.y < .08 || neutron.y > .92 || random() < values.absorption * dt * 1.8) return;
      const target = simulation.fuel.find((atom) => atom.active && Math.hypot(atom.x - neutron.x, atom.y - neutron.y) < .035);
      if (target) {
        target.active = false;
        fissionEvents++;
        const baseYield = Math.floor(values.yield);
        const extras = random() < values.yield - baseYield ? 1 : 0;
        for (let i = 0; i < Math.min(baseYield + extras, 4); i++) {
          const angle = random() * Math.PI * 2;
          nextNeutrons.push({
            x: neutron.x, y: neutron.y,
            vx: Math.cos(angle) * (.22 + random() * .24),
            vy: Math.sin(angle) * (.22 + random() * .24),
            age: 0,
          });
        }
        return;
      }
      nextNeutrons.push(neutron);
      drawCircle(neutron.x * width, neutron.y * height, 7, "rgba(255,200,120,.16)");
      drawCircle(neutron.x * width, neutron.y * height, 2.5, palette.amber);
    });
    simulation.neutrons = nextNeutrons.slice(0, 240);
    drawText("ABSTRACT NEUTRON PATHS · NOT TO SCALE", 18, 24, "#a2b3c9", 9);
    drawText(`${simulation.neutrons.length} NEUTRONS · ${fissionEvents} EVENTS`, 18, height - 18, palette.amber, 9);
    simulation.time += dt;
  }

  function drawScene(timestamp, dt) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    resizeCanvas();
    frameBackground(width, height);
    const values = settings[activeTopic.id];
    switch (activeTopic.id) {
      case "nbody": drawNBody(width, height, values); break;
      case "orbit": drawOrbit(width, height, values); break;
      case "rigid": drawRigid(width, height, values); break;
      case "chaos": drawChaos(width, height, values, dt); break;
      case "waves": drawWaves(width, height, values, dt); break;
      case "fracture": drawFracture(width, height, values); break;
      case "fluid": drawFluid(width, height, values, dt); break;
      case "climate": drawClimate(width, height, values); break;
      case "heat": drawHeat(width, height, values, dt); break;
      case "optics": drawOptics(width, height, values); break;
      case "plasma": drawPlasma(width, height, values); break;
      case "quantum": drawQuantum(width, height, values); break;
      case "molecular": drawMolecular(width, height, values, dt); break;
      case "fission": drawFission(width, height, values, dt); break;
    }
    if (timestamp - lastMetricsUpdate > 150) {
      updateMetrics();
      lastMetricsUpdate = timestamp;
    }
  }

  function metric(label, value, unit) {
    return `<div class="metric"><span>${label}</span><strong>${value}<small>${unit || ""}</small></strong></div>`;
  }

  function updateMetrics() {
    const v = settings[activeTopic.id];
    let items = [];
    let status = "MODEL RUNNING";
    if (activeTopic.id === "nbody") {
      items = [["BODIES", Math.round(v.count), " objects"], ["GRAVITY", v.gravity.toFixed(1), " ×"], ["MODEL TIME", (simulation.time || 0).toFixed(1), " s"]];
    } else if (activeTopic.id === "orbit") {
      items = [["ALTITUDE", Math.round(v.altitude), " u"], ["SPEED", v.speed.toFixed(2), " ×"], ["THRUST", Math.round(v.burn * 100), " %"]];
    } else if (activeTopic.id === "rigid") {
      items = [["TORQUE", v.torque.toFixed(2), " N·m"], ["INERTIA", v.inertia.toFixed(2), " kg·m²"], ["ANGULAR ACCEL.", (v.torque / v.inertia).toFixed(2), " rad/s²"]];
    } else if (activeTopic.id === "chaos") {
      items = [["ANGLE", ((simulation.theta || 0) * 180 / Math.PI).toFixed(0), " °"], ["DRIVE", v.drive.toFixed(2), " ×"], ["DAMPING", v.damping.toFixed(2), " ×"]];
    } else if (activeTopic.id === "waves") {
      items = [["HARMONIC", Math.round(v.harmonic), " n"], ["NODES", Math.round(v.harmonic) + 1, ""], ["AMPLITUDE", v.amplitude.toFixed(2), " ×"]];
    } else if (activeTopic.id === "fracture") {
      const ratio = v.load * Math.sqrt(Math.PI * v.crack) / v.toughness;
      items = [["STRESS INTENSITY", (v.load * Math.sqrt(Math.PI * v.crack)).toFixed(2), " Kᵢ"], ["TOUGHNESS RATIO", ratio.toFixed(2), " Kᵢ/Kᵢc"], ["STATUS", ratio >= 1 ? "Above" : "Below", " threshold"]];
      status = ratio >= 1 ? "THRESHOLD EXCEEDED · SCHEMATIC" : "SUBCRITICAL · SCHEMATIC";
    } else if (activeTopic.id === "fluid") {
      const re = Math.round(1000 * v.speed / Math.max(v.viscosity, .1));
      items = [["REYNOLDS No.", re, ""], ["FLOW SPEED", v.speed.toFixed(2), " m/s"], ["FLOW REGIME", re < 1800 ? "Laminar" : re < 3400 ? "Transition" : "Turbulent", ""]];
    } else if (activeTopic.id === "climate") {
      const temp = 14 + (v.solar - 1360) * .025 + (30 - v.albedo) * .16 + v.greenhouse * 13;
      items = [["GLOBAL MEAN", temp.toFixed(1), " °C*"], ["ALBEDO", Math.round(v.albedo), " %"], ["SOLAR INPUT", Math.round(v.solar), " W/m²"]];
      status = "ILLUSTRATIVE · NOT A FORECAST";
    } else if (activeTopic.id === "heat") {
      const heat = simulation.heat || new Float32Array(0);
      const avg = heat.length ? heat.reduce((sum, value) => sum + value, 0) / heat.length : 0;
      const melted = heat.length ? heat.filter((value) => value >= .58).length / heat.length * 100 : 0;
      items = [["MEAN HEAT", avg.toFixed(2), " ×"], ["PHASE-CHANGED", melted.toFixed(0), " %"], ["CONDUCTIVITY", v.conductivity.toFixed(2), " ×"]];
    } else if (activeTopic.id === "optics") {
      items = [["WAVELENGTH", Math.round(v.wavelength), " nm"], ["FRINGE SPACING", (54 * (v.wavelength / 550) / (v.separation / 1.2)).toFixed(1), " px"], ["SLIT WIDTH", v.slitWidth.toFixed(2), " mm"]];
    } else if (activeTopic.id === "plasma") {
      items = [["FIELD", v.field.toFixed(2), " T"], ["GYROFREQUENCY", (v.field * v.charge * 4).toFixed(2), " scaled"], ["CHARGE", v.charge.toFixed(2), " q"]];
    } else if (activeTopic.id === "quantum") {
      items = [["OCCUPIED STATES", Math.round(v.particles), ""], ["INTERACTION", v.interaction.toFixed(2), " ×"], ["WELL WIDTH", v.well.toFixed(2), " ×"]];
      status = "ILLUSTRATIVE 1D MODEL";
    } else if (activeTopic.id === "molecular") {
      items = [["PARTICLES", Math.round(v.count), " atoms"], ["TEMPERATURE", v.temperature.toFixed(2), " ×"], ["DENSITY", v.density.toFixed(2), " ×"]];
    } else if (activeTopic.id === "fission") {
      items = [["NEUTRONS", (simulation.neutrons || []).length, ""], ["FISSION EVENTS", fissionEvents, ""], ["ABSORPTION", Math.round(v.absorption * 100), " %"]];
      status = "ABSTRACT BRANCHING MODEL";
    }
    metricsRow.innerHTML = items.map((item) => metric(item[0], item[1], item[2])).join("");
    document.getElementById("stageLabel").textContent = running ? status : "SIMULATION PAUSED";
  }

  function updateRunButton() {
    document.getElementById("runIcon").textContent = running ? "Ⅱ" : "▶";
    document.getElementById("runText").textContent = running ? "Pause" : "Resume";
    document.getElementById("runButton").setAttribute("aria-label", running ? "Pause simulation" : "Resume simulation");
    updateMetrics();
  }

  function animate(timestamp) {
    if (!lastFrame) lastFrame = timestamp;
    const dt = Math.min((timestamp - lastFrame) / 1000, .04);
    lastFrame = timestamp;
    if (running) drawScene(timestamp, dt);
    requestAnimationFrame(animate);
  }

  document.getElementById("runButton").addEventListener("click", () => {
    running = !running;
    updateRunButton();
  });
  document.getElementById("resetButton").addEventListener("click", resetSimulation);
  document.getElementById("replayCelebrationButton").addEventListener("click", () => {
    burstCelebration("finale");
  });
  document.getElementById("floatingTopButton").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", () => {
    document.getElementById("floatingTopButton").hidden = window.scrollY < 420;
  }, { passive: true });
  window.addEventListener("resize", () => {
    resizeCelebrationCanvas();
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resetSimulation();
      drawScene(performance.now(), 0);
    }, 100);
  });

  initializeSettings();
  buildTopicNavigation();
  resizeCelebrationCanvas();
  updateTopicCopy();
  buildControls();
  resetSimulation();
  requestAnimationFrame(animate);
  burstCelebration("welcome");
})();
