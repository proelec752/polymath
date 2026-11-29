// Mathematics — formulas & theorems. T`` keeps LaTeX backslashes intact.
window.DATA = window.DATA || {};
(function () {
const T = String.raw;
DATA.math = {
  title: "Mathematics",
  icon: "∑",
  intro: "The language of the universe — from counting to infinity. Every formula below was discovered by someone curious enough to ask \"why?\".",
  sections: [
    { name: "Algebra", items: [
      { n: "Quadratic formula", t: T`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, d: "Roots of ax² + bx + c = 0. The discriminant Δ = b² − 4ac tells you: Δ>0 two real roots, Δ=0 one double root, Δ<0 two complex roots.", by: "Brahmagupta / al-Khwārizmī" },
      { n: "Difference of squares", t: T`a^2-b^2=(a-b)(a+b)`, d: "One of the most useful factorizations in all of algebra." },
      { n: "Perfect square", t: T`(a\pm b)^2=a^2\pm 2ab+b^2`, d: "Expanding a binomial squared." },
      { n: "Cube identities", t: T`a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)`, d: "Sum and difference of cubes." },
      { n: "Binomial theorem", t: T`(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^{k}`, d: "Expands any power of a binomial. Coefficients form Pascal's triangle.", by: "Newton (general form)" },
      { n: "Binomial coefficient", t: T`\binom{n}{k}=\frac{n!}{k!\,(n-k)!}`, d: "Number of ways to choose k items from n." },
      { n: "Laws of exponents", t: T`a^m a^n=a^{m+n},\quad (a^m)^n=a^{mn},\quad a^{-n}=\frac{1}{a^n}`, d: "Rules for manipulating powers." },
      { n: "Logarithm laws", t: T`\log(xy)=\log x+\log y,\quad \log\frac{x}{y}=\log x-\log y,\quad \log x^n=n\log x`, d: "Logarithms turn multiplication into addition — why they were invented to speed up astronomy calculations.", by: "John Napier" },
      { n: "Change of base", t: T`\log_b x=\frac{\ln x}{\ln b}`, d: "Convert a logarithm to any base." },
      { n: "Arithmetic series", t: T`S_n=\frac{n(a_1+a_n)}{2}`, d: "Sum of an arithmetic progression. Gauss reportedly found 1+2+…+100 = 5050 as a child.", by: "Carl Friedrich Gauss" },
      { n: "Geometric series", t: T`S_n=a\frac{1-r^n}{1-r},\qquad S_\infty=\frac{a}{1-r}\ (|r|<1)`, d: "Sum of a geometric progression, finite and infinite." },
      { n: "Vieta's formulas", t: T`x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}`, d: "Relations between the roots and the coefficients of a polynomial.", by: "François Viète" },
      { n: "AM–GM inequality", t: T`\frac{x_1+\dots+x_n}{n}\ge\sqrt[n]{x_1\cdots x_n}`, d: "The arithmetic mean is always at least the geometric mean (for non-negative numbers)." },
      { n: "Cauchy–Schwarz inequality", t: T`\left(\sum a_ib_i\right)^2\le\left(\sum a_i^2\right)\left(\sum b_i^2\right)`, d: "One of the most important inequalities in mathematics.", by: "Cauchy, Schwarz" }
    ]},
    { name: "Geometry", items: [
      { n: "Pythagorean theorem", t: T`a^2+b^2=c^2`, d: "In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.", by: "Pythagoras" },
      { n: "Circle", t: T`A=\pi r^2,\qquad C=2\pi r`, d: "Area and circumference of a circle.", by: "Archimedes (bounds for π)" },
      { n: "Sphere", t: T`V=\tfrac{4}{3}\pi r^3,\qquad A=4\pi r^2`, d: "Archimedes was so proud of this he asked for a sphere in a cylinder on his tomb.", by: "Archimedes" },
      { n: "Cylinder", t: T`V=\pi r^2 h,\qquad A=2\pi r(r+h)`, d: "Volume and total surface area." },
      { n: "Cone", t: T`V=\tfrac{1}{3}\pi r^2h,\qquad A=\pi r(r+\ell)`, d: "ℓ is the slant height." },
      { n: "Triangle area (Heron)", t: T`A=\sqrt{s(s-a)(s-b)(s-c)},\quad s=\frac{a+b+c}{2}`, d: "Area from the three side lengths alone.", by: "Heron of Alexandria" },
      { n: "Triangle area (trig)", t: T`A=\tfrac12 ab\sin C`, d: "Two sides and the included angle." },
      { n: "Distance formula", t: T`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`, d: "Pythagoras in coordinates.", by: "René Descartes (coordinates)" },
      { n: "Equation of a circle", t: T`(x-h)^2+(y-k)^2=r^2`, d: "Circle of radius r centred at (h, k)." },
      { n: "Sum of interior angles", t: T`S=(n-2)\cdot 180^\circ`, d: "For any convex polygon with n sides." },
      { n: "Euler's polyhedron formula", t: T`V-E+F=2`, d: "Vertices − Edges + Faces = 2 for every convex polyhedron. The birth of topology.", by: "Leonhard Euler" },
      { n: "Thales' theorem", t: T`\angle ACB=90^\circ\ \text{if } AB \text{ is a diameter}`, d: "Any angle inscribed in a semicircle is a right angle.", by: "Thales of Miletus" }
    ]},
    { name: "Trigonometry", items: [
      { n: "Fundamental identity", t: T`\sin^2\theta+\cos^2\theta=1`, d: "Pythagoras on the unit circle." },
      { n: "Tangent", t: T`\tan\theta=\frac{\sin\theta}{\cos\theta}`, d: "SOH-CAH-TOA: sin = opp/hyp, cos = adj/hyp, tan = opp/adj." },
      { n: "Angle addition", t: T`\sin(a\pm b)=\sin a\cos b\pm\cos a\sin b`, d: "And cos(a ± b) = cos a cos b ∓ sin a sin b." },
      { n: "Double angle", t: T`\sin 2\theta=2\sin\theta\cos\theta,\quad \cos2\theta=\cos^2\theta-\sin^2\theta`, d: "Special case of angle addition." },
      { n: "Law of sines", t: T`\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R`, d: "R is the radius of the circumscribed circle." },
      { n: "Law of cosines", t: T`c^2=a^2+b^2-2ab\cos C`, d: "Generalizes Pythagoras to any triangle.", by: "al-Kāshī" },
      { n: "Radians", t: T`\pi\ \text{rad}=180^\circ`, d: "Arc length s = rθ when θ is in radians." }
    ]},
    { name: "Calculus", items: [
      { n: "Definition of the derivative", t: T`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}`, d: "Instantaneous rate of change — the slope of the tangent line.", by: "Newton & Leibniz" },
      { n: "Power rule", t: T`\frac{d}{dx}x^n=nx^{n-1}`, d: "The most used derivative rule." },
      { n: "Product rule", t: T`(uv)'=u'v+uv'`, d: "Derivative of a product.", by: "Gottfried Leibniz" },
      { n: "Quotient rule", t: T`\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}`, d: "Derivative of a quotient." },
      { n: "Chain rule", t: T`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`, d: "Derivative of a composition of functions." },
      { n: "Common derivatives", t: T`(e^x)'=e^x,\ (\ln x)'=\tfrac1x,\ (\sin x)'=\cos x,\ (\cos x)'=-\sin x`, d: "Memorize these — they appear everywhere." },
      { n: "Fundamental theorem of calculus", t: T`\int_a^b f(x)\,dx=F(b)-F(a)`, d: "Integration and differentiation are inverse operations. Connects areas to slopes.", by: "Newton, Leibniz, Barrow" },
      { n: "Integration by parts", t: T`\int u\,dv=uv-\int v\,du`, d: "The product rule in reverse." },
      { n: "Common integrals", t: T`\int x^n dx=\frac{x^{n+1}}{n+1}+C,\quad \int\frac{dx}{x}=\ln|x|+C`, d: "Basic antiderivatives (n ≠ −1)." },
      { n: "L'Hôpital's rule", t: T`\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}`, d: "For indeterminate forms 0/0 or ∞/∞.", by: "Johann Bernoulli / L'Hôpital" },
      { n: "Taylor series", t: T`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n`, d: "Any smooth function as an infinite polynomial.", by: "Brook Taylor" },
      { n: "Exponential series", t: T`e^x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\cdots`, d: "e ≈ 2.71828… the natural base of growth." },
      { n: "Definition of e", t: T`e=\lim_{n\to\infty}\left(1+\frac1n\right)^n`, d: "Discovered studying compound interest.", by: "Jacob Bernoulli" },
      { n: "Gaussian integral", t: T`\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt{\pi}`, d: "The foundation of the normal distribution.", by: "Gauss / Laplace" },
      { n: "Arc length", t: T`L=\int_a^b\sqrt{1+\left(f'(x)\right)^2}\,dx`, d: "Length of a curve." }
    ]},
    { name: "Multivariable & Vector Calculus", items: [
      { n: "Gradient", t: T`\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y},\frac{\partial f}{\partial z}\right)`, d: "Points in the direction of steepest increase." },
      { n: "Divergence theorem", t: T`\iiint_V(\nabla\cdot\mathbf F)\,dV=\oiint_S\mathbf F\cdot d\mathbf S`, d: "What flows out of a surface equals what is produced inside.", by: "Gauss, Ostrogradsky" },
      { n: "Stokes' theorem", t: T`\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S=\oint_C\mathbf F\cdot d\mathbf r`, d: "Circulation around a boundary equals the curl through the surface.", by: "George Stokes" },
      { n: "Green's theorem", t: T`\oint_C(L\,dx+M\,dy)=\iint_D\left(\frac{\partial M}{\partial x}-\frac{\partial L}{\partial y}\right)dA`, d: "The 2D version of Stokes' theorem.", by: "George Green" },
      { n: "Dot product", t: T`\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta=\sum a_ib_i`, d: "Zero when vectors are perpendicular." },
      { n: "Cross product", t: T`|\mathbf a\times\mathbf b|=|\mathbf a||\mathbf b|\sin\theta`, d: "Gives a vector perpendicular to both — the area of the parallelogram." }
    ]},
    { name: "Linear Algebra", items: [
      { n: "2×2 determinant", t: T`\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc`, d: "Area scaling factor of the linear transformation." },
      { n: "Inverse of 2×2", t: T`A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`, d: "Exists only when det ≠ 0." },
      { n: "Eigenvalue equation", t: T`A\mathbf v=\lambda\mathbf v,\qquad \det(A-\lambda I)=0`, d: "Directions a matrix only stretches. Used in Google's PageRank, quantum mechanics, vibrations." },
      { n: "Cramer's rule", t: T`x_i=\frac{\det A_i}{\det A}`, d: "Solve linear systems with determinants.", by: "Gabriel Cramer" },
      { n: "Rank–nullity theorem", t: T`\operatorname{rank}(A)+\operatorname{nullity}(A)=n`, d: "Dimensions of image and kernel add up to the dimension of the domain." }
    ]},
    { name: "Complex Numbers", items: [
      { n: "Euler's identity", t: T`e^{i\pi}+1=0`, d: "Called the most beautiful equation: links e, i, π, 1 and 0.", by: "Leonhard Euler" },
      { n: "Euler's formula", t: T`e^{i\theta}=\cos\theta+i\sin\theta`, d: "The bridge between exponentials and trigonometry — essential for AC circuit analysis (phasors).", by: "Leonhard Euler" },
      { n: "Modulus", t: T`|z|=\sqrt{a^2+b^2},\quad z=a+bi`, d: "Distance from the origin in the complex plane." },
      { n: "De Moivre's theorem", t: T`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`, d: "Powers and roots of complex numbers.", by: "Abraham de Moivre" },
      { n: "Polar form", t: T`z=re^{i\theta},\quad z_1z_2=r_1r_2e^{i(\theta_1+\theta_2)}`, d: "Multiply moduli, add angles." }
    ]},
    { name: "Differential Equations & Transforms", items: [
      { n: "Exponential growth/decay", t: T`\frac{dy}{dt}=ky\ \Rightarrow\ y=y_0e^{kt}`, d: "Populations, radioactivity, capacitor discharge." },
      { n: "Simple harmonic oscillator", t: T`\ddot x+\omega^2x=0\ \Rightarrow\ x=A\cos(\omega t+\varphi)`, d: "Springs, pendulums, LC circuits." },
      { n: "Fourier series", t: T`f(x)=\frac{a_0}{2}+\sum_{n=1}^\infty\left(a_n\cos nx+b_n\sin nx\right)`, d: "Any periodic signal is a sum of sines and cosines.", by: "Joseph Fourier" },
      { n: "Fourier transform", t: T`\hat f(\xi)=\int_{-\infty}^{\infty}f(x)e^{-2\pi i x\xi}dx`, d: "Decomposes a signal into its frequencies.", by: "Joseph Fourier" },
      { n: "Laplace transform", t: T`F(s)=\int_0^\infty f(t)e^{-st}dt`, d: "Turns differential equations into algebra. Key tool for circuits and control systems.", by: "Pierre-Simon Laplace" }
    ]},
    { name: "Probability & Statistics", items: [
      { n: "Mean", t: T`\bar x=\frac1n\sum_{i=1}^n x_i`, d: "The average." },
      { n: "Standard deviation", t: T`\sigma=\sqrt{\frac1n\sum(x_i-\bar x)^2}`, d: "How spread out data is." },
      { n: "Bayes' theorem", t: T`P(A|B)=\frac{P(B|A)\,P(A)}{P(B)}`, d: "How to update beliefs with evidence. Foundation of machine learning and rational thinking.", by: "Thomas Bayes" },
      { n: "Normal distribution", t: T`f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}`, d: "The bell curve. 68% within 1σ, 95% within 2σ, 99.7% within 3σ.", by: "Gauss, de Moivre" },
      { n: "Binomial distribution", t: T`P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}`, d: "k successes in n independent trials." },
      { n: "Permutations & combinations", t: T`P(n,k)=\frac{n!}{(n-k)!},\qquad C(n,k)=\frac{n!}{k!(n-k)!}`, d: "Order matters vs. order doesn't matter." },
      { n: "Expected value", t: T`E[X]=\sum x_i\,p_i`, d: "The long-run average outcome." }
    ]},
    { name: "Number Theory & Famous Theorems", items: [
      { n: "Fermat's Last Theorem", t: T`a^n+b^n=c^n\ \text{has no positive integer solutions for } n>2`, d: "Stated in 1637 in a margin, proved by Andrew Wiles in 1994 — 357 years later.", by: "Fermat / Andrew Wiles" },
      { n: "Fermat's little theorem", t: T`a^{p}\equiv a\pmod p`, d: "Basis of RSA cryptography protecting your bank card.", by: "Pierre de Fermat" },
      { n: "Euclid: infinitely many primes", t: T`\text{If } p_1,\dots,p_n \text{ are all primes, } p_1\cdots p_n+1 \text{ gives a contradiction}`, d: "One of the oldest and most elegant proofs.", by: "Euclid" },
      { n: "Prime number theorem", t: T`\pi(n)\sim\frac{n}{\ln n}`, d: "Approximate count of primes up to n.", by: "Hadamard, de la Vallée Poussin" },
      { n: "Basel problem", t: T`\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}{6}`, d: "Euler stunned Europe by finding π in a sum of squares.", by: "Leonhard Euler" },
      { n: "Riemann zeta function", t: T`\zeta(s)=\sum_{n=1}^\infty\frac{1}{n^s}=\prod_p\frac{1}{1-p^{-s}}`, d: "The Riemann Hypothesis about its zeros is a $1,000,000 unsolved problem.", by: "Bernhard Riemann" },
      { n: "Golden ratio", t: T`\varphi=\frac{1+\sqrt5}{2}\approx1.618,\qquad \varphi^2=\varphi+1`, d: "Ratio of consecutive Fibonacci numbers tends to φ." },
      { n: "Fibonacci recurrence", t: T`F_n=F_{n-1}+F_{n-2},\quad F_0=0,\ F_1=1`, d: "0, 1, 1, 2, 3, 5, 8, 13… appears in sunflowers and pine cones.", by: "Leonardo of Pisa" },
      { n: "Stirling's approximation", t: T`n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n`, d: "Estimate huge factorials.", by: "James Stirling" },
      { n: "Gödel's incompleteness", t: T`\text{Any consistent system containing arithmetic has true but unprovable statements}`, d: "Showed the limits of mathematics itself.", by: "Kurt Gödel" }
    ]}
  ]
};
})();
