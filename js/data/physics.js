window.DATA = window.DATA || {};
(function () {
const T = String.raw;
DATA.physics = {
  title: "Physics",
  icon: "⚛",
  intro: "How the universe works — from falling apples to black holes. These equations are humanity's greatest discoveries.",
  sections: [
    { name: "Kinematics", items: [
      { n: "Velocity", t: T`v=\frac{dx}{dt}`, d: "Rate of change of position (m/s)." },
      { n: "Acceleration", t: T`a=\frac{dv}{dt}`, d: "Rate of change of velocity (m/s²)." },
      { n: "Uniform acceleration (1)", t: T`v=v_0+at`, d: "Velocity after time t." },
      { n: "Uniform acceleration (2)", t: T`x=x_0+v_0t+\tfrac12at^2`, d: "Position after time t.", by: "Galileo Galilei" },
      { n: "Uniform acceleration (3)", t: T`v^2=v_0^2+2a\Delta x`, d: "Timeless equation — no t needed." },
      { n: "Projectile range", t: T`R=\frac{v_0^2\sin2\theta}{g}`, d: "Maximum range at 45° (without air resistance)." },
      { n: "Centripetal acceleration", t: T`a_c=\frac{v^2}{r}=\omega^2r`, d: "Acceleration toward the centre in circular motion." }
    ]},
    { name: "Dynamics (Newton)", items: [
      { n: "Newton's 1st law", t: T`\sum\mathbf F=0\ \Rightarrow\ \mathbf v=\text{const}`, d: "Inertia: an object keeps its state of motion unless a force acts.", by: "Isaac Newton" },
      { n: "Newton's 2nd law", t: T`\mathbf F=m\mathbf a=\frac{d\mathbf p}{dt}`, d: "Force equals mass times acceleration.", by: "Isaac Newton" },
      { n: "Newton's 3rd law", t: T`\mathbf F_{AB}=-\mathbf F_{BA}`, d: "Every action has an equal and opposite reaction.", by: "Isaac Newton" },
      { n: "Weight", t: T`W=mg,\quad g\approx9.81\ \text{m/s}^2`, d: "Gravitational force near Earth's surface." },
      { n: "Friction", t: T`f=\mu N`, d: "μ is the coefficient of friction, N the normal force." },
      { n: "Hooke's law", t: T`F=-kx`, d: "Restoring force of a spring.", by: "Robert Hooke" },
      { n: "Momentum", t: T`\mathbf p=m\mathbf v`, d: "Total momentum is conserved in a closed system." },
      { n: "Impulse", t: T`J=F\Delta t=\Delta p`, d: "Why airbags save lives: longer Δt, smaller force." },
      { n: "Torque", t: T`\boldsymbol\tau=\mathbf r\times\mathbf F,\quad \tau=I\alpha`, d: "Rotational equivalent of force." },
      { n: "Angular momentum", t: T`L=I\omega`, d: "Why ice skaters spin faster when pulling arms in." }
    ]},
    { name: "Energy & Work", items: [
      { n: "Work", t: T`W=\mathbf F\cdot\mathbf d=Fd\cos\theta`, d: "Energy transferred by a force (joules)." },
      { n: "Kinetic energy", t: T`E_k=\tfrac12mv^2`, d: "Energy of motion.", by: "Émilie du Châtelet / Leibniz" },
      { n: "Gravitational potential energy", t: T`E_p=mgh`, d: "Energy stored by height." },
      { n: "Elastic potential energy", t: T`E=\tfrac12kx^2`, d: "Energy stored in a spring." },
      { n: "Power", t: T`P=\frac{W}{t}=Fv`, d: "Rate of doing work (watts)." },
      { n: "Efficiency", t: T`\eta=\frac{P_\text{out}}{P_\text{in}}\times100\%`, d: "No real machine reaches 100%." },
      { n: "Rotational kinetic energy", t: T`E=\tfrac12I\omega^2`, d: "Energy of a spinning object." }
    ]},
    { name: "Gravitation", items: [
      { n: "Universal gravitation", t: T`F=G\frac{m_1m_2}{r^2}`, d: "G = 6.674×10⁻¹¹ N·m²/kg². Same law for apples and planets.", by: "Isaac Newton" },
      { n: "Kepler's 3rd law", t: T`T^2=\frac{4\pi^2}{GM}a^3`, d: "Square of orbital period ∝ cube of orbit size.", by: "Johannes Kepler" },
      { n: "Escape velocity", t: T`v_e=\sqrt{\frac{2GM}{r}}`, d: "≈ 11.2 km/s for Earth." },
      { n: "Orbital velocity", t: T`v=\sqrt{\frac{GM}{r}}`, d: "Speed for a circular orbit." }
    ]},
    { name: "Waves & Oscillations", items: [
      { n: "Wave equation", t: T`v=f\lambda`, d: "Speed = frequency × wavelength." },
      { n: "Period & frequency", t: T`T=\frac1f,\qquad \omega=2\pi f`, d: "Angular frequency in rad/s." },
      { n: "Simple pendulum", t: T`T=2\pi\sqrt{\frac{L}{g}}`, d: "Independent of mass (small angles).", by: "Galileo / Huygens" },
      { n: "Mass–spring system", t: T`T=2\pi\sqrt{\frac mk}`, d: "Period of oscillation." },
      { n: "Doppler effect", t: T`f'=f\frac{v\pm v_o}{v\mp v_s}`, d: "Why an ambulance siren changes pitch.", by: "Christian Doppler" },
      { n: "1D wave equation", t: T`\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}`, d: "Describes strings, sound, light.", by: "d'Alembert" },
      { n: "Sound intensity level", t: T`L=10\log_{10}\frac{I}{I_0}\ \text{dB}`, d: "I₀ = 10⁻¹² W/m² (threshold of hearing)." }
    ]},
    { name: "Thermodynamics", items: [
      { n: "Ideal gas law", t: T`PV=nRT`, d: "R = 8.314 J/(mol·K).", by: "Clapeyron" },
      { n: "First law", t: T`\Delta U=Q-W`, d: "Energy is conserved: internal energy change = heat in − work out.", by: "Clausius, Joule" },
      { n: "Second law (entropy)", t: T`\Delta S\ge0,\qquad dS=\frac{\delta Q}{T}`, d: "Entropy of an isolated system never decreases — the arrow of time.", by: "Rudolf Clausius" },
      { n: "Boltzmann entropy", t: T`S=k_B\ln\Omega`, d: "Engraved on Boltzmann's tombstone.", by: "Ludwig Boltzmann" },
      { n: "Carnot efficiency", t: T`\eta=1-\frac{T_C}{T_H}`, d: "Maximum possible efficiency of a heat engine.", by: "Sadi Carnot" },
      { n: "Heat capacity", t: T`Q=mc\Delta T`, d: "Heat needed to change temperature." },
      { n: "Stefan–Boltzmann law", t: T`P=\sigma AT^4`, d: "Power radiated by a black body.", by: "Stefan, Boltzmann" },
      { n: "Heat conduction (Fourier)", t: T`\frac{Q}{t}=-kA\frac{dT}{dx}`, d: "Rate of heat flow through a material.", by: "Joseph Fourier" }
    ]},
    { name: "Electromagnetism", items: [
      { n: "Coulomb's law", t: T`F=k\frac{q_1q_2}{r^2},\quad k=\frac{1}{4\pi\varepsilon_0}`, d: "Force between two charges. k ≈ 8.99×10⁹ N·m²/C².", by: "Charles-Augustin de Coulomb" },
      { n: "Electric field", t: T`\mathbf E=\frac{\mathbf F}{q}`, d: "Force per unit charge (V/m)." },
      { n: "Lorentz force", t: T`\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)`, d: "Force on a moving charge — the principle behind every electric motor.", by: "Hendrik Lorentz" },
      { n: "Gauss's law", t: T`\nabla\cdot\mathbf E=\frac{\rho}{\varepsilon_0}`, d: "Maxwell 1: charges create electric fields.", by: "Gauss / Maxwell" },
      { n: "Gauss's law for magnetism", t: T`\nabla\cdot\mathbf B=0`, d: "Maxwell 2: there are no magnetic monopoles.", by: "Maxwell" },
      { n: "Faraday's law", t: T`\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}`, d: "Maxwell 3: changing magnetic fields create electric fields — generators & transformers.", by: "Michael Faraday" },
      { n: "Ampère–Maxwell law", t: T`\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}`, d: "Maxwell 4: currents and changing E fields create magnetic fields.", by: "Ampère / Maxwell" },
      { n: "Speed of light", t: T`c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx3\times10^8\ \text{m/s}`, d: "Maxwell realised light is an electromagnetic wave.", by: "James Clerk Maxwell" },
      { n: "Biot–Savart law", t: T`d\mathbf B=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf l\times\hat{\mathbf r}}{r^2}`, d: "Magnetic field from a current element.", by: "Biot, Savart" }
    ]},
    { name: "Optics", items: [
      { n: "Snell's law", t: T`n_1\sin\theta_1=n_2\sin\theta_2`, d: "Refraction of light between media.", by: "Willebrord Snell / Ibn Sahl" },
      { n: "Index of refraction", t: T`n=\frac cv`, d: "How much light slows down in a medium." },
      { n: "Thin lens equation", t: T`\frac1f=\frac1{d_o}+\frac1{d_i}`, d: "Image formation by lenses." },
      { n: "Magnification", t: T`M=-\frac{d_i}{d_o}=\frac{h_i}{h_o}`, d: "Image size vs. object size." },
      { n: "Double-slit interference", t: T`d\sin\theta=m\lambda`, d: "Proved light is a wave.", by: "Thomas Young" },
      { n: "Critical angle", t: T`\sin\theta_c=\frac{n_2}{n_1}`, d: "Total internal reflection — how optical fibre carries the internet." }
    ]},
    { name: "Relativity", items: [
      { n: "Mass–energy equivalence", t: T`E=mc^2`, d: "Mass is concentrated energy. The world's most famous equation.", by: "Albert Einstein" },
      { n: "Energy–momentum relation", t: T`E^2=(pc)^2+(mc^2)^2`, d: "Full relativistic energy.", by: "Albert Einstein" },
      { n: "Lorentz factor", t: T`\gamma=\frac{1}{\sqrt{1-v^2/c^2}}`, d: "How strongly relativity effects appear." },
      { n: "Time dilation", t: T`\Delta t=\gamma\Delta t_0`, d: "Moving clocks run slow — GPS must correct for this." },
      { n: "Length contraction", t: T`L=\frac{L_0}{\gamma}`, d: "Moving objects shrink along the direction of motion." },
      { n: "Einstein field equations", t: T`G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}`, d: "Matter tells spacetime how to curve; spacetime tells matter how to move.", by: "Albert Einstein" },
      { n: "Schwarzschild radius", t: T`r_s=\frac{2GM}{c^2}`, d: "Size of a black hole's event horizon.", by: "Karl Schwarzschild" }
    ]},
    { name: "Quantum & Modern Physics", items: [
      { n: "Planck's relation", t: T`E=hf`, d: "Energy comes in quanta. h = 6.626×10⁻³⁴ J·s. Birth of quantum physics (1900).", by: "Max Planck" },
      { n: "Photoelectric effect", t: T`E_k=hf-\phi`, d: "Won Einstein his Nobel Prize — light is made of photons.", by: "Albert Einstein" },
      { n: "de Broglie wavelength", t: T`\lambda=\frac hp`, d: "Matter behaves like a wave.", by: "Louis de Broglie" },
      { n: "Heisenberg uncertainty", t: T`\Delta x\,\Delta p\ge\frac\hbar2`, d: "You cannot know position and momentum perfectly at once.", by: "Werner Heisenberg" },
      { n: "Schrödinger equation", t: T`i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi`, d: "How quantum states evolve in time.", by: "Erwin Schrödinger" },
      { n: "Bohr energy levels", t: T`E_n=-\frac{13.6\ \text{eV}}{n^2}`, d: "Energy levels of the hydrogen atom.", by: "Niels Bohr" },
      { n: "Dirac equation", t: T`(i\hbar\gamma^\mu\partial_\mu-mc)\psi=0`, d: "Unified quantum mechanics and relativity — predicted antimatter.", by: "Paul Dirac" },
      { n: "Radioactive decay", t: T`N(t)=N_0e^{-\lambda t},\quad t_{1/2}=\frac{\ln2}{\lambda}`, d: "Half-life of unstable nuclei.", by: "Rutherford, Soddy" },
      { n: "Wien's displacement law", t: T`\lambda_{\max}T=2.898\times10^{-3}\ \text{m·K}`, d: "Hotter objects glow bluer.", by: "Wilhelm Wien" }
    ]},
    { name: "Fluids", items: [
      { n: "Pressure", t: T`P=\frac FA`, d: "Pascals (N/m²)." },
      { n: "Hydrostatic pressure", t: T`P=P_0+\rho gh`, d: "Pressure increases with depth." },
      { n: "Archimedes' principle", t: T`F_b=\rho_\text{fluid}Vg`, d: "Eureka! Buoyant force equals weight of displaced fluid.", by: "Archimedes" },
      { n: "Continuity equation", t: T`A_1v_1=A_2v_2`, d: "Fluid speeds up in narrow pipes." },
      { n: "Bernoulli's equation", t: T`P+\tfrac12\rho v^2+\rho gh=\text{const}`, d: "Explains lift on aircraft wings.", by: "Daniel Bernoulli" }
    ]}
  ],
  constants: [
    ["Speed of light", "c", "299 792 458 m/s"],
    ["Planck constant", "h", "6.626 × 10⁻³⁴ J·s"],
    ["Gravitational constant", "G", "6.674 × 10⁻¹¹ N·m²/kg²"],
    ["Elementary charge", "e", "1.602 × 10⁻¹⁹ C"],
    ["Electron mass", "mₑ", "9.109 × 10⁻³¹ kg"],
    ["Proton mass", "mₚ", "1.673 × 10⁻²⁷ kg"],
    ["Boltzmann constant", "k_B", "1.381 × 10⁻²³ J/K"],
    ["Avogadro constant", "N_A", "6.022 × 10²³ mol⁻¹"],
    ["Vacuum permittivity", "ε₀", "8.854 × 10⁻¹² F/m"],
    ["Vacuum permeability", "μ₀", "1.257 × 10⁻⁶ H/m"],
    ["Gas constant", "R", "8.314 J/(mol·K)"],
    ["Standard gravity", "g", "9.806 65 m/s²"],
    ["Stefan–Boltzmann constant", "σ", "5.670 × 10⁻⁸ W/(m²·K⁴)"],
    ["Fine-structure constant", "α", "≈ 1/137.036"]
  ]
};
})();
