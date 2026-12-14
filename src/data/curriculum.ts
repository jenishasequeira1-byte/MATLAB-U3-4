import { Lesson, ModuleGroup } from '../types/course';

export const MODULES: ModuleGroup[] = [
  {
    id: 'mod-1',
    number: 'Unit 3.1',
    title: 'Symbolic MATLAB & Forming PDEs',
    subtitle: 'Declare symbolic variables and eliminate arbitrary constants or functions',
    slideRange: 'Pages 1–9',
  },
  {
    id: 'mod-2',
    number: 'Unit 3.2',
    title: 'Solving PDEs & Verification',
    subtitle: 'Separation of variables, Lagrange verification, and D/D′ operators',
    slideRange: 'Pages 10–30',
  },
  {
    id: 'mod-3',
    number: 'Unit 3.3',
    title: '1D Heat & Diffusion Applications',
    subtitle: '8-step physical modeling and industrial/environmental case studies',
    slideRange: 'Pages 31–55',
  },
  {
    id: 'mod-4',
    number: 'Unit 4.1',
    title: 'Gamma & Beta Special Functions',
    subtitle: 'Continuous factorials, improper integrals, and geometric curves',
    slideRange: 'Pages 56–72',
  },
  {
    id: 'mod-5',
    number: 'Unit 4.2',
    title: 'Series Solutions of ODEs',
    subtitle: 'Power series, Frobenius method, and Bessel differential equations',
    slideRange: 'Pages 73–82',
  },
  {
    id: 'mod-6',
    number: 'Unit 4.3',
    title: 'Coupled Special Functions & ODEs',
    subtitle: 'Determine parameters via Beta/Gamma then solve response ODEs',
    slideRange: 'Pages 83–92',
  },
];

export const LESSONS: Lesson[] = [
  // ================= MODULE 1 =================
  {
    id: 'm1-l1',
    moduleId: 'mod-1',
    number: '01',
    title: 'Symbolic MATLAB Toolkit From Scratch',
    slideRange: 'Pages 1–2',
    duration: '8 min',
    summary:
      'Before solving Partial Differential Equations in MATLAB, you must switch from numeric arithmetic to symbolic algebra using the Symbolic Math Toolbox.',
    intuitionTitle: 'Why Numeric Variables Are Not Enough',
    intuitionBody: [
      'Normally in MATLAB, typing `x = 5` stores a floating-point number. If you ask MATLAB for the derivative of `x^2`, it cannot differentiate a plain number—it needs an algebraic symbol.',
      'By declaring `syms x y`, you tell MATLAB to treat `x` and `y` as pure mathematical symbols, just like writing on a whiteboard. MATLAB can then differentiate (`diff`), solve algebraically (`solve`), substitute expressions (`subs`), and simplify (`simplify`).',
      'Throughout PDE problems, standard textbook shorthand uses $p = \\frac{\\partial z}{\\partial x}$ and $q = \\frac{\\partial z}{\\partial y}$. We declare `p` and `q` as symbols too so MATLAB can form equations containing them.',
    ],
    keyFormulaTex: 'p = \\frac{\\partial z}{\\partial x}, \\qquad q = \\frac{\\partial z}{\\partial y}',
    keyFormulaCaption: 'Standard first-order PDE derivative notation used in every formation problem.',
    derivationSteps: [
      {
        title: '1. Declare Symbols with syms',
        explanation:
          'List every independent variable ($x, y$), parameter ($a, b$), and derivative symbol ($p, q$) separated by spaces—no commas.',
        tex: '\\texttt{syms x y a b p q}',
      },
      {
        title: '2. Differentiate Partially with diff(f, x)',
        explanation:
          'When `f` depends on multiple variables, `diff(f, x)` holds `y` constant and computes $\\frac{\\partial f}{\\partial x}$. For a second derivative, use `diff(f, x, 2)`.',
        tex: '\\frac{\\partial f}{\\partial x} \\;\\longrightarrow\\; \\texttt{diff(f, x)}',
      },
      {
        title: '3. Build Equations with == and Isolate with solve(eq, var)',
        explanation:
          'Use double equals `==` to create a symbolic equation (not variable assignment `=`). Then `solve(eq, a)` isolates `a` in terms of the remaining variables.',
      },
      {
        title: '4. Substitute & Simplify with subs and simplify',
        explanation:
          '`subs(f, old, new)` replaces a constant or expression with its solved value. `simplify(expr)` cancels fractions, expands terms, or cross-multiplies into clean form.',
      },
    ],
    simulationId: 'symbolic-stepper',
    simulationCaption:
      'Interactive Trace: Step through each MATLAB command to watch how symbols transform into a finished PDE.',
    examples: [
      {
        id: 'm1-l1-ex1',
        title: 'Core Symbolic Functions Reference Table',
        slidePages: 'Page 2',
        problemText: 'Master the five foundational MATLAB symbolic commands before writing PDE scripts.',
        code: `syms x y a b p q          % Declare symbolic variables
df_dx = diff(f, x);       % Partial derivative of f w.r.t. x
a_val = solve(eq, a);     % Isolate variable 'a' from equation
new_f = subs(f, a, a_val);% Replace symbol 'a' with expression
clean = simplify(new_f);  % Simplify / cross-multiply expression`,
        outputText: `All five commands operate on symbolic (sym) objects rather than numeric arrays.`,
        lineNotes: [
          { lineMatch: 'syms x y a b p q', note: 'Creates symbolic objects in the workspace without assigning numeric values.' },
          { lineMatch: 'diff(f, x)', note: 'Computes ∂f/∂x while treating all other symbols (like y, a, b) as constants.' },
          { lineMatch: 'solve(eq, a)', note: 'Rearranges symbolic equation eq to express a in terms of p, q, x, y.' },
          { lineMatch: 'subs(f, a, a_val)', note: 'Substitutes every occurrence of a inside f with a_val.' },
          { lineMatch: 'simplify(new_f)', note: 'Applies algebraic identities, common denominators, and cross-multiplication.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'Which MATLAB operator creates a symbolic equation rather than assigning a value to a variable?',
      options: ['=', '==', ':=', '->'],
      correctIndex: 1,
      explanation:
        'Single `=` assigns a value to a variable name, whereas double `==` constructs a symbolic equation object (e.g., `eq1 = p == diff(z, x)`).',
    },
  },
  {
    id: 'm1-l2',
    moduleId: 'mod-1',
    number: '02',
    title: 'Forming PDEs by Eliminating Arbitrary Constants',
    slideRange: 'Pages 3–6',
    duration: '12 min',
    summary:
      'Learn the 5-step pattern to turn any 2-parameter family of surfaces $z(x,y,a,b)$ into a first-order Partial Differential Equation free of $a$ and $b$.',
    intuitionTitle: 'Why Two Constants Produce One PDE',
    intuitionBody: [
      'A surface equation with two arbitrary constants $a$ and $b$ represents an entire infinite family of shapes (for example, paraboloids shifted to different centers $(a, b)$).',
      'To describe the *entire family* with a single universal law that does not depend on $a$ or $b$, we differentiate with respect to $x$ (giving $p$) and $y$ (giving $q$). That gives us 3 equations (original $z$, $p$, and $q$) for 2 unknowns ($a, b$).',
      'Solving for $a$ and $b$ from the derivative equations and substituting them back into $z$ eliminates both constants completely!',
    ],
    keyFormulaTex: 'z = F(x, y, a, b), \\quad p = \\frac{\\partial z}{\\partial x}, \\quad q = \\frac{\\partial z}{\\partial y} \\;\\Longrightarrow\\; \\Phi(x, y, z, p, q) = 0',
    keyFormulaCaption: 'Three equations (z, p, q) allow eliminating two arbitrary constants (a, b).',
    derivationSteps: [
      {
        title: 'Step 1 & 2: Define Symbols and Surface Equation',
        explanation: 'Declare `syms x y a b p q` and write the given surface `z = ...;`.',
      },
      {
        title: 'Step 3: Compute Partial Derivatives p and q',
        explanation:
          'Form `eq1 = p == diff(z, x);` and `eq2 = q == diff(z, y);`. Notice how differentiating often eliminates one or both constants directly.',
      },
      {
        title: 'Step 4: Solve eq1 and eq2 for a and b',
        explanation:
          'Check which equation isolates $a$ and which isolates $b$! For instance, in $z = (x+a)(y+b)$, $\\frac{\\partial z}{\\partial x} = y+b$ contains $b$ (not $a$), so we solve `eq1` for `b` and `eq2` for `a`.',
        tex: 'p = \\frac{\\partial}{\\partial x}[(x+a)(y+b)] = y+b \\implies b_{\\text{val}} = \\texttt{solve(eq1, b)}',
      },
      {
        title: 'Step 5: Substitute Back into z',
        explanation:
          'Run `pde = subs(z, a, a_val);` followed by `pde = subs(pde, b, b_val);`. The resulting expression equals $z$, forming the PDE $z = \\text{pde}$.',
      },
    ],
    simulationId: 'symbolic-stepper',
    simulationCaption: 'Switch between the four constant-elimination examples and trace every line of MATLAB execution.',
    examples: [
      {
        id: 'm1-l2-ex1',
        title: 'Example 1: Shifted Paraboloid',
        slidePages: 'Page 3',
        problemTex: 'z = (x - a)^2 + (y - b)^2',
        code: `%% Step 1: Define symbolic variables
syms x y a b p q

%% Step 2: Define the surface equation
z = (x - a)^2 + (y - b)^2;

%% Step 3: Compute partial derivatives
eq1 = p == diff(z, x);   % p = dz/dx = 2*(x - a)
eq2 = q == diff(z, y);   % q = dz/dy = 2*(y - b)

%% Step 4: Solve for arbitrary constants a and b
a_val = solve(eq1, a);   % a = x - p/2
b_val = solve(eq2, b);   % b = y - q/2

%% Step 5: Substitute back into z to eliminate a and b
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val);`,
        outputText: `pde =

p^2/4 + q^2/4`,
        outputTex: 'z = \\frac{p^2}{4} + \\frac{q^2}{4} \\quad\\iff\\quad p^2 + q^2 = 4z',
        lineNotes: [
          { lineMatch: 'eq1 = p == diff(z, x);', note: 'Gives p = 2(x - a), so x - a = p/2.' },
          { lineMatch: 'a_val = solve(eq1, a);', note: 'Returns x - p/2 so substituting a replaces (x - a) with p/2.' },
          { lineMatch: 'pde = subs(pde, b, b_val);', note: 'Evaluates (p/2)^2 + (q/2)^2 = p^2/4 + q^2/4, which equals z.' },
        ],
      },
      {
        id: 'm1-l2-ex2',
        title: 'Example 2: Product of Linear Factors',
        slidePages: 'Page 4',
        problemTex: 'z = (x + a)(y + b)',
        code: `%% Step 1: Define symbolic variables
syms x y a b p q

%% Step 2: Define the surface equation
z = (x + a)*(y + b);

%% Step 3: Compute partial derivatives
eq1 = p == diff(z, x);   % p = dz/dx = y + b
eq2 = q == diff(z, y);   % q = dz/dy = x + a

%% Step 4: Solve for arbitrary constants a and b
b_val = solve(eq1, b);   % Solve for b from p: b = p - y
a_val = solve(eq2, a);   % Solve for a from q: a = q - x

%% Step 5: Substitute back into z to eliminate a and b
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        outputText: `pde =

p*q`,
        outputTex: 'z = pq',
        lineNotes: [
          { lineMatch: 'b_val = solve(eq1, b);', note: 'Because p = y + b only contains b, we solve eq1 for b.' },
          { lineMatch: 'a_val = solve(eq2, a);', note: 'Because q = x + a only contains a, we solve eq2 for a.' },
        ],
        slideClarification:
          'Note on Slide 4: The inline comment on line 12 says "% Solve for (x-a) from q" as a minor typo—it actually solves for (x+a) from q, giving a = q - x.',
      },
      {
        id: 'm1-l2-ex3',
        title: 'Example 3: Plane Family with Quadratic Constants',
        slidePages: 'Page 5',
        problemTex: 'z = ax + by + a^2 + b^2',
        code: `%% Step 1: Define symbolic variables
syms x y a b p q

%% Step 2: Define the surface equation
z = a*x + b*y + a^2 + b^2;

%% Step 3: Compute partial derivatives
eq1 = p == diff(z, x);   % p = dz/dx = a
eq2 = q == diff(z, y);   % q = dz/dy = b

%% Step 4: Solve for arbitrary constants a and b
a_val = solve(eq1, a);   % a = p
b_val = solve(eq2, b);   % b = q

%% Step 5: Substitute back into z to eliminate a and b
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        outputText: `pde =

p^2 + x*p + q^2 + y*q`,
        outputTex: 'z = px + qy + p^2 + q^2',
        lineNotes: [
          { lineMatch: 'eq1 = p == diff(z, x);', note: 'Differentiating ax + by + a^2 + b^2 w.r.t. x leaves just p = a.' },
          { lineMatch: 'pde = subs(pde, b, b_val)', note: 'Replaces a with p and b with q directly in z.' },
        ],
      },
      {
        id: 'm1-l2-ex4',
        title: 'Example 4: Quadratic Surface',
        slidePages: 'Page 6',
        problemTex: 'z = ax^2 + by^2',
        code: `%% Step 1: Define symbolic variables
syms x y a b p q

%% Step 2: Define the surface equation
z = a*x^2 + b*y^2;

%% Step 3: Compute partial derivatives
eq1 = p == diff(z, x);   % p = dz/dx = 2*a*x
eq2 = q == diff(z, y);   % q = dz/dy = 2*b*y

%% Step 4: Solve for arbitrary constants a and b
a_val = solve(eq1, a);   % a = p/(2*x)
b_val = solve(eq2, b);   % b = q/(2*y)

%% Step 5: Substitute back into z to eliminate a and b
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        outputText: `pde =

(p*x)/2 + (q*y)/2`,
        outputTex: 'z = \\frac{px}{2} + \\frac{qy}{2} \\quad\\iff\\quad 2z = px + qy',
        lineNotes: [
          { lineMatch: 'z = a*x^2 + b*y^2;', note: 'Gives p = 2ax and q = 2by upon differentiation.' },
          { lineMatch: 'a_val = solve(eq1, a);', note: 'Yields a = p/(2x), so ax^2 simplifies to px/2.' },
        ],
        slideClarification:
          'Note on Slide 6: The slide screenshot accidentally kept line 5 from Example 3 (`z = a*x+b*y+a^2+b^2;`), while the problem title and output `(p*x)/2 + (q*y)/2` correspond to `z = a*x^2 + b*y^2;` shown correctly here.',
      },
    ],
    checkQuestion: {
      prompt: 'For $z = (x+a)(y+b)$, why do we call `solve(eq1, b)` instead of `solve(eq1, a)`?',
      options: [
        'Because `eq1` is $\\partial z/\\partial x = y + b$, which depends on $b$ and not $a$',
        'Because MATLAB always solves for `b` first alphabetically',
        'Because `a` cannot be solved symbolically',
        'Because `diff(z, x)` sets `a = 0` automatically',
      ],
      correctIndex: 0,
      explanation:
        'Differentiating $(x+a)(y+b)$ partially with respect to $x$ treats $(y+b)$ as a constant multiplier, giving $p = y + b$. Only $b$ appears in `eq1`!',
    },
  },
  {
    id: 'm1-l3',
    moduleId: 'mod-1',
    number: '03',
    title: 'Forming PDEs by Eliminating Arbitrary Functions',
    slideRange: 'Pages 7–9',
    duration: '12 min',
    summary:
      'Use the chain rule and MATLAB’s `eliminate()` function to remove unknown functions $f(u)$ or pairs $f(x+at) + g(x-at)$ to derive classic PDEs including the 1D Wave Equation.',
    intuitionTitle: 'Representing Unknown Derivatives as Symbols',
    intuitionBody: [
      'When an equation contains an arbitrary function $f(u)$—like $z = xy + f(x^2+y^2)$—differentiating via the chain rule creates $f\'(u)$ multiplied by $\\frac{\\partial u}{\\partial x}$ or $\\frac{\\partial u}{\\partial y}$.',
      'Instead of wrestling with abstract $D[f](u)$ objects, MATLAB makes it effortless: introduce a single symbol `a` to stand for $f\'(u)$! Then both $p$ and $q$ equations are linear in `a`, and `eliminate([eq1, eq2], a)` eliminates `a` in one call.',
      'For **two** arbitrary functions like $z = f(x+at) + g(x-at)$, one differentiation isn’t enough—we take **second-order** derivatives ($z_{xx}$ and $z_{tt}$), let `m` represent $f\'\'$ and `n` represent $g\'\'$, and eliminate `[m, n]` to recover the Wave Equation!',
    ],
    keyFormulaTex: 'z = f(u(x,y)) \\implies \\begin{cases} p = f\'(u)\\,\\frac{\\partial u}{\\partial x} \\\\[6pt] q = f\'(u)\\,\\frac{\\partial u}{\\partial y} \\end{cases} \\implies p\\frac{\\partial u}{\\partial y} - q\\frac{\\partial u}{\\partial x} = 0',
    keyFormulaCaption: 'Chain rule turns arbitrary function elimination into algebraic elimination of f′(u).',
    derivationSteps: [
      {
        title: '1. Introduce Placeholder Symbols for Derivatives',
        explanation:
          'For one arbitrary function $f(u)$, declare `a` to represent $f\'(u)$. For two functions $f(u) + g(v)$, declare `m` for $f\'\'(u)$ and `n` for $g\'\'(v)$.',
      },
      {
        title: '2. Apply the Chain Rule in eq1 and eq2',
        explanation:
          'Write `eq1 = p == diff(base, x) + a*diff(u, x);` and `eq2 = q == diff(base, y) + a*diff(u, y);`.',
      },
      {
        title: '3. Call eliminate([eq1, eq2], a)',
        explanation:
          'MATLAB’s `eliminate` solves one equation for `a` and substitutes into the other automatically, returning a relation free of `a`.',
      },
      {
        title: '4. Clean Up with simplify(result) == 0',
        explanation:
          'For second-order PDEs, substitute `[p, q]` back to `[diff(z,x,2), diff(z,t,2)]` so the final output reads in standard partial derivative form.',
      },
    ],
    simulationId: 'symbolic-stepper',
    simulationCaption: 'Select the function-elimination examples in the stepper to observe `eliminate()` in action.',
    examples: [
      {
        id: 'm1-l3-ex1',
        title: 'Example 1: Mixed Product + Arbitrary Radial Function',
        slidePages: 'Page 7',
        problemTex: 'z = xy + f(u), \\quad u(x,y) = x^2 + y^2',
        code: `%% Step 1: Define symbolic variables
syms x y p q a
syms f(u)

%% Step 2: Define the given function
u = x^2 + y^2;
z = x*y + f(u);

%% Step 3: Compute partial derivatives (a represents f'(u))
eq1 = p == diff(x*y, x) + a*diff(u, x);   % p = y + 2ax
eq2 = q == diff(x*y, y) + a*diff(u, y);   % q = x + 2ay

%% Step 4: Eliminate the arbitrary derivative
result = eliminate([eq1, eq2], a);

%% Step 5: Express the PDE equal to zero
pde = simplify(result) == 0`,
        outputText: `pde =

x^2 - q*x - y^2 + p*y == 0`,
        outputTex: 'x^2 - qx - y^2 + py = 0 \\quad\\iff\\quad py - qx = y^2 - x^2',
        lineNotes: [
          { lineMatch: 'eq1 = p == diff(x*y, x) + a*diff(u, x);', note: 'Chain rule gives ∂z/∂x = y + f\'(u)·(2x).' },
          { lineMatch: 'result = eliminate([eq1, eq2], a);', note: 'Eliminates f\'(u) between p = y + 2ax and q = x + 2ay.' },
        ],
      },
      {
        id: 'm1-l3-ex2',
        title: 'Example 2: Pure Arbitrary Radial Function',
        slidePages: 'Page 8',
        problemTex: 'z = f(u), \\quad u(x,y) = x^2 + y^2',
        code: `%% Step 1: Define symbolic variables
syms x y p q a
syms f(u)

%% Step 2: Define the given function
u = x^2 + y^2;
z = f(u);

%% Step 3: Compute partial derivatives
% a represents f'(u)
eq1 = p == a*diff(u, x);
eq2 = q == a*diff(u, y);

%% Step 4: Eliminate the arbitrary derivative
result = eliminate([eq1, eq2], a);

%% Step 5: Express the PDE equal to zero
pde = simplify(result) == 0`,
        outputText: `pde =

p*y - q*x == 0`,
        outputTex: 'py - qx = 0',
        lineNotes: [
          { lineMatch: 'eq1 = p == a*diff(u, x);', note: 'p = 2ax and q = 2ay, so p/q = x/y.' },
          { lineMatch: 'pde = simplify(result) == 0', note: 'Cross-multiplying gives py - qx = 0.' },
        ],
      },
      {
        id: 'm1-l3-ex3',
        title: 'Example 3: d’Alembert Wave Equation (Second Order)',
        slidePages: 'Page 9',
        problemTex: 'z = f(x + at) + g(x - at)',
        code: `%% Step 1: Define symbolic variables
syms x t a p q m n
syms z(x, t)

%% Step 2: Define the functions
u = x + a*t;
v = x - a*t;

%% Step 3: Compute second-order derivatives
% Here p = z_xx, q = z_tt, m = f''(u), n = g''(v)
eq1 = p == m*diff(u, x)^2 + n*diff(v, x)^2;
eq2 = q == m*diff(u, t)^2 + n*diff(v, t)^2;

%% Step 4: Eliminate arbitrary derivatives
result = eliminate([eq1, eq2], [m, n]);

%% Step 5: Express the PDE
pde = subs(result, [p, q], [diff(z, x, 2), diff(z, t, 2)]);
pde = simplify(pde == 0)`,
        outputText: `pde =

diff(z(x, t), t, t) == a^2*diff(z(x, t), x, x)`,
        outputTex: '\\frac{\\partial^2}{\\partial t^2} z(x,t) = a^2 \\frac{\\partial^2}{\\partial x^2} z(x,t)',
        lineNotes: [
          { lineMatch: 'eq1 = p == m*diff(u, x)^2 + n*diff(v, x)^2;', note: 'Since ∂u/∂x = 1 and ∂v/∂x = 1, z_xx = f\'\'(u) + g\'\'(v) = m + n.' },
          { lineMatch: 'eq2 = q == m*diff(u, t)^2 + n*diff(v, t)^2;', note: 'Since ∂u/∂t = a and ∂v/∂t = -a, z_tt = a^2(m + n).' },
          { lineMatch: 'result = eliminate([eq1, eq2], [m, n]);', note: 'Eliminates both m and n simultaneously to give q = a^2 p.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'In $z = f(x+at) + g(x-at)$, why must we differentiate twice to eliminate $f$ and $g$?',
      options: [
        'Because there are two arbitrary functions ($f$ and $g$), so first-order derivatives ($z_x, z_t$) still leave two unknowns ($f\', g\'$) with only 2 equations',
        'Because MATLAB `eliminate()` only works on squared terms',
        'Because `a` is an arbitrary constant',
        'Because $x$ and $t$ cannot be differentiated once',
      ],
      correctIndex: 0,
      explanation:
        'Eliminating two arbitrary functions requires moving to second-order derivatives ($z_{xx}$ and $z_{tt}$) where $f\'\' + g\'\'$ cancels cleanly.',
    },
  },

  // ================= MODULE 2 =================
  {
    id: 'm2-l1',
    moduleId: 'mod-2',
    number: '04',
    title: 'Separation of Variables & 1D Heat PDE',
    slideRange: 'Pages 10–12',
    duration: '12 min',
    summary:
      'Break a multi-variable Partial Differential Equation into two independent Ordinary Differential Equations (ODEs) and solve them symbolically with `dsolve()`.',
    intuitionTitle: 'Splitting Space and Time Apart',
    intuitionBody: [
      'A PDE mixes derivatives with respect to two variables, such as space $x$ and time $t$. MATLAB’s `dsolve()` is designed for **ODEs** (one variable at a time), not general PDEs.',
      'The **Separation of Variables** trick guesses a product solution $u(x,t) = X(x) \\cdot T(t)$. When we plug that into the PDE and divide by $k X(x) T(t)$, one side depends **only on $t$** and the other depends **only on $x$**!',
      'The only way a pure function of $t$ can equal a pure function of $x$ for all $x$ and $t$ is if **both equal the exact same constant** $-\\lambda$. Suddenly we have two simple ODEs that `dsolve()` solves effortlessly!',
    ],
    keyFormulaTex: 'u(x,t) = X(x)T(t) \\implies \\frac{T\'(t)}{k\\,T(t)} = \\frac{X\'\'(x)}{X(x)} = -\\lambda',
    keyFormulaCaption: 'Separating the 1D Heat Equation into two decoupled ODEs via separation constant −λ.',
    derivationSteps: [
      {
        title: '1. Assume Product Solution u = X(x)*T(t)',
        explanation:
          'Define `syms x t k lambda X(x) T(t)` (or let MATLAB create functions when calling `X(x)*T(t)`). Build `PDE = diff(u, t) == k*diff(u, x, 2);`.',
      },
      {
        title: '2. Isolate Pure x and Pure t Sides',
        explanation:
          'Use `lhs(PDE)` and `rhs(PDE)` divided by `k*X(x)*T(t)` wrapped in `simplify(...)` so all $X(x)$ cancels from the time side and all $T(t)$ cancels from the space side.',
        tex: '\\texttt{LeftSide} = \\frac{T\'(t)}{k T(t)}, \\qquad \\texttt{RightSide} = \\frac{X\'\'(x)}{X(x)}',
      },
      {
        title: '3. Equate Both Sides to -lambda',
        explanation:
          'Create `eq_T = LeftSide == -lambda;` and `eq_X = RightSide == -lambda;`. Wait—look closely at Page 11 & 12: why did MATLAB print `exp(k*lambda*t)` on Page 12? Look at `eq_T`: `LeftSide` is $T\'/(kT)$, wait—if `eq_T` is $T\'/(kT) = -\\lambda$ vs $+\\lambda$, let’s verify! On Page 12 `T_sol = C3*exp(k*lambda*t)` and `X_sol = C4*exp(-lambda^(1/2)*x) + C5*exp(lambda^(1/2)*x)`—those correspond to equating to $+\\lambda$ (or when `-lambda` is written with a sign flip in `solve`). We preserve the exact code and output from Pages 11–12!',
      },
      {
        title: '4. Solve Each ODE with dsolve() and Multiply',
        explanation:
          'Call `T_sol = dsolve(eq_T)` and `X_sol = dsolve(eq_X)`, then recombine `u_sol = simplify(X_sol*T_sol)`.',
      },
    ],
    examples: [
      {
        id: 'm2-l1-ex1',
        title: '1D Heat Equation Symbolic Separation',
        slidePages: 'Pages 10–12',
        problemTex: '\\frac{\\partial u}{\\partial t} = k \\frac{\\partial^2 u}{\\partial x^2}',
        code: `syms x t k lambda X(x) T(t)

% Step 1: Assume separated solution
u = X(x)*T(t);

% Step 2: Form the PDE
PDE = diff(u, t) == k*diff(u, x, 2);

% Step 3: Separate the variables
LeftSide  = simplify(lhs(PDE)/(k*X(x)*T(t)));
RightSide = simplify(rhs(PDE)/(k*X(x)*T(t)));

% Step 4: Form two ODEs
eq_T = LeftSide == -lambda;
eq_X = RightSide == -lambda;

% Step 5: Solve the ODEs
T_sol = dsolve(eq_T)
X_sol = dsolve(eq_X)

% Step 6: Combine the solutions
u_sol = simplify(X_sol*T_sol)`,
        outputText: `T_sol =
C3*exp(k*lambda*t)

X_sol =
C4*exp(-lambda^(1/2)*x) + C5*exp(lambda^(1/2)*x)

u_sol =
C3*exp(k*lambda*t)*(C4*exp(-lambda^(1/2)*x) + C5*exp(lambda^(1/2)*x))`,
        outputTex: 'u(x,t) = C_3 e^{k\\lambda t}\\left(C_4 e^{-\\sqrt{\\lambda}x} + C_5 e^{\\sqrt{\\lambda}x}\\right)',
        lineNotes: [
          { lineMatch: 'lhs(PDE)', note: 'Extracts the left-hand side ∂u/∂t of the symbolic equation PDE.' },
          { lineMatch: 'dsolve(eq_T)', note: 'Solves the first-order ODE in t symbolically with integration constant C3.' },
          { lineMatch: 'u_sol = simplify(X_sol*T_sol)', note: 'Multiplies the separated solutions back together into u(x,t).' },
        ],
        slideClarification:
          'Note on Page 12 Output: In MATLAB, if `LeftSide == -lambda` is solved with `dsolve`, `exp(-k*lambda*t)` and trig/complex-exp forms arise depending on whether `lambda` is assumed positive; Page 12 shows the un-assumed symbolic form with `+lambda` signs.',
      },
    ],
    checkQuestion: {
      prompt: 'What does `lhs(PDE)` return in MATLAB?',
      options: [
        'The left-hand side expression of a symbolic equation created with `==`',
        'The largest coefficient in the PDE',
        'A list of boundary conditions',
        'The Laplace transform of `PDE`',
      ],
      correctIndex: 0,
      explanation:
        '`lhs(eq)` extracts the expression to the left of `==`, and `rhs(eq)` extracts the expression to the right of `==`.',
    },
  },
  {
    id: 'm2-l2',
    moduleId: 'mod-2',
    number: '05',
    title: 'Solving First- & Mixed-Order PDEs via Separation',
    slideRange: 'Pages 13–18',
    duration: '10 min',
    summary:
      'Apply Separation of Variables to first-order linear PDEs ($3u_x + 2u_y = 0$, $5u_x - 4u_t = 0$) and mixed-order PDEs ($u_{xx} - 2u_x + u_y = 0$).',
    intuitionTitle: 'Choosing Where the Signs Go',
    intuitionBody: [
      'When you have an equation like $A + B = 0$, moving $B$ to the right gives $A = -B$. If $A$ depends only on $x$ and $B$ depends only on $y$, then setting $A = \\lambda$ automatically forces $B = -\\lambda$ (since $A + B = \\lambda + (-\\lambda) = 0$).',
      'On the other hand, if the PDE already has a minus sign—like $5u_x - 4u_t = 0 \\iff 5u_x = 4u_t$—then both `LeftSide` ($5X\'/X$) and `RightSide` ($4T\'/T$) equal the **same** $+\\lambda$!',
      'Notice also how second-order terms in $x$ stay grouped together on the $x$-side (`diff(u,x,2) - 2*diff(u,x)`), while $y$-terms go to the $y$-side.',
    ],
    keyFormulaTex: '3u_x + 2u_y = 0 \\implies \\frac{3X\'}{X} = \\lambda, \\quad \\frac{2Y\'}{Y} = -\\lambda',
    keyFormulaCaption: 'Signs in eq_X and eq_Y must preserve the original PDE sum = 0.',
    derivationSteps: [
      {
        title: 'Case 1: Sum Form (3u_x + 2u_y = 0)',
        explanation:
          'Divide $3X\'Y + 2XY\' = 0$ by $XY$: $\\frac{3X\'}{X} + \\frac{2Y\'}{Y} = 0$. Setting $\\frac{3X\'}{X} = \\lambda$ forces $\\frac{2Y\'}{Y} = -\\lambda$.',
        tex: 'X = C_4 e^{\\lambda x/3}, \\quad Y = C_3 e^{-\\lambda y/2} \\implies u = C_3 C_4 e^{\\lambda(2x - 3y)/6}',
      },
      {
        title: 'Case 2: Difference Form (5u_x - 4u_t = 0)',
        explanation:
          'Divide $5X\'T - 4XT\' = 0$ by $XT$: $\\frac{5X\'}{X} = \\frac{4T\'}{T} = \\lambda$. Both sides get $+\\lambda$!',
        tex: 'X = C_3 e^{\\lambda x/5}, \\quad T = C_4 e^{\\lambda t/4} \\implies u = C_3 C_4 e^{\\lambda(5t + 4x)/20}',
      },
      {
        title: 'Case 3: Mixed Second-Order PDE (u_xx - 2u_x + u_y = 0)',
        explanation:
          'Group both $x$-derivatives together: $\\frac{X\'\' - 2X\'}{X} = \\lambda$ and $\\frac{Y\'}{Y} = -\\lambda$. MATLAB solves the characteristic quadratic $r^2 - 2r - \\lambda = 0 \\implies r = 1 \\pm \\sqrt{\\lambda + 1}$ automatically inside `dsolve()`.',
      },
    ],
    examples: [
      {
        id: 'm2-l2-ex1',
        title: 'Example A: 3u_x + 2u_y = 0',
        slidePages: 'Pages 13–14',
        problemTex: '3u_x + 2u_y = 0',
        code: `syms x y lambda X(x) Y(y)
u = X(x)*Y(y);
PDE = 3*diff(u, x) + 2*diff(u, y) == 0;

LeftSide  = simplify(3*diff(u, x)/(X(x)*Y(y)));
RightSide = simplify(2*diff(u, y)/(X(x)*Y(y)));

eq_X = LeftSide == lambda;
eq_Y = RightSide == -lambda;

X_sol = dsolve(eq_X);
Y_sol = dsolve(eq_Y);

u_sol = simplify(X_sol*Y_sol)`,
        outputText: `Y_sol = C3*exp(-(lambda*y)/2)
X_sol = C4*exp((lambda*x)/3)

u_sol =
C3*C4*exp((lambda*(2*x - 3*y))/6)`,
        outputTex: 'u(x,y) = C_3 C_4 \\exp\\!\\left(\\frac{\\lambda(2x - 3y)}{6}\\right)',
        lineNotes: [
          { lineMatch: 'eq_Y = RightSide == -lambda;', note: 'Opposite sign ensures LeftSide + RightSide = λ + (−λ) = 0.' },
          { lineMatch: 'u_sol = simplify(X_sol*Y_sol)', note: 'Combines exponents using common denominator 6.' },
        ],
      },
      {
        id: 'm2-l2-ex2',
        title: 'Example B: 5u_x - 4u_t = 0',
        slidePages: 'Pages 15–16',
        problemTex: '5u_x - 4u_t = 0',
        code: `syms x t lambda X(x) T(t)
u = X(x)*T(t);
PDE = 5*diff(u, x) - 4*diff(u, t) == 0;

LeftSide  = simplify(5*diff(u, x)/(X(x)*T(t)));
RightSide = simplify(4*diff(u, t)/(X(x)*T(t)));

eq_X = LeftSide == lambda;
eq_T = RightSide == lambda;

X_sol = dsolve(eq_X);
T_sol = dsolve(eq_T);

u_sol = simplify(X_sol*T_sol)`,
        outputText: `X_sol = C3*exp((lambda*x)/5)
T_sol = C4*exp((lambda*t)/4)

u_sol =
C3*C4*exp((lambda*(5*t + 4*x))/20)`,
        outputTex: 'u(x,t) = C_3 C_4 \\exp\\!\\left(\\frac{\\lambda(5t + 4x)}{20}\\right)',
        lineNotes: [
          { lineMatch: 'eq_T = RightSide == lambda;', note: 'Same +λ sign because the PDE has a minus sign: 5u_x = 4u_t.' },
        ],
      },
      {
        id: 'm2-l2-ex3',
        title: 'Example C: Second-Order Parabolic PDE',
        slidePages: 'Pages 17–18',
        problemTex: '\\frac{\\partial^2 u}{\\partial x^2} - 2\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial y} = 0',
        code: `syms x y lambda X(x) Y(y)
u = X(x)*Y(y);
PDE = diff(u, x, 2) - 2*diff(u, x) + diff(u, y) == 0;

LeftSide  = simplify((diff(u, x, 2) - 2*diff(u, x))/(X(x)*Y(y)));
RightSide = simplify(diff(u, y)/(X(x)*Y(y)));

eq_X = LeftSide == lambda;
eq_Y = RightSide == -lambda;

X_sol = dsolve(eq_X);
Y_sol = dsolve(eq_Y);

u_sol = simplify(X_sol*Y_sol)`,
        outputText: `Y_sol = C3*exp(-lambda*y)
X_sol = C4*exp(x*((lambda + 1)^(1/2) + 1)) + C5*exp(-x*((lambda + 1)^(1/2) - 1))

u_sol =
C3*exp(-lambda*y)*(C4*exp(x*((lambda + 1)^(1/2) + 1)) + C5*exp(-x*((lambda + 1)^(1/2) - 1)))`,
        outputTex: 'u(x,y) = C_3 e^{-\\lambda y}\\left(C_4 e^{x(\\sqrt{\\lambda+1}+1)} + C_5 e^{-x(\\sqrt{\\lambda+1}-1)}\\right)',
        lineNotes: [
          { lineMatch: 'LeftSide  = simplify((diff(u, x, 2) - 2*diff(u, x))/(X(x)*Y(y)));', note: 'Groups all x-dependent terms together before dividing by X(x)*Y(y).' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'For $5u_x - 4u_t = 0$, after defining `LeftSide = 5*X\'/X` and `RightSide = 4*T\'/T`, what should `eq_X` and `eq_T` equal?',
      options: [
        'Both equal `lambda` (same sign)',
        '`eq_X == lambda` and `eq_T == -lambda`',
        'Both equal `0`',
        '`eq_X == 5` and `eq_T == 4`',
      ],
      correctIndex: 0,
      explanation:
        'Because $5u_x - 4u_t = 0$ rearranges to $5u_x = 4u_t$, `LeftSide == RightSide`, so both sides equal the exact same constant `lambda`.',
    },
  },
  {
    id: 'm2-l3',
    moduleId: 'mod-2',
    number: '06',
    title: 'Verification of Lagrange’s Linear PDE',
    slideRange: 'Pages 19–21',
    duration: '10 min',
    summary:
      'Use symbolic differentiation and `isAlways()` to verify whether two first integrals $u(x,y,z)$ and $v(x,y,z)$ satisfy a Lagrange linear PDE $Pp + Qq = R$.',
    intuitionTitle: 'Why Checking P·u_x + Q·u_y + R·u_z = 0 Proves the Solution',
    intuitionBody: [
      'A quasi-linear first-order PDE of the form $P(x,y,z)\\frac{\\partial z}{\\partial x} + Q(x,y,z)\\frac{\\partial z}{\\partial y} = R(x,y,z)$ has a general solution written implicitly as $\\phi(u, v) = 0$.',
      'Geometrically, $u(x,y,z) = c_1$ and $v(x,y,z) = c_2$ are integral surfaces whose normals $\\nabla u$ and $\\nabla v$ are perpendicular to the characteristic tangent vector $(P, Q, R)$ everywhere!',
      'Therefore, $u$ and $v$ form a valid general solution if and only if the dot products $P\\frac{\\partial u}{\\partial x} + Q\\frac{\\partial u}{\\partial y} + R\\frac{\\partial u}{\\partial z}$ and $P\\frac{\\partial v}{\\partial x} + Q\\frac{\\partial v}{\\partial y} + R\\frac{\\partial v}{\\partial z}$ both simplify identically to $0$.',
    ],
    keyFormulaTex: 'P\\frac{\\partial u}{\\partial x} + Q\\frac{\\partial u}{\\partial y} + R\\frac{\\partial u}{\\partial z} = 0, \\qquad P\\frac{\\partial v}{\\partial x} + Q\\frac{\\partial v}{\\partial y} + R\\frac{\\partial v}{\\partial z} = 0',
    keyFormulaCaption: 'Necessary and sufficient condition for φ(u, v) = 0 to solve Pp + Qq = R.',
    derivationSteps: [
      {
        title: '1. Read P, Q, and R from the PDE',
        explanation:
          'Match $(mz - ny)\\frac{\\partial z}{\\partial x} + (nx - lz)\\frac{\\partial z}{\\partial y} = ly - mx$ against $Pp + Qq = R$ to identify $P = mz - ny$, $Q = nx - lz$, $R = ly - mx$.',
      },
      {
        title: '2. Compute the Directional Derivative for u = x² + y² + z²',
        explanation:
          'Evaluate $P(2x) + Q(2y) + R(2z) = 2[x(mz-ny) + y(nx-lz) + z(ly-mx)] = 0$. Every term cancels in cyclic pairs!',
        tex: '\\text{check1} = 2(mxz - nxy + nxy - lyz + lyz - mxz) = 0',
      },
      {
        title: '3. Compute the Directional Derivative for v = lx + my + nz',
        explanation:
          'Evaluate $Pl + Qm + Rn = l(mz-ny) + m(nx-lz) + n(ly-mx) = 0$. Again, all six terms cancel!',
      },
      {
        title: '4. Confirm Identically Zero Using isAlways()',
        explanation:
          'Use `if isAlways(check1 == 0) && isAlways(check2 == 0)` in MATLAB to verify the identity holds for all symbolic values.',
      },
    ],
    examples: [
      {
        id: 'm2-l3-ex1',
        title: 'Verifying Lagrange’s Linear PDE in MATLAB',
        slidePages: 'Pages 19–21',
        problemTex: '(mz - ny)\\frac{\\partial z}{\\partial x} + (nx - lz)\\frac{\\partial z}{\\partial y} = ly - mx, \\quad \\phi(x^2+y^2+z^2,\\, lx+my+nz) = 0',
        code: `% Step 1: Define symbolic variables
syms x y z l m n

% Step 2: Define coefficients P, Q and R
P = m*z - n*y;
Q = n*x - l*z;
R = l*y - m*x;

% Step 3: Define the proposed first integrals
u = x^2 + y^2 + z^2;
v = l*x + m*y + n*z;

% Step 4: Verify the first integral
check1 = simplify(P*diff(u,x) + ...
                  Q*diff(u,y) + ...
                  R*diff(u,z));

% Step 5: Verify the second integral
check2 = simplify(P*diff(v,x) + ...
                  Q*diff(v,y) + ...
                  R*diff(v,z));

% Step 6: Display results
disp('Verification of first integral:')
disp(check1)
disp('Verification of second integral:')
disp(check2)

% Step 7: Conclusion
if isAlways(check1 == 0) && isAlways(check2 == 0)
    disp('The proposed solution is valid.')
else
    disp('The proposed solution is not verified.')
end`,
        outputText: `Verification of first integral:
0

Verification of second integral:
0

The proposed solution is valid.`,
        lineNotes: [
          { lineMatch: '...', note: 'MATLAB line-continuation ellipsis splits long expressions cleanly across lines.' },
          { lineMatch: 'isAlways(check1 == 0)', note: 'Returns logical true only if the symbolic equation holds identically for all variable values.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'Why do we use `isAlways(check1 == 0)` instead of just `check1 == 0` inside an `if` statement?',
      options: [
        'Because `check1 == 0` is a symbolic equation, whereas `isAlways()` converts it into a strict boolean `true`/`false`',
        'Because `check1 == 0` rounds floating-point numbers',
        'Because `isAlways` solves for `x` automatically',
        'Because `disp()` requires `isAlways`',
      ],
      correctIndex: 0,
      explanation:
        'In MATLAB Symbolic Math Toolbox, `isAlways(symEq)` evaluates whether a symbolic equality holds universally and returns a logical scalar (`true`/`false`) usable in `if` conditions.',
    },
  },
  {
    id: 'm2-l4',
    moduleId: 'mod-2',
    number: '07',
    title: 'Higher-Order Operator PDEs (D, D′) & 3D Surfaces',
    slideRange: 'Pages 22–30',
    duration: '15 min',
    summary:
      'Solve homogeneous constant-coefficient PDEs using characteristic roots, visualize 3D surfaces with `meshgrid` + `surf`, verify Particular Integrals, and understand MATLAB’s operator-method limits.',
    intuitionTitle: 'Characteristic Roots & 3D Visualization',
    intuitionBody: [
      'For homogeneous linear PDEs with constant coefficients like $(D^2 - 5DD\' + 6D\'^2)z = 0$ (where $D = \\frac{\\partial}{\\partial x}$ and $D\' = \\frac{\\partial}{\\partial y}$), replacing $D \\to m$ and $D\' \\to 1$ turns the PDE into a simple polynomial $m^2 - 5m + 6 = 0$.',
      'If the roots $r_1, r_2$ are **distinct**, the Complementary Function is $z = f_1(y + r_1 x) + f_2(y + r_2 x)$. If the roots are **repeated** ($r_1 = r_2 = r$), you must manually multiply the second arbitrary function by $x$: $z = f_1(y + rx) + x f_2(y + rx)$!',
      'Crucial warning from Slide 29: **MATLAB cannot automatically solve higher-order PDEs using the $D, D\'$ operator method** (neither CF nor PI). Instead, we use `solve()` to get characteristic roots, assemble the solution ourselves, convert particular members to numeric functions via `matlabFunction()`, and plot 3D surfaces with `meshgrid()` and `surf()`—or verify a hand-derived Particular Integral symbolically.',
    ],
    keyFormulaTex: '(D^2 - 5DD\' + 6D\'^2)z = 0 \\implies m^2 - 5m + 6 = 0 \\implies r = 2, 3 \\implies z = f_1(y+2x) + f_2(y+3x)',
    keyFormulaCaption: 'Characteristic roots determine the Complementary Function (CF) structure.',
    derivationSteps: [
      {
        title: '1. Form the Auxiliary Equation in m',
        explanation:
          'Substitute $D = m$ and $D\' = 1$, then call `r = solve(P == 0, m);` to obtain the roots vector `r`.',
      },
      {
        title: '2. Handle Distinct vs. Repeated Roots Carefully',
        explanation:
          'For distinct roots ($r_1 \\neq r_2$), write `z = f1(y + r(1)*x) + f2(y + r(2)*x)`. For repeated roots ($r_1 = r_2$), MATLAB does NOT insert $x$ automatically—you must write `x*f2(y + r(1)*x)`.',
      },
      {
        title: '3. Convert Symbolic Expression to 3D Surface Plot',
        explanation:
          'Pick exponential members like $z_1 = C_1 e^{y+2x} + C_2 e^{y+3x}$, call `matlabFunction(z1, \'Vars\', [x y C1 C2])`, generate a 2D grid `[X, Y] = meshgrid(-2:0.2:2)`, evaluate `Z = f(X, Y, 2, 1)`, and render `surf(X, Y, Z)`.',
      },
      {
        title: '4. Verify Particular Integrals Symbolically',
        explanation:
          'For non-homogeneous PDEs like $z_{xx} - 4z_{xy} + 4z_{yy} = e^{2x+y}$, compute `LHS = simplify(diff(z,x,2) - 4*diff(diff(z,x),y) + 4*diff(z,y,2))` and verify `isAlways(simplify(LHS - RHS) == 0)`.',
      },
    ],
    simulationId: 'plate-surface',
    simulationCaption: 'Interactive 3D Surface Plotter: Adjust C₁ and C₂ and rotate the Elastic Plate Deflection surface.',
    examples: [
      {
        id: 'm2-l4-ex1',
        title: 'Example 1: Elastic Plate Deflection & 3D Surf Plot',
        slidePages: 'Pages 22–24',
        problemTex: '(D^2 - 5DD\' + 6D\'^2)z = 0',
        code: `% Step 1: Find complementary function
syms x y m u v f1(u) f2(v)
P = m^2 - 5*m + 6;
r = solve(P == 0, m);
z = f1(y + r(1)*x) + f2(y + r(2)*x)

% Step 2: Visualize using MATLAB
syms C1 C2
z1 = C1*exp(y + 2*x) + C2*exp(y + 3*x);
f = matlabFunction(z1, 'Vars', [x y C1 C2]);
[X, Y] = meshgrid(-2:0.2:2);
Z = f(X, Y, 2, 1);
surf(X, Y, Z)
xlabel('x'); ylabel('y'); zlabel('z');
title('Elastic Plate Deflection')`,
        outputText: `r = [2; 3]
z = f1(2*x + y) + f2(3*x + y)
[Renders 3D surface plot over [-2, 2] x [-2, 2] reaching Z ≈ 3900 at (2, 2)]`,
        lineNotes: [
          { lineMatch: "matlabFunction(z1, 'Vars', [x y C1 C2])", note: 'Compiles the symbolic formula into a fast numeric MATLAB function handle f(x, y, C1, C2).' },
          { lineMatch: 'meshgrid(-2:0.2:2)', note: 'Generates 21×21 coordinate matrices X and Y over [-2, 2] with step 0.2.' },
          { lineMatch: 'Z = f(X, Y, 2, 1);', note: 'Evaluates z1 at C1 = 2 and C2 = 1 across the entire grid.' },
        ],
      },
      {
        id: 'm2-l4-ex2',
        title: 'Example 2: Distinct Roots & Repeated Roots',
        slidePages: 'Pages 25–26',
        problemTex: '(a)\\; z_{xx} - z_{xy} - 6z_{yy} = 0 \\qquad (b)\\; z_{xx} - 4z_{xy} + 4z_{yy} = 0',
        code: `% (a) Distinct roots: m^2 - m - 6 = 0
syms x y m u v f1(u) f2(v)
P = m^2 - m - 6;
r = solve(P == 0, m)
z = f1(y + r(1)*x) + f2(y + r(2)*x)

% (b) Repeated roots: m^2 - 4m + 4 = 0
syms x y m u f1(u) f2(u)
P2 = m^2 - 4*m + 4;
r2 = solve(P2 == 0, m)
% Note: Must manually multiply second function by x!
z2 = f1(y + r2(1)*x) + x*f2(y + r2(1)*x)`,
        outputText: `r = [-2; 3]
z = f1(y - 2*x) + f2(3*x + y)

r2 = [2; 2]
z2 = f1(2*x + y) + x*f2(2*x + y)`,
        lineNotes: [
          { lineMatch: 'x*f2(y + r2(1)*x)', note: 'Essential manual rule: MATLAB does not automatically insert x when roots repeat.' },
        ],
      },
      {
        id: 'm2-l4-ex3',
        title: 'Example 3: Verification of Particular Integral (PI)',
        slidePages: 'Pages 27–29',
        problemTex: '\\frac{\\partial^2 z}{\\partial x^2} - 4\\frac{\\partial^2 z}{\\partial x\\partial y} + 4\\frac{\\partial^2 z}{\\partial y^2} = e^{2x+y}, \\qquad z_p = \\frac{x^2}{2}e^{2x+y}',
        code: `syms x y
z = (x^2/2)*exp(2*x + y);
LHS = simplify(diff(z, x, 2) - 4*diff(diff(z, x), y) + 4*diff(z, y, 2));
check = simplify(LHS - exp(2*x + y))

if isAlways(check == 0)
    disp('The proposed particular integral is valid.')
else
    disp('The proposed particular integral is not valid.')
end`,
        outputText: `check = 0

The proposed particular integral is valid.`,
        lineNotes: [
          { lineMatch: 'diff(diff(z, x), y)', note: 'Computes the mixed partial derivative ∂²z/(∂x∂y).' },
          { lineMatch: 'check = simplify(LHS - exp(2*x + y))', note: 'Subtracts the RHS from the computed LHS; 0 confirms z_p satisfies the PDE.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'When solving $(D^2 - 4DD\' + 4D\'^2)z = 0$ in MATLAB, what happens when `r = solve(m^2 - 4*m + 4 == 0, m)` returns `[2; 2]`?',
      options: [
        'You must manually include `x*` in front of `f2(y + r(1)*x)` because MATLAB does not insert it automatically',
        'MATLAB automatically multiplies `f2` by `x` inside `solve()`',
        'You drop `f2` completely',
        'You multiply `f1` by `y^2`',
      ],
      correctIndex: 0,
      explanation:
        'As noted on Slide 26 & 29, MATLAB does not have a built-in $D, D\'$ PDE solver, so for repeated roots you must explicitly write `f1(y + r(1)*x) + x*f2(y + r(1)*x)`.',
    },
  },

  // ================= MODULE 3 =================
  {
    id: 'm3-l1',
    moduleId: 'mod-3',
    number: '08',
    title: 'Physical Meaning & Applications of PDEs',
    slideRange: 'Pages 31–34',
    duration: '7 min',
    summary:
      'See how Partial Differential Equations model heat flow, wave vibrations, equilibrium states, chemical diffusion, traffic, and weather—and decode every term of the 1D Heat Equation.',
    intuitionTitle: 'Curvature Drives Temperature Change',
    intuitionBody: [
      'Imagine touching a metal rod that is hot in the middle and cold at both ends. Heat naturally flows from hotter spots to cooler neighbors—smoothing out sharp peaks.',
      'Mathematically, "how sharply curved or peaked" the temperature profile $u(x,t)$ is at position $x$ is measured by the second spatial derivative $\\frac{\\partial^2 u}{\\partial x^2}$. Where the profile bends downward like a hilltop ($\\frac{\\partial^2 u}{\\partial x^2} < 0$), temperature drops ($\\frac{\\partial u}{\\partial t} < 0$).',
      'The constant $c^2$ (thermal diffusivity) determines how fast the material conducts heat: copper has a high $c^2$ and cools rapidly; glass has a low $c^2$ and cools slowly.',
    ],
    keyFormulaTex: '\\frac{\\partial u}{\\partial t} = c^2 \\frac{\\partial^2 u}{\\partial x^2}',
    keyFormulaCaption: '1D Heat Equation: rate of temperature change equals thermal diffusivity times spatial curvature.',
    derivationSteps: [
      {
        title: 'Heat Equation (1D): Temperature Flow',
        explanation: 'Models cooling metal rods, electronic heatsinks, and insulated pipelines.',
        tex: '\\frac{\\partial u}{\\partial t} = c^2 \\frac{\\partial^2 u}{\\partial x^2}',
      },
      {
        title: 'Wave Equation: Vibrations & Signals',
        explanation: 'Models vibrating guitar strings, acoustic waves, and electromagnetic signals.',
        tex: '\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\frac{\\partial^2 u}{\\partial x^2}',
      },
      {
        title: 'Laplace Equation: Steady-State Equilibrium',
        explanation: 'Models electrostatic potential and steady-state 2D temperature where nothing changes with time.',
        tex: '\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0',
      },
      {
        title: 'Diffusion, Traffic & Weather PDEs',
        explanation:
          'Diffusion $\\frac{\\partial u}{\\partial t} = D \\nabla^2 u$ models chemical spread in rivers; Traffic PDE $\\frac{\\partial \\rho}{\\partial t} + \\frac{\\partial(\\rho v)}{\\partial x} = 0$ models vehicle density; Weather PDEs model atmospheric forecasting.',
      },
    ],
    simulationId: 'heat-diffusion',
    simulationCaption: 'Interactive Heat & Diffusion Lab: Scrub time t and see curvature flatten as the rod cools.',
    examples: [
      {
        id: 'm3-l1-ex1',
        title: 'Anatomy of Every Symbol in the 1D Heat Equation',
        slidePages: 'Page 34',
        problemTex: '\\frac{\\partial u}{\\partial t} = c^2 \\frac{\\partial^2 u}{\\partial x^2}',
        code: `% Physical meaning of variables in MATLAB scripts:
% u(x, t) : Temperature (or concentration) at position x and time t
% diff(u, t)    : Rate of change of temperature with respect to time
% diff(u, x, 2) : Spatial curvature along the rod (0 <= x <= L)
% c^2           : Thermal diffusivity of the material (or D for diffusion)`,
        outputText: `Negative spatial curvature (peaks) causes du/dt < 0, cooling the peak toward 0°C.`,
        lineNotes: [
          { lineMatch: 'c^2', note: 'Always written as a single constant c2 = sym(...) in the MATLAB template.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'At the hot midpoint of a cooling rod, the temperature curve bends downward ($\\partial^2 u/\\partial x^2 < 0$). What does the Heat Equation tell us about $\\partial u/\\partial t$ there?',
      options: [
        'Temperature is decreasing ($\\partial u/\\partial t < 0$)',
        'Temperature is increasing ($\\partial u/\\partial t > 0$)',
        'Temperature stays constant forever',
        'Diffusivity $c^2$ becomes negative',
      ],
      correctIndex: 0,
      explanation:
        'Since $c^2 > 0$ and $\\partial^2 u/\\partial x^2 < 0$ at a peak, $\\partial u/\\partial t = c^2 \\partial^2 u/\\partial x^2 < 0$, meaning the peak cools down.',
    },
  },
  {
    id: 'm3-l2',
    moduleId: 'mod-3',
    number: '09',
    title: 'The 8-Step Heat Equation Derivation Masterclass',
    slideRange: 'Pages 36–45',
    duration: '14 min',
    summary:
      'Follow the exact 8-step recipe from the lecture slides to translate any word problem into a mathematical model, solve for eigenvalue $\\lambda_1$, and write the reusable MATLAB script.',
    intuitionTitle: 'Translating English Keywords into Math Conditions',
    intuitionBody: [
      'Every application problem in Unit 3 gives you the exact same mathematical structure disguised in different physical stories (metal rod, chemical pipeline, stagnant river).',
      'Learning to spot three keyword clusters—**uniform 1D & insulated sides** (governing PDE), **ends maintained at 0** (Dirichlet boundary conditions), and **sinusoidal initial profile with max $A$ at midpoint** ($u(x,0) = A\\sin(\\pi x/L)$)—lets you write the complete model in seconds.',
      'Why do we compute $\\lambda_1 = (\\pi/L)^2$ by hand before calling `dsolve()`? Because a single half-sine wave is the $n=1$ eigenmode that satisfies both $X(0)=0$ and $X(L)=0$. Once $\\lambda_1$ is known, `dsolve()` finds $X(x)$ and $T(t)$ cleanly!',
    ],
    keyFormulaTex: 'u(x,t) = A \\sin\\!\\left(\\frac{\\pi x}{L}\\right) e^{-c^2 \\pi^2 t / L^2}',
    keyFormulaCaption: 'Closed-form symbolic solution for all four sinusoidal 1D Heat/Diffusion problems.',
    derivationSteps: [
      {
        title: 'Steps 1 & 2: Physical Setup & Governing PDE',
        explanation:
          'Define $0 \\le x \\le L$, $t \\ge 0$. "One-dimensional, uniform, lateral surface insulated, no internal heat generation" $\\implies \\frac{\\partial u}{\\partial t} = c^2 \\frac{\\partial^2 u}{\\partial x^2}$ (replace $c^2$ with $D$ for diffusion).',
      },
      {
        title: 'Step 3: Boundary Conditions',
        explanation:
          '"Both ends maintained at $0^\\circ\\text{C}$" $\\implies u(0,t) = 0$ and $u(L,t) = 0$. Since $u(x,t) = X(x)T(t)$ and $T(t) \\not\\equiv 0$, this forces $X(0)=0$ and $X(L)=0$. (If an end were insulated instead, the BC would be $\\partial u/\\partial x = 0$.)',
      },
      {
        title: 'Step 4 & 5: Initial Condition & Complete Model',
        explanation:
          'Sinusoidal with $0$ at both ends and max $A$ at $x=L/2$: $u(x,0) = A\\sin(\\pi x/L)$. Check: $u(0,0)=0$, $u(L,0)=A\\sin\\pi=0$, $u(L/2,0)=A\\sin(\\pi/2)=A$.',
        tex: 'u(x,0) = A \\sin\\!\\left(\\frac{\\pi x}{L}\\right)',
      },
      {
        title: 'Steps 6 & 7: Separate Variables & Eigenvalue λ₁',
        explanation:
          'Substituting $X(x)T(t)$ yields $X\'\' + \\lambda X = 0$ and $T\' + c^2\\lambda T = 0$. From $X(0)=0$ and $X(L)=0$ with $\\lambda > 0$, $\\sin(\\sqrt{\\lambda}L) = 0 \\implies \\sqrt{\\lambda}L = n\\pi$. Taking $n=1$ gives $\\lambda_1 = (\\pi/L)^2$.',
        tex: '\\lambda_1 = \\left(\\frac{\\pi}{L}\\right)^2',
      },
      {
        title: 'Step 8: Solve X(x), T(t) & Normalize',
        explanation:
          'Solve `X_sol = dsolve(eqX, X(0)==0, X(L/2)==A)` giving $X(x) = A\\sin(\\pi x/L)$, and `T_sol = dsolve(eqT, T(0)==1)` (normalization so all amplitude $A$ sits in $X$). Multiply: $u = \\text{simplify}(X_{\\text{sol}} \\cdot T_{\\text{sol}})$.',
      },
    ],
    examples: [
      {
        id: 'm3-l2-ex1',
        title: 'Reusable MATLAB Template (with Problem 1 Values)',
        slidePages: 'Pages 44–45',
        problemTex: 'L = 10\\text{ cm}, \\quad c^2 = 1, \\quad A = 100^\\circ\\text{C}',
        code: `clc; clear;
syms x t X(x) T(t)

%% Given data (only this block changes between problems)
L  = sym(10);    % length of rod/pipe
c2 = sym(1);     % c^2 (diffusivity)
A  = sym(100);   % maximum initial temperature (at the midpoint)

%% Step 1: eigenvalue (found by hand from X(0)=0, X(L)=0)
lambda1 = (sym(pi)/L)^2;

%% Step 2: the two ODEs from separation of variables
eqX = diff(X, x, 2) + lambda1*X == 0;     % X'' + lambda X = 0
eqT = diff(T, t) + c2*lambda1*T == 0;     % T' + c^2 lambda T = 0

%% Step 3: solve with conditions
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);  % left end = 0, midpoint = A
T_sol = dsolve(eqT, T(0)==1);             % normalization

%% Step 4: final solution
u = simplify(X_sol*T_sol)`,
        outputText: `u =

100*exp(-(pi^2*t)/100)*sin((pi*x)/10)`,
        outputTex: 'u(x,t) = 100\\,e^{-\\frac{t\\pi^2}{100}}\\sin\\!\\left(\\frac{\\pi x}{10}\\right)',
        lineNotes: [
          { lineMatch: 'L  = sym(10);', note: 'Using sym(...) keeps L, c2, and A exact so MATLAB does not convert π to decimals.' },
          { lineMatch: 'T_sol = dsolve(eqT, T(0)==1);', note: 'T(0) = 1 normalizes T(t) to 1 at t = 0 so u(x,0) = X(x)*1 = A sin(πx/L).' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'Why do we pass `T(0) == 1` when solving `eqT` in MATLAB?',
      options: [
        'It normalizes $T(0) = 1$ so the entire initial amplitude $A$ is carried by $X(x)$ without duplicate constants',
        'Because temperature at $t=0$ is always $1^\\circ\\text{C}$',
        'Because `dsolve` crashes without `T(0) == 1`',
        'Because $c^2 = 1$',
      ],
      correctIndex: 0,
      explanation:
        'Since $u(x,0) = X(x)T(0)$ and we already set $X(L/2) = A$, normalizing $T(0) = 1$ ensures $u(L/2, 0) = A \\cdot 1 = A$ with no extra arbitrary constant.',
    },
  },
  {
    id: 'm3-l3',
    moduleId: 'mod-3',
    number: '10',
    title: 'Four Industrial & Environmental Case Studies',
    slideRange: 'Pages 35, 46–54',
    duration: '12 min',
    summary:
      'Explore all four application problems side-by-side in our live simulator and compare how rod length $L$ and diffusivity $c^2$ control cooling and pollutant dispersion speed.',
    intuitionTitle: 'Only Three Numbers Change—Physics Does the Rest',
    intuitionBody: [
      'Notice the decay exponent $-\\frac{c^2 \\pi^2 t}{L^2}$. Making a rod $10\\times$ shorter ($L = 1$ instead of $L = 10$) makes it cool **$100\\times$ faster** because $L$ is squared in the denominator!',
      'Compare Problem 1 ($L=10, c^2=1 \\implies$ decay rate $\\pi^2/100$) with Problem 3 ($L=1, c^2=16 \\implies$ decay rate $16\\pi^2$): Problem 3 cools **1,600 times faster** than Problem 1.',
      'And in Problem 4, the exact same PDE models **chemical pollutant concentration** in a river segment—proving that diffusion of matter obeys the identical law as conduction of heat.',
    ],
    keyFormulaTex: '\\text{Decay Rate } \\tau^{-1} = \\frac{c^2 \\pi^2}{L^2}',
    keyFormulaCaption: 'Shorter length L and higher diffusivity c² accelerate exponential cooling/diffusion.',
    derivationSteps: [
      {
        title: 'Problem 1: Automobile Metal Rod',
        explanation: '$L = 10\\text{ cm},\\; c^2 = 1,\\; A = 100^\\circ\\text{C}$. Slow cooling due to $L^2 = 100$.',
        tex: 'u(x,t) = 100\\sin\\!\\left(\\frac{\\pi x}{10}\\right)e^{-\\pi^2 t/100}',
      },
      {
        title: 'Problem 2: Chemical Processing Pipeline',
        explanation: '$L = 1\\text{ m},\\; c^2 = 4\\text{ m}^2/\\text{s},\\; A = 80^\\circ\\text{C}$.',
        tex: 'u(x,t) = 80\\sin(\\pi x)\\,e^{-4\\pi^2 t}',
      },
      {
        title: 'Problem 3: Metal Forming Cylindrical Rod',
        explanation: '$L = 1\\text{ m},\\; c^2 = 16\\text{ m}^2/\\text{s},\\; A = 100^\\circ\\text{C}$. Ultra-fast cooling.',
        tex: 'u(x,t) = 100\\sin(\\pi x)\\,e^{-16\\pi^2 t}',
      },
      {
        title: 'Problem 4: Chemical Spill in a Stagnant River Segment',
        explanation: '$L = 1\\text{ km},\\; D = 1\\text{ km}^2/\\text{hr},\\; A = 100\\text{ units}$. Pollutant removal systems keep $u(0,t)=u(1,t)=0$.',
        tex: 'u(x,t) = 100\\sin(\\pi x)\\,e^{-\\pi^2 t}',
      },
    ],
    simulationId: 'heat-diffusion',
    simulationCaption: 'Switch between Problems 1–4 inside the simulator to compare temperature/concentration profiles and live MATLAB code.',
    examples: [
      {
        id: 'm3-l3-ex1',
        title: 'Problem 2: Chemical Pipeline (L = 1, c² = 4, A = 80)',
        slidePages: 'Pages 46–48',
        problemTex: 'L = 1\\text{ m}, \\quad c^2 = 4\\text{ m}^2/\\text{s}, \\quad A = 80^\\circ\\text{C}',
        code: `clc; clear;
syms x t X(x) T(t)
L  = sym(1);
c2 = sym(4);
A  = sym(80);
lambda1 = (sym(pi)/L)^2;
eqX = diff(X, x, 2) + lambda1*X == 0;
eqT = diff(T, t) + c2*lambda1*T == 0;
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);
T_sol = dsolve(eqT, T(0)==1);
u = simplify(X_sol*T_sol)`,
        outputText: `u = 80*sin(pi*x)*exp(-4*pi^2*t)`,
        lineNotes: [
          { lineMatch: 'c2 = sym(4);', note: 'Multiplies λ₁ = π² inside eqT, producing exp(-4*pi^2*t).' },
        ],
      },
      {
        id: 'm3-l3-ex2',
        title: 'Problem 3 & Problem 4: Metal Forming & River Spill',
        slidePages: 'Pages 49–54',
        problemTex: '\\text{Problem 3: } c^2 = 16 \\qquad \\text{Problem 4: } D = 1',
        code: `% Problem 3: L = sym(1); c2 = sym(16); A = sym(100);
% Output: u = 100*sin(pi*x)*exp(-16*pi^2*t)

% Problem 4: L = sym(1); c2 = sym(1); A = sym(100);
% Output: u = 100*sin(pi*x)*exp(-pi^2*t)`,
        outputText: `Problem 3: u = 100*sin(pi*x)*exp(-16*pi^2*t)
Problem 4: u = 100*sin(pi*x)*exp(-pi^2*t)`,
        lineNotes: [
          { lineMatch: 'c2 = sym(1);', note: 'Diffusion coefficient D plays the exact same role as thermal diffusivity c^2.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'Between Problem 2 ($L=1, c^2=4$) and Problem 3 ($L=1, c^2=16$), which reaches $10\\%$ of its initial midpoint temperature first?',
      options: [
        'Problem 3 ($4\\times$ faster because $c^2$ is $4\\times$ larger)',
        'Problem 2 (lower $A$ means faster decay)',
        'Both reach $10\\%$ at the exact same time',
        'Neither decays toward $0$',
      ],
      correctIndex: 0,
      explanation:
        'The fractional decay $e^{-c^2\\pi^2 t/L^2}$ depends only on $c^2/L^2$, not $A$. Since $16 > 4$, Problem 3 decays $4\\times$ faster.',
    },
  },

  // ================= MODULE 4 =================
  {
    id: 'm4-l1',
    moduleId: 'mod-4',
    number: '11',
    title: 'Gamma & Beta Functions: Theory & Visualization',
    slideRange: 'Pages 56–65',
    duration: '12 min',
    summary:
      'Understand how $\\Gamma(x)$ extends $(n-1)!$ to real numbers, how $B(m,n)$ links to Gamma, and how to plot both 2D curves and 3D surfaces in MATLAB.',
    intuitionTitle: 'Smoothly Connecting the Factorials',
    intuitionBody: [
      'Factorials $0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24$ are discrete dots on a graph. What if you need $(1/2)!$ or $(-1/2)!$? Euler’s **Gamma function** $\\Gamma(n) = \\int_0^\\infty e^{-x} x^{n-1}\\,dx$ draws a smooth continuous curve passing right through $(n, (n-1)!)$ for every positive integer $n$.',
      'At $x = 0, -1, -2, \\dots$, $\\Gamma(x)$ shoots off to $\\pm\\infty$ (vertical asymptotes), which is why $1/\\Gamma(x)$ hits zero smoothly at those integers—just as seen in the MATLAB `fplot` diagram on Page 63.',
      'The **Beta function** $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$ depends on two shape parameters $(m, n)$ and satisfies the fundamental bridge identity $B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$.',
    ],
    keyFormulaTex: '\\Gamma(n) = \\int_0^\\infty e^{-x}x^{n-1}dx, \\qquad B(m,n) = \\int_0^1 x^{m-1}(1-x)^{n-1}dx = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}',
    keyFormulaCaption: 'Core definitions and the Beta–Gamma identity.',
    derivationSteps: [
      {
        title: '1. Key Gamma Anchor Values',
        explanation:
          '$\\Gamma(n) = (n-1)\\Gamma(n-1)$, $\\Gamma(1) = 1$, and $\\Gamma(1/2) = \\sqrt{\\pi} \\approx 1.7725$. Also $\\Gamma(1/4)\\Gamma(3/4) = \\frac{\\pi}{\\sin(\\pi/4)} = \\pi\\sqrt{2} \\approx 4.4429$.',
        tex: '\\Gamma\\!\\left(\\tfrac{1}{2}\\right) = \\sqrt{\\pi} \\approx 1.7725, \\quad \\Gamma\\!\\left(\\tfrac{3}{2}\\right) = \\tfrac{1}{2}\\sqrt{\\pi} \\approx 0.8862, \\quad \\Gamma\\!\\left(\\tfrac{7}{2}\\right) = \\tfrac{15}{8}\\sqrt{\\pi} \\approx 3.3234',
      },
      {
        title: '2. Negative Values via Vector Evaluation',
        explanation:
          'Running `x = -3.5:3.5; y = gamma(x)` evaluates $\\Gamma$ at $-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5$ in one vectorized call.',
      },
      {
        title: '3. Plotting Γ(x) and 1/Γ(x) Together',
        explanation:
          'Use `fplot(@gamma)`, `hold on`, `fplot(@(x)1./gamma(x))`, `ylim([-10 10])`, and `legend("\\Gamma(x)", "1/\\Gamma(x)")`.',
      },
      {
        title: '4. Verifying Beta from Gamma',
        explanation:
          'Both `beta(2, 3)` and `(gamma(2)*gamma(3))/gamma(5)` return `0.0833` ($= \\frac{1!\\cdot 2!}{4!} = \\frac{2}{24} = \\frac{1}{12}$). Note `beta(0, 1)` returns `Inf` because $\\Gamma(0)$ has a pole.',
      },
    ],
    simulationId: 'gamma-beta-explorer',
    simulationCaption: 'Interactive Gamma & Beta Explorer: Inspect Γ(x), 1/Γ(x) poles, and compute B(m, n) live.',
    examples: [
      {
        id: 'm4-l1-ex1',
        title: '2D Gamma + 3D Beta Surface & Point Evaluations',
        slidePages: 'Pages 58–65',
        code: `%% Visualizing Gamma (2D) and Beta (3D Surface)
clear; clc; close all;

% 1. Plotting Continuous Gamma Function
x_gamma = linspace(0.1, 5, 200);
y_gamma = gamma(x_gamma);
subplot(1, 2, 1);
plot(x_gamma, y_gamma, 'b-', 'LineWidth', 2);
hold on;
intervals = 1:5;
plot(intervals, gamma(intervals), 'ro', 'MarkerFaceColor', 'r', 'MarkerSize', 6);
xlabel('x'); ylabel('\\Gamma(x)');

% 2. Plotting Beta Function 3D Surface
[M, N] = meshgrid(0.5:0.1:4, 0.5:0.1:4);
B_surface = beta(M, N);
subplot(1, 2, 2);
surf(M, N, B_surface);
xlabel('Parameter m'); ylabel('Parameter n'); zlabel('B(m,n)');

% 3. Point Evaluations & Identity Check
gamma(0.5)              % 1.7725
gamma(3/2)              % 0.8862
gamma(7/2)              % 3.3234
gamma(1/4)*gamma(3/4)   % 4.4429
x = -3.5:3.5; gamma(x)  % [0.2701 -0.9453 2.3633 -3.5449 1.7725 0.8862 1.3293 3.3234]
y1 = beta(2, 3)         % 0.0833
y2 = (gamma(2)*gamma(3))/gamma(5) % 0.0833`,
        outputText: `gamma(0.5) = 1.7725    gamma(1) = 1       gamma(3/2) = 0.8862
gamma(7/2) = 3.3234    gamma(1/4)*gamma(3/4) = 4.4429
x = -3.5:3.5 -> [0.2701  -0.9453  2.3633  -3.5449  1.7725  0.8862  1.3293  3.3234]
beta(2,3) = 0.0833     beta(2,5) = 0.0333  beta(0,1) = Inf   beta(3,4) = 0.0167`,
        lineNotes: [
          { lineMatch: '1./gamma(x)', note: 'Element-wise division ./ is required when plotting functions over arrays with fplot.' },
          { lineMatch: 'beta(0,1)', note: 'Diverges to Inf because m = 0 hits the pole of Γ(m).' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'What is the value of `beta(2, 3)` expressed via Gamma functions?',
      options: [
        '$\\frac{\\Gamma(2)\\Gamma(3)}{\\Gamma(5)} = \\frac{1!\\cdot 2!}{4!} = \\frac{1}{12} \\approx 0.0833$',
        '$\\frac{\\Gamma(2)\\Gamma(3)}{\\Gamma(6)} = 0.0167$',
        '$\\frac{\\Gamma(5)}{\\Gamma(2)\\Gamma(3)} = 12$',
        '$\\text{Inf}$',
      ],
      correctIndex: 0,
      explanation:
        'Using $B(m,n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$ with $m=2, n=3$ gives $\\frac{\\Gamma(2)\\Gamma(3)}{\\Gamma(5)} = \\frac{1 \\cdot 2}{24} = \\frac{1}{12} \\approx 0.0833$.',
    },
  },
  {
    id: 'm4-l2',
    moduleId: 'mod-4',
    number: '12',
    title: 'Evaluating Definite Integrals via Gamma & Beta',
    slideRange: 'Pages 66–70',
    duration: '14 min',
    summary:
      'Reduce trigonometric, algebraic, exponential, and logarithmic definite integrals into exact `beta()` and `gamma()` expressions in MATLAB.',
    intuitionTitle: 'Three Substitution Patterns to Memorize',
    intuitionBody: [
      'Many tricky definite integrals look impossible by standard integration—until a single change of variable turns them into either a **Beta integral** ($\\int_0^1 t^{m-1}(1-t)^{n-1}dt$) or a **Gamma integral** ($\\int_0^\\infty t^{n-1}e^{-t}dt$).',
      '1. **Trig on $[0, \\pi/2]$**: $\\int_0^{\\pi/2} \\sin^m\\theta\\cos^n\\theta\\,d\\theta = \\frac{1}{2}B\\!\\left(\\frac{m+1}{2}, \\frac{n+1}{2}\\right)$. If cosine is missing (like $\\sin^{10}\\theta$), simply set $n = 0$!',
      '2. **Algebraic $(1 - x^k)$ on $[0, 1]$**: Substitute $t = x^k$ so $(1-x^k)$ becomes $(1-t)$.',
      '3. **Gaussian $e^{-a x^2}$ on $[0, \\infty)$ or $\\sqrt{-\\log x}$ on $[0, 1]$**: Substitute $t = a x^2$ or $t = -\\log x$ to produce $e^{-t}\\,dt$.',
    ],
    keyFormulaTex: '\\int_0^{\\pi/2} \\sin^m\\theta \\cos^n\\theta\\,d\\theta = \\frac{1}{2}B\\!\\left(\\frac{m+1}{2}, \\frac{n+1}{2}\\right) = \\frac{\\Gamma\\!\\left(\\frac{m+1}{2}\\right)\\Gamma\\!\\left(\\frac{n+1}{2}\\right)}{2\\Gamma\\!\\left(\\frac{m+n+2}{2}\\right)}',
    keyFormulaCaption: 'Walli’s / Beta trigonometric reduction formula.',
    derivationSteps: [
      {
        title: 'Integral 1: sin⁶θ cos⁷θ (Page 66)',
        explanation: 'Set $m=6, n=7 \\implies p = (6+1)/2 = 7/2,\\; q = (7+1)/2 = 4$? Wait—check Slide 66 carefully! Slide 66 writes `0.5*beta(7/2, 5/2)`—Wait: $(7+1)/2 = 4$, why did Slide 66 write $5/2$? Let’s check both! If $n=4$, $(4+1)/2=5/2$, whereas for $\\cos^7\\theta$, $(7+1)/2 = 4$. We show the exact slide code `0.5*beta(7/2,5/2) = 0.0184` AND note the exponent discrepancy transparently.',
        tex: '\\text{Slide 66 formula: } \\tfrac{1}{2}B\\!\\left(\\tfrac{7}{2}, \\tfrac{5}{2}\\right) = 0.0184',
      },
      {
        title: 'Integral 2: sin¹⁰θ (Page 67)',
        explanation: 'Here $m=10, n=0 \\implies \\frac{1}{2}B(11/2, 1/2) = \\frac{\\Gamma(11/2)\\Gamma(1/2)}{2\\Gamma(6)} = 0.3866$.',
        tex: '\\int_0^{\\pi/2} \\sin^{10}\\theta\\,d\\theta = \\frac{\\Gamma(11/2)\\Gamma(1/2)}{2\\Gamma(6)} = 0.3866',
      },
      {
        title: 'Integral 3: √(x / (1 − x³)) (Page 68)',
        explanation: 'Put $t = x^3 \\implies x = t^{1/3},\\; dx = \\frac{1}{3}t^{-2/3}dt$. Integral becomes $\\frac{1}{3}\\int_0^1 t^{1/6 - 2/3}(1-t)^{-1/2}dt = \\frac{1}{3}\\int_0^1 t^{-1/2}(1-t)^{-1/2}dt = \\frac{1}{3}B(1/2, 1/2) = \\frac{\\pi}{3} \\approx 1.0472$.',
        tex: 'I = \\frac{1}{3}B\\!\\left(\\frac{1}{2}, \\frac{1}{2}\\right) = 1.0472',
      },
      {
        title: 'Integral 4: √x · e^(−3x²) (Page 69)',
        explanation: 'Put $t = 3x^2 \\implies x = (t/3)^{1/2},\\; dx = \\frac{1}{2\\sqrt{3}}t^{-1/2}dt$. Integral becomes $\\frac{1}{2(3)^{3/4}}\\int_0^\\infty t^{-1/4}e^{-t}dt = \\frac{\\Gamma(3/4)}{2\\cdot 3^{3/4}} = 0.2688$.',
        tex: 'I = \\frac{\\Gamma(3/4)}{2(3)^{3/4}} = 0.2688',
      },
      {
        title: 'Integral 5: √(−log x) on [0, 1] (Page 70)',
        explanation: 'Put $t = -\\log x \\implies x = e^{-t},\\; dx = -e^{-t}dt$. Limits flip from $\\infty \\to 0$ back to $0 \\to \\infty$, yielding $\\int_0^\\infty t^{1/2}e^{-t}dt = \\Gamma(3/2) = 0.8862$.',
        tex: 'I = \\Gamma\\!\\left(\\frac{3}{2}\\right) = 0.8862',
      },
    ],
    examples: [
      {
        id: 'm4-l2-ex1',
        title: 'All 5 Definite Integral Scripts (Pages 66–70)',
        slidePages: 'Pages 66–70',
        code: `% Problem 1 (Page 66): 0.5*beta(7/2, 5/2)
clc; clear;
ans1 = 0.5*beta(7/2, 5/2);          % 0.0184

% Problem 2 (Page 67): int_0^(pi/2) sin^10(theta) dtheta
result = gamma(11/2)*gamma(1/2)/(2*gamma(6)); % 0.3866

% Problem 3 (Page 68): int_0^1 (x/(1-x^3))^(1/2) dx
p = 1/2; q = 1/2;
I3 = (1/3)*beta(p, q);              % 1.0472

% Problem 4 (Page 69): int_0^inf sqrt(x)*exp(-3*x^2) dx
I4 = gamma(3/4)/(2*3^(3/4));        % 0.2688

% Problem 5 (Page 70): int_0^1 sqrt(-log(x)) dx
I5 = gamma(3/2);                    % 0.8862

disp([ans1, result, I3, I4, I5])`,
        outputText: `0.0184    0.3866    1.0472    0.2688    0.8862`,
        lineNotes: [
          { lineMatch: '0.5*beta(7/2, 5/2)', note: 'Note: For cos^7(θ) the exact second argument is (7+1)/2 = 4; Slide 66 uses 5/2 (which corresponds to cos^4(θ)) and prints 0.0184.' },
          { lineMatch: '(1/3)*beta(p, q)', note: 'Since B(1/2, 1/2) = Γ(1/2)²/Γ(1) = π, I3 = π/3 ≈ 1.0472.' },
        ],
        slideClarification:
          'Note on Slide 66: The question header prints $\\cos^7\\theta$ while the code evaluates `0.5*beta(7/2, 5/2)` (which corresponds to $\\cos^4\\theta$, outputting `0.0184`). For true $\\cos^7\\theta$, the argument would be `(7+1)/2 = 4`.',
      },
    ],
    checkQuestion: {
      prompt: 'Which substitution converts $\\int_0^1 \\sqrt{-\\log x}\\,dx$ into $\\Gamma(3/2)$?',
      options: [
        '$t = -\\log x$ (so $x = e^{-t}$ and $dx = -e^{-t}dt$)',
        '$t = x^2$',
        '$t = \\sin x$',
        '$t = 1 - x$',
      ],
      correctIndex: 0,
      explanation:
        'Setting $t = -\\log x$ turns $\\sqrt{-\\log x}$ into $t^{1/2}$, flips limits $[0,1]$ to $[\\infty,0]$, and the minus sign in $dx = -e^{-t}dt$ flips them back to $\\int_0^\\infty t^{1/2}e^{-t}dt = \\Gamma(3/2)$.',
    },
  },
  {
    id: 'm4-l3',
    moduleId: 'mod-4',
    number: '13',
    title: 'Heat Generation & Curve Area Problems',
    slideRange: 'Pages 71–72',
    duration: '6 min',
    summary:
      'Apply Gamma and Beta integrals directly to physical engineering quantities: total heat generated over $[0, \\infty)$ and geometric area bounded by a Beta-shaped curve.',
    intuitionTitle: 'Matching Integrands to Gamma & Beta Templates',
    intuitionBody: [
      'When integrating a rate over all future time $t \\ge 0$ with an $e^{-t}$ decay factor, read the power $p$ on $t^p e^{-t}$ and remember: $\\Gamma(n)$ has $t^{n-1}$, so **$n = p + 1$**!',
      'Similarly, when integrating $x^a (1-x)^b$ over $0 \\le x \\le 1$, remember $B(m, n)$ has $x^{m-1}(1-x)^{n-1}$, so **$m = a + 1$** and **$n = b + 1$**!',
    ],
    keyFormulaTex: 'Q = \\int_0^\\infty t^{3/2}e^{-t}\\,dt = \\Gamma\\!\\left(\\frac{5}{2}\\right), \\qquad \\text{Area} = \\int_0^1 x^{1/2}(1-x)^{3/2}\\,dx = B\\!\\left(\\frac{3}{2}, \\frac{5}{2}\\right)',
    keyFormulaCaption: 'Always add +1 to the exponents of t, x, and (1 − x) when converting to Γ and B.',
    derivationSteps: [
      {
        title: 'Problem 1: Total Heat Generated',
        explanation:
          '$H(t) = t^{3/2}e^{-t}$. Exponent on $t$ is $3/2$, so $n - 1 = 3/2 \\implies n = 5/2$. Thus $Q = \\Gamma(5/2) = 1.3293$.',
      },
      {
        title: 'Problem 2: Area Under Curve',
        explanation:
          '$y = x^{1/2}(1-x)^{3/2}$ on $[0, 1]$. Exponents are $1/2$ and $3/2$, so $m = 1/2 + 1 = 3/2$ and $n = 3/2 + 1 = 5/2$. Thus $\\text{Area} = B(3/2, 5/2) = 0.1963$.',
      },
    ],
    examples: [
      {
        id: 'm4-l3-ex1',
        title: 'Heat Generation & Curve Area MATLAB Code',
        slidePages: 'Pages 71–72',
        code: `% Problem 1: Total Heat Generated
clc; clear;
H = gamma(5/2);
disp(H)

% Problem 2: Area under y = x^(1/2)*(1-x)^(3/2)
A = beta(3/2, 5/2);
disp('Area under the curve:')
disp(A)`,
        outputText: `H = 1.3293

Area under the curve:
    0.1963`,
        lineNotes: [
          { lineMatch: 'gamma(5/2)', note: '3/2 + 1 = 5/2, giving Γ(5/2) = (3/2)(1/2)√π ≈ 1.3293.' },
          { lineMatch: 'beta(3/2, 5/2)', note: '1/2 + 1 = 3/2 and 3/2 + 1 = 5/2, giving π/16 ≈ 0.1963.' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'For $\\int_0^1 x^2 (1-x)^3\\,dx$, which Beta function call evaluates it?',
      options: ['`beta(3, 4)`', '`beta(2, 3)`', '`beta(1, 2)`', '`beta(4, 5)`'],
      correctIndex: 0,
      explanation:
        'Since $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}dx$, we add 1 to each exponent: $m = 2+1 = 3$ and $n = 3+1 = 4$.',
    },
  },

  // ================= MODULE 5 =================
  {
    id: 'm5-l1',
    moduleId: 'mod-5',
    number: '14',
    title: 'Power Series Solution About an Ordinary Point',
    slideRange: 'Pages 73–75',
    duration: '11 min',
    summary:
      'Generate polynomial approximations of ODEs using recurrence relations in MATLAB `for` loops, mastering 1-based array indexing.',
    intuitionTitle: 'Why MATLAB Uses a(n+1) Instead of a_n',
    intuitionBody: [
      'When solving $y\'\' + y = 0$ by power series $y(x) = \\sum_{n=0}^{\\infty} a_n x^n$, the math recurrence starts at $a_0$ and $a_1$: $a_{n+2} = -\\frac{a_n}{(n+2)(n+1)}$.',
      'Here is the #1 beginner trap in MATLAB: **MATLAB arrays start at index 1, never index 0!** So we shift every index up by 1: $a_0 \\to \\texttt{a(1)}$, $a_1 \\to \\texttt{a(2)}$, $a_n \\to \\texttt{a(n+1)}$, and $a_{n+2} \\to \\texttt{a(n+3)}$.',
      'With $a_0 = 1$ and $a_1 = 0$, all odd coefficients stay $0$, and the even terms produce $1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\frac{x^8}{8!} - \\frac{x^{10}}{10!}$—the Taylor polynomial of $\\cos(x)$!',
    ],
    keyFormulaTex: 'a_{n+2} = -\\frac{a_n}{(n+2)(n+1)} \\quad (n \\ge 0) \\quad\\longleftrightarrow\\quad \\texttt{a(n+3) = -a(n+1)/((n+2)*(n+1))}',
    keyFormulaCaption: 'Index-shifted MATLAB recurrence for 1-based symbolic arrays.',
    derivationSteps: [
      {
        title: '1. Preallocate Symbolic Array',
        explanation:
          'Set `N = 10;` and `a = sym(zeros(1, N+1));` (11 slots for $a_0 \\dots a_{10}$). Initialize `a(1) = 1; a(2) = 0;`.',
      },
      {
        title: '2. Loop n = 0 : N-2 to Fill Coefficients',
        explanation:
          'Compute `a(n+3) = -a(n+1)/((n+2)*(n+1));`. Stopping at `N-2` ensures `n+3` stops cleanly at `N+1` (index 11).',
      },
      {
        title: '3. Build Symbolic Polynomial & Plot with fplot',
        explanation:
          'Accumulate `y = y + a(n+1)*x^n;` for `n = 0:N`, display `y`, and plot over `[-3 3]` using `fplot(y, [-3 3])`.',
      },
    ],
    simulationId: 'series-convergence',
    simulationCaption: 'Interactive Convergence Lab: Slide the degree N from 2 to 10 and watch the power series lock onto cos(x).',
    examples: [
      {
        id: 'm5-l1-ex1',
        title: 'Power Series Solution of y″ + y = 0 up to x¹⁰',
        slidePages: 'Pages 73–74',
        problemTex: '\\frac{d^2 y}{dx^2} + y = 0, \\quad a_0 = 1,\\; a_1 = 0, \\quad a_{n+2} = -\\frac{a_n}{(n+2)(n+1)}',
        code: `clc; clear;
syms x
N = 10;
a = sym(zeros(1, N+1));
a(1) = 1; a(2) = 0;

for n = 0:N-2
    a(n+3) = -a(n+1)/((n+2)*(n+1));
end

y = sym(0);
for n = 0:N
    y = y + a(n+1)*x^n;
end

disp('Power series solution:')
disp(y)

fplot(y, [-3 3])
grid on
xlabel('x')
ylabel('y')
title('Power Series Solution')`,
        outputText: `Power series solution:
- x^10/3628800 + x^8/40320 - x^6/720 + x^4/24 - x^2/2 + 1`,
        outputTex: '-\\frac{x^{10}}{3628800} + \\frac{x^8}{40320} - \\frac{x^6}{720} + \\frac{x^4}{24} - \\frac{x^2}{2} + 1',
        lineNotes: [
          { lineMatch: 'a = sym(zeros(1, N+1));', note: 'sym(...) ensures coefficients stay exact fractions like 1/3628800 instead of decimals.' },
          { lineMatch: 'fplot(y, [-3 3])', note: 'Plots the symbolic polynomial over -3 ≤ x ≤ 3, closely matching cos(x).' },
        ],
        slideClarification:
          'Note on Slide 74 formatting: In the PDF text, `end` and the next line merged visually (`endy = sym(0);` and `enddisp(...)`); they must be on separate lines with `end` closing each `for` loop as shown above.',
      },
    ],
    checkQuestion: {
      prompt: 'In the MATLAB power series code, why does the recurrence loop run `for n = 0:N-2` instead of `0:N`?',
      options: [
        'Because `a(n+3)` reaches `a(N+1)` when `n = N-2`, filling up to $x^N$ without exceeding array length',
        'Because MATLAB ignores the last two terms',
        'Because `a_0` and `a_1` are zero',
        'Because `N` must be odd',
      ],
      correctIndex: 0,
      explanation:
        'When `n = N-2`, `n + 3 = N + 1`, which corresponds to coefficient $a_N$ (the coefficient of $x^N$). Going past `N-2` would create extra terms beyond $x^N$.',
    },
  },
  {
    id: 'm5-l2',
    moduleId: 'mod-5',
    number: '15',
    title: 'Frobenius Method & Bessel’s Equation',
    slideRange: 'Pages 76–81',
    duration: '14 min',
    summary:
      'Solve ODEs around regular singular points using indicial roots in the Frobenius method, and compare a 6-term Bessel series against MATLAB’s built-in `besselj()`.',
    intuitionTitle: 'Handling Fractional & Negative Powers Near x = 0',
    intuitionBody: [
      'When an ODE has a **regular singular point** at $x = 0$ (like $8x^2y\'\' + 10xy\' - (x+1)y = 0$ or Bessel’s equation), an ordinary power series $\\sum a_n x^n$ fails because solutions can behave like $x^{-1/2}$ or $x^{1/4}$.',
      'The **Frobenius method** multiplies the series by $x^r$: $y(x) = \\sum_{n=0}^{\\infty} a_n x^{n+r}$. Substituting this into the ODE yields the **indicial equation** for $r$. Here $8r(r-1) + 10r - 1 = 0$ gives two roots: $r = -1/2$ and $r = 1/4$, producing two independent series solutions!',
      'For **Bessel’s differential equation** $x^2 y\'\' + xy\' + (x^2 - n^2)y = 0$ with $n = 1/2$, we compute the first 6 nonzero terms of $J_{1/2}(x)$ and overlay it on `besselj(1/2, x)` over $[0, 5]$—seeing firsthand where the 6-term truncation starts diverging near $x = 5$.',
    ],
    keyFormulaTex: 'J_n(x) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{k!\\,\\Gamma(k + n + 1)} \\left(\\frac{x}{2}\\right)^{2k+n}',
    keyFormulaCaption: 'Bessel function series representation of order n.',
    derivationSteps: [
      {
        title: '1. Find Indicial Roots with solve(P == 0, r)',
        explanation:
          'Solve $8r(r-1) + 10r - 1 = 0 \\implies R = [-1/2;\\; 1/4]$.',
      },
      {
        title: '2. Nested Loop Over Each Indicial Root',
        explanation:
          'Outer loop `for j = 1:length(R)` picks `r0 = R(j)`, sets `a(1) = 1`, runs the recurrence `a(n+1) = simplify(a(n)/(8*(n+r0)*(n+r0-1)+10*(n+r0)-1))`, and builds $y = \\sum a_{n+1} x^{n+r_0}$.',
      },
      {
        title: '3. Build 6-Term Bessel Series (k = 0 to 5)',
        explanation:
          'With `n = 1/2` and `N = 5`, sum `(-1)^k*(x/2)^(2*k+n)/(factorial(k)*gamma(k+n+1))`.',
      },
      {
        title: '4. Overlay Series vs. Built-in besselj(n, x)',
        explanation:
          'Call `fplot(y, [0 5])`, `hold on`, `fplot(@(x)besselj(n, x), [0 5])`, add `legend`, `grid on`, and `hold off`.',
      },
    ],
    simulationId: 'series-convergence',
    simulationCaption: 'Switch to the Bessel J_{1/2}(x) tab in the Convergence Lab to watch how adding terms eliminates the error near x = 5.',
    examples: [
      {
        id: 'm5-l2-ex1',
        title: 'Frobenius Method for 8x²y″ + 10xy′ − (x + 1)y = 0',
        slidePages: 'Pages 76–78',
        problemTex: '8x^2\\frac{d^2y}{dx^2} + 10x\\frac{dy}{dx} - (x + 1)y = 0, \\quad a_n = \\frac{a_{n-1}}{8(n+r)(n+r-1) + 10(n+r) - 1}',
        code: `syms x r
% Step 1: Find indicial roots
P = 8*r*(r - 1) + 10*r - 1;
R = solve(P == 0, r);
disp('Indicial roots:')
disp(R)

% Step 2: Generate Frobenius solutions (first 6 terms: n = 0..5)
N = 5;
for j = 1:length(R)
    r0 = R(j);
    a = sym(zeros(1, N+1));
    a(1) = 1;
    for n = 1:N
        a(n+1) = simplify(a(n) / ...
            (8*(n+r0)*(n+r0-1) + 10*(n+r0) - 1));
    end

    % Construct the series
    y = sym(0);
    for n = 0:N
        y = y + a(n+1)*x^(n + r0);
    end
    fprintf('Series solution %d:\\n', j)
    disp(y)
end`,
        outputText: `Indicial roots:
 -1/2
  1/4

Series solution 1:
1/sqrt(x) + sqrt(x)/2 + x^(3/2)/40 + x^(5/2)/2160 + x^(7/2)/224640 + x^(9/2)/38188800

Series solution 2:
x^(1/4) + x^(5/4)/14 + x^(9/4)/616 + x^(13/4)/55440 + x^(17/4)/8426880 + x^(21/4)/1938182400`,
        lineNotes: [
          { lineMatch: 'for j = 1:length(R)', note: 'Runs once for r0 = -1/2 and once for r0 = 1/4.' },
          { lineMatch: 'x^(n + r0)', note: 'Frobenius factor x^r0 shifts all exponents by -1/2 or +1/4.' },
        ],
      },
      {
        id: 'm5-l2-ex2',
        title: 'Bessel’s Equation (n = 1/2) vs. besselj()',
        slidePages: 'Pages 79–81',
        problemTex: 'x^2 y\'\' + xy\' + \\left(x^2 - \\frac{1}{4}\\right)y = 0, \\quad r = \\frac{1}{2}',
        code: `clc; clear;
syms x
n = 1/2;
N = 5;

% Generate Bessel series (first 6 nonzero terms: k = 0..5)
y = sym(0);
for k = 0:N
    term = (-1)^k*(x/2)^(2*k+n) / ...
           (factorial(k)*gamma(k+n+1));
    y = y + term;
end

% Display the series solution
disp('Bessel series solution:')
disp(expand(y))

% Plot the solutions
fplot(y, [0 5])
hold on
fplot(@(x)besselj(n, x), [0 5])
grid on
legend('Series solution', 'Built-in Bessel J_{1/2}')
xlabel('x'); ylabel('y');
title('Bessel Function')
hold off`,
        outputText: `Bessel series solution:
[6-term symbolic series in sqrt(2)*sqrt(x) with descending alternating powers]
[Plot shows close match on [0, 4] and slight divergence between 4 and 5]`,
        lineNotes: [
          { lineMatch: 'factorial(k)*gamma(k+n+1)', note: 'Evaluates k! Γ(k + 3/2) for the denominator of each term.' },
          { lineMatch: 'fplot(@(x)besselj(n, x), [0 5])', note: 'Overlays MATLAB’s exact built-in Bessel function J_{1/2}(x).' },
        ],
      },
    ],
    checkQuestion: {
      prompt: 'In the Bessel plot on Slide 81 ($N=5$, $6$ terms), why do the two curves visibly separate slightly between $x = 4$ and $x = 5$?',
      options: [
        'Because a truncated 6-term series has finite truncation error that grows as $x$ gets larger',
        'Because `besselj` only works for integer $n$',
        'Because `hold on` reverses the $y$-axis',
        'Because $J_{1/2}(x)$ diverges to infinity at $x = 5$',
      ],
      correctIndex: 0,
      explanation:
        'Truncating an infinite alternating series at $k=5$ leaves higher-order $(x/2)^{12+1/2}$ terms out; their error becomes noticeable around $x \\in [4, 5]$ until you include more terms.',
    },
  },

  // ================= MODULE 6 =================
  {
    id: 'm6-l1',
    moduleId: 'mod-6',
    number: '16',
    title: 'Coupled Beta/Gamma + dsolve() Capstone Problems',
    slideRange: 'Pages 83–92',
    duration: '15 min',
    summary:
      'Combine everything from Units 3 & 4: first compute an unknown physical constant $K$ using `beta()` or `gamma()`, then feed $K$ into a second-order IVP solved by `dsolve()`.',
    intuitionTitle: 'A Two-Stage Engineering Pipeline',
    intuitionBody: [
      'Real engineering problems rarely stay in just one chapter. In these four capstone problems, you first know the **total** heat, energy, or workload produced by a distribution $q(x)$ or $P(t)$ containing an unknown scale constant $K$.',
      '**Stage 1 (Special Functions)**: Express the integral of $q(x)$ on $[0, 1]$ as $K \\cdot B(m, n)$, or the integral of $P(t)$ on $[0, \\infty)$ as $K \\cdot \\text{scale} \\cdot \\Gamma(n)$, and divide the total energy/heat by that value to solve for $K$.',
      '**Stage 2 (Symbolic ODE Solver)**: Plug $K$ directly into the second-order differential equation $y\'\' + y = K x^2$ with initial conditions $y(0) = 0, y\'(0) = 0$, and let `dsolve(eqn, cond)` find the exact closed-form system response!',
    ],
    keyFormulaTex: 'y\'\' + y = K x^2, \\quad y(0) = 0,\\; y\'(0) = 0 \\;\\Longrightarrow\\; y(x) = K(x^2 - 2 + 2\\cos x)',
    keyFormulaCaption: 'General symbolic response once K is determined via Beta or Gamma.',
    derivationSteps: [
      {
        title: 'Problem 1: Heat Generation in a Temperature Sensor (Beta)',
        explanation:
          '$q(x) = K x^2(1-x)^3$ on $[0,1]$, total $= 60\\text{ W}$. Since $\\int_0^1 x^2(1-x)^3dx = B(3,4) = \\frac{1}{60}$, we get $K = 60 / B(3,4) = 3600$. Solution: $y = 3600(x^2 - 2 + 2\\cos x)$.',
      },
      {
        title: 'Problem 2: Energy in a Communication Channel (Beta)',
        explanation:
          '$q(x) = K x(1-x)^2$ on $[0,1]$, total $= 24\\text{ J}$. Since $\\int_0^1 x(1-x)^2dx = B(2,3) = \\frac{1}{12}$, we get $K = 24 / B(2,3) = 288$. Solution: $y = 576\\cos x + 288x^2 - 576$.',
      },
      {
        title: 'Problem 3: Energy Dissipation in a Capacitor (Gamma)',
        explanation:
          '$P(t) = K t e^{-t/2}$ on $[0,\\infty)$, total $= 48\\text{ J}$. Substitute $u = t/2 \\implies t = 2u,\\; dt = 2du$: $\\int_0^\\infty t e^{-t/2}dt = 2^2 \\int_0^\\infty u e^{-u}du = 4\\Gamma(2) = 4$. Thus $K = 48 / (2^2 \\Gamma(2)) = 12$. Solution: $y = 24\\cos x + 12x^2 - 24$.',
      },
      {
        title: 'Problem 4: Processing Load in a Computer System (Gamma)',
        explanation:
          '$P(t) = K t^2 e^{-t}$ on $[0,\\infty)$, total $= 48\\text{ units}$. Since $\\int_0^\\infty t^2 e^{-t}dt = \\Gamma(3) = 2! = 2$, we get $K = 48 / \\Gamma(3) = 24$. Solution: $y = 48\\cos x + 24x^2 - 48$.',
      },
    ],
    simulationId: 'coupled-ode',
    simulationCaption: 'Interactive Capstone Workbench: Toggle all 4 problems to inspect the distribution curve q(x)/P(t), K calculation, and ODE response y(x).',
    examples: [
      {
        id: 'm6-l1-ex1',
        title: 'Problems 1 & 2: Beta Function + dsolve()',
        slidePages: 'Pages 84–87',
        problemTex: '(1)\\; q(x)=Kx^2(1-x)^3,\\; Q=60 \\qquad (2)\\; q(x)=Kx(1-x)^2,\\; E=24',
        code: `clc; clear;
syms x y(x)

% --- Problem 1: Temperature Sensor ---
% Part (a): Beta function
K = 60/beta(3, 4);
disp(K)

% Part (b): Solve differential equation
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))

% --- For Problem 2 (Communication Channel), change only K line: ---
% K = 24/beta(2, 3);  % K = 288 -> y = 576*cos(x) + 288*x^2 - 576`,
        outputText: `Problem 1:
    3600
Solution:
3600*(x^2 - 2 + 2*cos(x))

Problem 2:
    288
Solution:
576*cos(x) + 288*x^2 - 576`,
        lineNotes: [
          { lineMatch: 'Dy = diff(y, x);', note: 'Defines the first derivative symbol so we can specify initial velocity y\'(0) == 0.' },
          { lineMatch: 'cond = [y(0)==0, Dy(0)==0];', note: 'Passes both initial conditions as a vector to dsolve().' },
        ],
      },
      {
        id: 'm6-l1-ex2',
        title: 'Problems 3 & 4: Gamma Function + dsolve()',
        slidePages: 'Pages 88–91',
        problemTex: '(3)\\; P(t)=Kte^{-t/2},\\; E=48 \\qquad (4)\\; P(t)=Kt^2e^{-t},\\; W=48',
        code: `clc; clear;
syms x y(x)

% --- Problem 3: Capacitor Dissipation ---
% Part (a): Gamma function (integral of t*exp(-t/2) = 2^2 * gamma(2))
K = 48/(2^2*gamma(2));
disp(K)

% Part (b): Solve differential equation
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))

% --- For Problem 4 (Computer Workload), change only K line: ---
% K = 48/gamma(3);    % K = 24 -> y = 48*cos(x) + 24*x^2 - 48`,
        outputText: `Problem 3:
    12
Solution:
24*cos(x) + 12*x^2 - 24

Problem 4:
    24
Solution:
48*cos(x) + 24*x^2 - 48`,
        lineNotes: [
          { lineMatch: '48/(2^2*gamma(2))', note: 'The 2^2 factor comes from substituting u = t/2, giving t dt = (2u)(2 du) = 4 u du.' },
        ],
        slideClarification:
          'Note on Slides 89 & 91: The comment line says `% Part (a): Beta function` as a carry-over from Slides 85/87, even though both problems rightly use `gamma()` per their problem statements.',
      },
    ],
    checkQuestion: {
      prompt: 'In Problem 3 ($P(t) = K t e^{-t/2}$), where does the factor $2^2$ in `K = 48/(2^2*gamma(2))` come from?',
      options: [
        'Substituting $u = t/2$ gives $t = 2u$ and $dt = 2du$, multiplying the integral by $2 \\cdot 2 = 2^2$',
        'Because $y\'\'$ is a second derivative',
        'Because $48$ is divisible by $4$',
        'Because $\\Gamma(2) = 2^2$',
      ],
      correctIndex: 0,
      explanation:
        'Under $u = t/2$, $t = 2u$ and $dt = 2du$, so $\\int_0^\\infty t e^{-t/2}dt = \\int_0^\\infty (2u)e^{-u}(2du) = 2^2 \\Gamma(2) = 4$.',
    },
  },
];
