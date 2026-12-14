export interface PenPaperStep {
  label: string;
  mathTex: string;
  note?: string;
}

export interface BlankPrompt {
  id: string;
  before: string;
  answer: string;
  acceptedAnswers?: string[];
  after: string;
  hint: string;
}

export interface ExamQuestionItem {
  id: string;
  title: string;
  slidePage: string;
  questionText: string;
  questionTex?: string;
  whatChanges: string;
  penAndPaper: PenPaperStep[];
  finalPaperAnswerTex: string;
  matlabCode: string;
  matlabOutput: string;
  blanks: BlankPrompt[];
}

export interface ExamPatternFamily {
  id: string;
  number: string;
  title: string;
  unitTag: string;
  slideRange: string;
  howToRecognize: string;
  coreIdea: string;
  sharedTemplateCode: string;
  changeableLineHints: string[];
  questions: ExamQuestionItem[];
}

export const EXAM_PATTERNS: ExamPatternFamily[] = [
  {
    id: 'pat-1',
    number: 'Pattern 01',
    title: 'Form PDE by Eliminating Constants (a, b)',
    unitTag: 'Unit 3.1',
    slideRange: 'Pages 3–6 (4 Questions)',
    howToRecognize:
      'Question says: "Form the PDE by eliminating arbitrary constants" and gives z = ... with two constants a and b.',
    coreIdea:
      'Every question uses the EXACT same 5-step script. Only line 2 (the surface z) and which equation solves for a vs b changes!',
    sharedTemplateCode: `syms x y a b p q              % ALWAYS SAME
z = <SURFACE_EQUATION>;       % <-- CHANGES
eq1 = p == diff(z, x);        % ALWAYS SAME
eq2 = q == diff(z, y);        % ALWAYS SAME
a_val = solve(eq1_or_eq2, a); % <-- CHECK WHICH EQ HAS 'a'
b_val = solve(eq2_or_eq1, b); % <-- CHECK WHICH EQ HAS 'b'
pde = subs(z, a, a_val);      % ALWAYS SAME
pde = subs(pde, b, b_val)     % ALWAYS SAME`,
    changeableLineHints: [
      'Line 2: Put the given equation for z (use * for multiplication and ^ for powers).',
      'Lines 5–6: Differentiate mentally first! Usually eq1 has a and eq2 has b—EXCEPT z = (x+a)(y+b), where eq1 has b and eq2 has a.',
    ],
    questions: [
      {
        id: 'p1-q1',
        title: 'z = (x − a)² + (y − b)²',
        slidePage: 'Page 3',
        questionText: 'Form the PDE by eliminating arbitrary constants: z = (x − a)² + (y − b)²',
        questionTex: 'z = (x - a)^2 + (y - b)^2',
        whatChanges: 'eq1 gives a, eq2 gives b.',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = (x - a)^2 + (y - b)^2 \\quad \\cdots (1)' },
          { label: 'Diff w.r.t. x', mathTex: 'p = \\frac{\\partial z}{\\partial x} = 2(x - a) \\implies x - a = \\frac{p}{2}' },
          { label: 'Diff w.r.t. y', mathTex: 'q = \\frac{\\partial z}{\\partial y} = 2(y - b) \\implies y - b = \\frac{q}{2}' },
          { label: 'Substitute in (1)', mathTex: 'z = \\left(\\frac{p}{2}\\right)^2 + \\left(\\frac{q}{2}\\right)^2 = \\frac{p^2}{4} + \\frac{q^2}{4}' },
        ],
        finalPaperAnswerTex: '4z = p^2 + q^2',
        matlabCode: `syms x y a b p q
z = (x - a)^2 + (y - b)^2;
eq1 = p == diff(z, x);
eq2 = q == diff(z, y);
a_val = solve(eq1, a);
b_val = solve(eq2, b);
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        matlabOutput: 'pde = p^2/4 + q^2/4',
        blanks: [
          { id: 'b1', before: 'z = ', answer: '(x - a)^2 + (y - b)^2', acceptedAnswers: ['(x-a)^2+(y-b)^2'], after: ';', hint: 'Write (x - a)^2 + (y - b)^2' },
          { id: 'b2', before: 'eq1 = p == ', answer: 'diff(z, x)', acceptedAnswers: ['diff(z,x)'], after: ';', hint: 'Partial derivative w.r.t. x' },
          { id: 'b3', before: 'a_val = solve(', answer: 'eq1, a', acceptedAnswers: ['eq1,a'], after: ');', hint: 'eq1 contains a' },
          { id: 'b4', before: 'b_val = solve(', answer: 'eq2, b', acceptedAnswers: ['eq2,b'], after: ');', hint: 'eq2 contains b' },
        ],
      },
      {
        id: 'p1-q2',
        title: 'z = (x + a)(y + b)',
        slidePage: 'Page 4',
        questionText: 'Form the PDE by eliminating arbitrary constants: z = (x + a)(y + b)',
        questionTex: 'z = (x + a)(y + b)',
        whatChanges: 'Watch out! eq1 = y + b (has b!), and eq2 = x + a (has a!). So solve(eq1, b) and solve(eq2, a).',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = (x + a)(y + b) \\quad \\cdots (1)' },
          { label: 'Diff w.r.t. x', mathTex: 'p = \\frac{\\partial z}{\\partial x} = y + b' },
          { label: 'Diff w.r.t. y', mathTex: 'q = \\frac{\\partial z}{\\partial y} = x + a' },
          { label: 'Substitute in (1)', mathTex: 'z = (q)(p) = pq' },
        ],
        finalPaperAnswerTex: 'z = pq',
        matlabCode: `syms x y a b p q
z = (x + a)*(y + b);
eq1 = p == diff(z, x);
eq2 = q == diff(z, y);
b_val = solve(eq1, b);
a_val = solve(eq2, a);
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        matlabOutput: 'pde = p*q',
        blanks: [
          { id: 'b1', before: 'z = ', answer: '(x + a)*(y + b)', acceptedAnswers: ['(x+a)*(y+b)'], after: ';', hint: 'Don’t forget the * between brackets!' },
          { id: 'b2', before: 'b_val = solve(', answer: 'eq1, b', acceptedAnswers: ['eq1,b'], after: ');', hint: 'dz/dx = y + b, so eq1 has b' },
          { id: 'b3', before: 'a_val = solve(', answer: 'eq2, a', acceptedAnswers: ['eq2,a'], after: ');', hint: 'dz/dy = x + a, so eq2 has a' },
          { id: 'b4', before: 'pde = subs(pde, ', answer: 'b, b_val', acceptedAnswers: ['b,b_val'], after: ')', hint: 'Substitute b with b_val' },
        ],
      },
      {
        id: 'p1-q3',
        title: 'z = ax + by + a² + b²',
        slidePage: 'Page 5',
        questionText: 'Form the PDE by eliminating arbitrary constants: z = ax + by + a² + b²',
        questionTex: 'z = ax + by + a^2 + b^2',
        whatChanges: 'eq1 gives a = p directly; eq2 gives b = q directly.',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = ax + by + a^2 + b^2 \\quad \\cdots (1)' },
          { label: 'Diff w.r.t. x & y', mathTex: 'p = a, \\qquad q = b' },
          { label: 'Substitute in (1)', mathTex: 'z = px + qy + p^2 + q^2' },
        ],
        finalPaperAnswerTex: 'z = px + qy + p^2 + q^2',
        matlabCode: `syms x y a b p q
z = a*x + b*y + a^2 + b^2;
eq1 = p == diff(z, x);
eq2 = q == diff(z, y);
a_val = solve(eq1, a);
b_val = solve(eq2, b);
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        matlabOutput: 'pde = p^2 + x*p + q^2 + y*q',
        blanks: [
          { id: 'b1', before: 'z = ', answer: 'a*x + b*y + a^2 + b^2', acceptedAnswers: ['a*x+b*y+a^2+b^2'], after: ';', hint: 'Use * between a and x, b and y' },
          { id: 'b2', before: 'a_val = solve(', answer: 'eq1, a', acceptedAnswers: ['eq1,a'], after: ');', hint: 'eq1 gives a = p' },
          { id: 'b3', before: 'b_val = solve(', answer: 'eq2, b', acceptedAnswers: ['eq2,b'], after: ');', hint: 'eq2 gives b = q' },
        ],
      },
      {
        id: 'p1-q4',
        title: 'z = ax² + by²',
        slidePage: 'Page 6',
        questionText: 'Form the PDE by eliminating arbitrary constants: z = ax² + by²',
        questionTex: 'z = ax^2 + by^2',
        whatChanges: 'z = a*x^2 + b*y^2 (Slide 6 had a copy-paste typo on line 2; this is the real code matching the output).',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = ax^2 + by^2 \\quad \\cdots (1)' },
          { label: 'Diff w.r.t. x', mathTex: 'p = 2ax \\implies a = \\frac{p}{2x}' },
          { label: 'Diff w.r.t. y', mathTex: 'q = 2by \\implies b = \\frac{q}{2y}' },
          { label: 'Substitute in (1)', mathTex: 'z = \\left(\\frac{p}{2x}\\right)x^2 + \\left(\\frac{q}{2y}\\right)y^2 = \\frac{px}{2} + \\frac{qy}{2}' },
        ],
        finalPaperAnswerTex: '2z = px + qy',
        matlabCode: `syms x y a b p q
z = a*x^2 + b*y^2;
eq1 = p == diff(z, x);
eq2 = q == diff(z, y);
a_val = solve(eq1, a);
b_val = solve(eq2, b);
pde = subs(z, a, a_val);
pde = subs(pde, b, b_val)`,
        matlabOutput: 'pde = (p*x)/2 + (q*y)/2',
        blanks: [
          { id: 'b1', before: 'z = ', answer: 'a*x^2 + b*y^2', acceptedAnswers: ['a*x^2+b*y^2'], after: ';', hint: 'Write a*x^2 + b*y^2' },
          { id: 'b2', before: 'a_val = ', answer: 'solve(eq1, a)', acceptedAnswers: ['solve(eq1,a)'], after: ';', hint: 'Isolate a from eq1' },
          { id: 'b3', before: 'pde = subs(pde, ', answer: 'b, b_val', acceptedAnswers: ['b,b_val'], after: ')', hint: 'Substitute b with b_val' },
        ],
      },
    ],
  },

  {
    id: 'pat-2',
    number: 'Pattern 02',
    title: 'Form PDE by Eliminating Arbitrary Functions f(u)',
    unitTag: 'Unit 3.1',
    slideRange: 'Pages 7–9 (3 Questions)',
    howToRecognize:
      'Question says: "Form the PDE by eliminating the arbitrary function(s)" and contains f(u) or f(x+at) + g(x−at).',
    coreIdea:
      'Replace f\'(u) with a symbol `a` (for 1 function), or replace f\'\', g\'\' with `m, n` (for 2 functions), then call eliminate([eq1, eq2], ...).',
    sharedTemplateCode: `% 1 Function f(u):
syms x y p q a; syms f(u)
u = <INNER_EXPR>;
eq1 = p == <BASE_X> + a*diff(u, x);
eq2 = q == <BASE_Y> + a*diff(u, y);
result = eliminate([eq1, eq2], a);
pde = simplify(result) == 0`,
    changeableLineHints: [
      'For z = xy + f(x²+y²), add diff(x*y, x) and diff(x*y, y). For z = f(x²+y²), there is no extra base term.',
      'For 2 functions z = f(x+at)+g(x−at), switch to 2nd order with m, n and subs [p, q] back to [diff(z,x,2), diff(z,t,2)].',
    ],
    questions: [
      {
        id: 'p2-q1',
        title: 'z = xy + f(x² + y²)',
        slidePage: 'Page 7',
        questionText: 'Form the PDE by eliminating the arbitrary function from z = xy + f(u) where u(x,y) = x² + y².',
        questionTex: 'z = xy + f(x^2 + y^2)',
        whatChanges: 'Include diff(x*y, x) and diff(x*y, y) before + a*diff(u, ...).',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = xy + f(x^2 + y^2)' },
          { label: 'Diff w.r.t. x', mathTex: 'p = y + f\'(u)\\cdot 2x \\implies p - y = 2x f\'(u)' },
          { label: 'Diff w.r.t. y', mathTex: 'q = x + f\'(u)\\cdot 2y \\implies q - x = 2y f\'(u)' },
          { label: 'Divide eqs', mathTex: '\\frac{p - y}{q - x} = \\frac{x}{y} \\implies py - y^2 = qx - x^2' },
        ],
        finalPaperAnswerTex: 'x^2 - qx - y^2 + py = 0',
        matlabCode: `syms x y p q a
syms f(u)
u = x^2 + y^2;
z = x*y + f(u);
eq1 = p == diff(x*y, x) + a*diff(u, x);
eq2 = q == diff(x*y, y) + a*diff(u, y);
result = eliminate([eq1, eq2], a);
pde = simplify(result) == 0`,
        matlabOutput: 'pde = x^2 - q*x - y^2 + p*y == 0',
        blanks: [
          { id: 'b1', before: 'u = ', answer: 'x^2 + y^2', acceptedAnswers: ['x^2+y^2'], after: ';', hint: 'Inner argument of f(u)' },
          { id: 'b2', before: 'eq1 = p == ', answer: 'diff(x*y, x) + a*diff(u, x)', acceptedAnswers: ['diff(x*y,x)+a*diff(u,x)'], after: ';', hint: 'Chain rule with a = f\'(u)' },
          { id: 'b3', before: 'result = ', answer: 'eliminate([eq1, eq2], a)', acceptedAnswers: ['eliminate([eq1,eq2],a)'], after: ';', hint: 'Eliminate symbol a' },
        ],
      },
      {
        id: 'p2-q2',
        title: 'z = f(x² + y²)',
        slidePage: 'Page 8',
        questionText: 'Form the PDE by eliminating the arbitrary function from z = f(u) where u(x,y) = x² + y².',
        questionTex: 'z = f(x^2 + y^2)',
        whatChanges: 'No xy term—just a*diff(u, x) and a*diff(u, y)!',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = f(x^2 + y^2)' },
          { label: 'Diff w.r.t. x & y', mathTex: 'p = 2x f\'(u), \\qquad q = 2y f\'(u)' },
          { label: 'Divide eqs', mathTex: '\\frac{p}{q} = \\frac{x}{y} \\implies py - qx = 0' },
        ],
        finalPaperAnswerTex: 'py - qx = 0',
        matlabCode: `syms x y p q a
syms f(u)
u = x^2 + y^2;
z = f(u);
eq1 = p == a*diff(u, x);
eq2 = q == a*diff(u, y);
result = eliminate([eq1, eq2], a);
pde = simplify(result) == 0`,
        matlabOutput: 'pde = p*y - q*x == 0',
        blanks: [
          { id: 'b1', before: 'eq1 = p == ', answer: 'a*diff(u, x)', acceptedAnswers: ['a*diff(u,x)'], after: ';', hint: 'No extra term, just a*diff(u, x)' },
          { id: 'b2', before: 'eq2 = q == ', answer: 'a*diff(u, y)', acceptedAnswers: ['a*diff(u,y)'], after: ';', hint: 'a*diff(u, y)' },
          { id: 'b3', before: 'pde = ', answer: 'simplify(result) == 0', acceptedAnswers: ['simplify(result)==0'], after: '', hint: 'Simplify result == 0' },
        ],
      },
      {
        id: 'p2-q3',
        title: 'z = f(x + at) + g(x − at)',
        slidePage: 'Page 9',
        questionText: 'Form the PDE by eliminating the arbitrary functions from z = f(x + at) + g(x − at).',
        questionTex: 'z = f(x + at) + g(x - at)',
        whatChanges: 'Two functions -> use 2nd derivatives m, n and eliminate([eq1, eq2], [m, n]).',
        penAndPaper: [
          { label: 'Given', mathTex: 'z = f(x + at) + g(x - at)' },
          { label: '2nd diff w.r.t. x', mathTex: '\\frac{\\partial^2 z}{\\partial x^2} = f\'\'(x+at) + g\'\'(x-at)' },
          { label: '2nd diff w.r.t. t', mathTex: '\\frac{\\partial^2 z}{\\partial t^2} = a^2 f\'\'(x+at) + a^2 g\'\'(x-at) = a^2\\frac{\\partial^2 z}{\\partial x^2}' },
        ],
        finalPaperAnswerTex: '\\frac{\\partial^2 z}{\\partial t^2} = a^2\\frac{\\partial^2 z}{\\partial x^2}',
        matlabCode: `syms x t a p q m n
syms z(x, t)
u = x + a*t;
v = x - a*t;
eq1 = p == m*diff(u, x)^2 + n*diff(v, x)^2;
eq2 = q == m*diff(u, t)^2 + n*diff(v, t)^2;
result = eliminate([eq1, eq2], [m, n]);
pde = subs(result, [p, q], [diff(z, x, 2), diff(z, t, 2)]);
pde = simplify(pde == 0)`,
        matlabOutput: 'diff(z(x, t), t, t) == a^2*diff(z(x, t), x, x)',
        blanks: [
          { id: 'b1', before: 'u = ', answer: 'x + a*t', acceptedAnswers: ['x+a*t'], after: ';', hint: 'First argument x + a*t' },
          { id: 'b2', before: 'result = eliminate([eq1, eq2], ', answer: '[m, n]', acceptedAnswers: ['[m,n]'], after: ');', hint: 'Eliminate both m and n' },
          { id: 'b3', before: 'pde = subs(result, [p, q], ', answer: '[diff(z, x, 2), diff(z, t, 2)]', acceptedAnswers: ['[diff(z,x,2),diff(z,t,2)]'], after: ');', hint: 'Replace p, q with 2nd derivatives of z' },
        ],
      },
    ],
  },

  {
    id: 'pat-3',
    number: 'Pattern 03',
    title: 'Separation of Variables (Symbolic PDEs)',
    unitTag: 'Unit 3.2',
    slideRange: 'Pages 11–18 (4 Questions)',
    howToRecognize:
      'Question says: "Write code for symbolic solution of PDE using Separation of Variables" and gives a PDE in u(x,y) or u(x,t) with NO boundary numbers.',
    coreIdea:
      'Write u = X(x)*Y(y) (or T(t)), split the x-terms and y-terms by dividing by X*Y, equate to ±lambda, call dsolve(), and multiply X_sol*Y_sol.',
    sharedTemplateCode: `syms x y lambda X(x) Y(y)      % Change y->t, Y->T if time PDE
u = X(x)*Y(y);
PDE = <YOUR_PDE> == 0;
LeftSide  = simplify(<X_TERMS>/(X(x)*Y(y)));
RightSide = simplify(<Y_TERMS>/(X(x)*Y(y)));
eq_X = LeftSide  == lambda;    % Check signs!
eq_Y = RightSide == -lambda;   % Opposite sign if PDE is A + B == 0
X_sol = dsolve(eq_X);
Y_sol = dsolve(eq_Y);
u_sol = simplify(X_sol*Y_sol)`,
    changeableLineHints: [
      'Sum form (A + B = 0): eq_X gets +lambda, eq_Y gets -lambda.',
      'Difference form (5u_x - 4u_t = 0): 5u_x = 4u_t, so BOTH eq_X and eq_T get +lambda!',
    ],
    questions: [
      {
        id: 'p3-q1',
        title: '3u_x + 2u_y = 0',
        slidePage: 'Pages 13–14',
        questionText: 'Write code for solution of PDE using Separation of Variables: 3u_x + 2u_y = 0',
        questionTex: '3u_x + 2u_y = 0',
        whatChanges: 'Sum form -> eq_X == lambda, eq_Y == -lambda.',
        penAndPaper: [
          { label: 'Assume', mathTex: 'u(x,y) = X(x)Y(y)' },
          { label: 'Substitute', mathTex: '3X\'Y + 2XY\' = 0 \\implies \\frac{3X\'}{X} = -\\frac{2Y\'}{Y} = \\lambda' },
          { label: 'Solve ODEs', mathTex: 'X = C_4 e^{\\lambda x / 3}, \\qquad Y = C_3 e^{-\\lambda y / 2}' },
        ],
        finalPaperAnswerTex: 'u(x,y) = C_3 C_4 e^{\\lambda(2x - 3y)/6}',
        matlabCode: `syms x y lambda X(x) Y(y)
u = X(x)*Y(y);
PDE = 3*diff(u, x) + 2*diff(u, y) == 0;
LeftSide = simplify(3*diff(u, x)/(X(x)*Y(y)));
RightSide = simplify(2*diff(u, y)/(X(x)*Y(y)));
eq_X = LeftSide == lambda;
eq_Y = RightSide == -lambda;
X_sol = dsolve(eq_X);
Y_sol = dsolve(eq_Y);
u_sol = simplify(X_sol*Y_sol)`,
        matlabOutput: 'u_sol = C3*C4*exp((lambda*(2*x - 3*y))/6)',
        blanks: [
          { id: 'b1', before: 'u = ', answer: 'X(x)*Y(y)', acceptedAnswers: ['X(x)*Y(y)'], after: ';', hint: 'Product of X(x) and Y(y)' },
          { id: 'b2', before: 'eq_X = LeftSide == ', answer: 'lambda', after: ';', hint: 'lambda' },
          { id: 'b3', before: 'eq_Y = RightSide == ', answer: '-lambda', after: ';', hint: 'Opposite sign because 3u_x + 2u_y = 0' },
          { id: 'b4', before: 'u_sol = ', answer: 'simplify(X_sol*Y_sol)', acceptedAnswers: ['simplify(X_sol*Y_sol)'], after: '', hint: 'Multiply and simplify' },
        ],
      },
      {
        id: 'p3-q2',
        title: '5u_x − 4u_t = 0',
        slidePage: 'Pages 15–16',
        questionText: 'Write code for solution of PDE using Separation of Variables: 5u_x − 4u_t = 0',
        questionTex: '5u_x - 4u_t = 0',
        whatChanges: 'Variables are x, t (not y), and because of the minus sign, BOTH eq_X and eq_T equal +lambda!',
        penAndPaper: [
          { label: 'Assume', mathTex: 'u(x,t) = X(x)T(t)' },
          { label: 'Separate', mathTex: '5X\'T = 4XT\' \\implies \\frac{5X\'}{X} = \\frac{4T\'}{T} = \\lambda' },
          { label: 'Solve ODEs', mathTex: 'X = C_3 e^{\\lambda x / 5}, \\qquad T = C_4 e^{\\lambda t / 4}' },
        ],
        finalPaperAnswerTex: 'u(x,t) = C_3 C_4 e^{\\lambda(5t + 4x)/20}',
        matlabCode: `syms x t lambda X(x) T(t)
u = X(x)*T(t);
PDE = 5*diff(u, x) - 4*diff(u, t) == 0;
LeftSide = simplify(5*diff(u, x)/(X(x)*T(t)));
RightSide = simplify(4*diff(u, t)/(X(x)*T(t)));
eq_X = LeftSide == lambda;
eq_T = RightSide == lambda;
X_sol = dsolve(eq_X);
T_sol = dsolve(eq_T);
u_sol = simplify(X_sol*T_sol)`,
        matlabOutput: 'u_sol = C3*C4*exp((lambda*(5*t + 4*x))/20)',
        blanks: [
          { id: 'b1', before: 'syms ', answer: 'x t lambda X(x) T(t)', after: '', hint: 'Use t and T(t)' },
          { id: 'b2', before: 'eq_T = RightSide == ', answer: 'lambda', after: ';', hint: 'Same sign +lambda because 5u_x = 4u_t' },
          { id: 'b3', before: 'u_sol = simplify(', answer: 'X_sol*T_sol', acceptedAnswers: ['X_sol*T_sol'], after: ')', hint: 'Multiply X_sol and T_sol' },
        ],
      },
      {
        id: 'p3-q3',
        title: 'u_xx − 2u_x + u_y = 0',
        slidePage: 'Pages 17–18',
        questionText: 'Solve using Separation of Variables: ∂²u/∂x² − 2 ∂u/∂x + ∂u/∂y = 0',
        questionTex: '\\frac{\\partial^2 u}{\\partial x^2} - 2\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial y} = 0',
        whatChanges: 'Put BOTH x-terms (diff(u,x,2) - 2*diff(u,x)) inside LeftSide!',
        penAndPaper: [
          { label: 'Separate', mathTex: '\\frac{X\'\' - 2X\'}{X} = -\\frac{Y\'}{Y} = \\lambda' },
          { label: 'Characteristic eq', mathTex: 'm^2 - 2m - \\lambda = 0 \\implies m = 1 \\pm \\sqrt{\\lambda + 1}' },
          { label: 'Combine', mathTex: 'u = C_3 e^{-\\lambda y}\\left(C_4 e^{(1+\\sqrt{\\lambda+1})x} + C_5 e^{(1-\\sqrt{\\lambda+1})x}\\right)' },
        ],
        finalPaperAnswerTex: 'u(x,y) = C_3 e^{-\\lambda y}\\left(C_4 e^{x(\\sqrt{\\lambda+1}+1)} + C_5 e^{-x(\\sqrt{\\lambda+1}-1)}\\right)',
        matlabCode: `syms x y lambda X(x) Y(y)
u = X(x)*Y(y);
PDE = diff(u, x, 2) - 2*diff(u, x) + diff(u, y) == 0;
LeftSide = simplify((diff(u, x, 2) - 2*diff(u, x))/(X(x)*Y(y)));
RightSide = simplify(diff(u, y)/(X(x)*Y(y)));
eq_X = LeftSide == lambda;
eq_Y = RightSide == -lambda;
X_sol = dsolve(eq_X);
Y_sol = dsolve(eq_Y);
u_sol = simplify(X_sol*Y_sol)`,
        matlabOutput: 'C3*exp(-lambda*y)*(C4*exp(x*((lambda + 1)^(1/2) + 1)) + C5*exp(-x*((lambda + 1)^(1/2) - 1)))',
        blanks: [
          { id: 'b1', before: 'LeftSide = simplify((', answer: 'diff(u, x, 2) - 2*diff(u, x)', acceptedAnswers: ['diff(u,x,2)-2*diff(u,x)'], after: ')/(X(x)*Y(y)));', hint: 'Group both x derivatives' },
          { id: 'b2', before: 'eq_Y = RightSide == ', answer: '-lambda', after: ';', hint: 'Opposite sign -lambda' },
        ],
      },
      {
        id: 'p3-q4',
        title: '1D Heat PDE: ∂u/∂t = k ∂²u/∂x²',
        slidePage: 'Pages 11–12',
        questionText: 'Symbolic solution of the 1D Heat Equation ∂u/∂t = k ∂²u/∂x² using Separation of Variables.',
        questionTex: '\\frac{\\partial u}{\\partial t} = k\\frac{\\partial^2 u}{\\partial x^2}',
        whatChanges: 'Uses lhs(PDE)/(k*X(x)*T(t)) and rhs(PDE)/(k*X(x)*T(t)).',
        penAndPaper: [
          { label: 'Separate', mathTex: '\\frac{T\'}{kT} = \\frac{X\'\'}{X} = -\\lambda' },
          { label: 'ODEs', mathTex: 'T\' + k\\lambda T = 0, \\qquad X\'\' + \\lambda X = 0' },
        ],
        finalPaperAnswerTex: 'u(x,t) = C_3 e^{k\\lambda t}(C_4 e^{-\\sqrt{\\lambda}x} + C_5 e^{\\sqrt{\\lambda}x})',
        matlabCode: `syms x t k lambda X(x) T(t)
u = X(x)*T(t);
PDE = diff(u, t) == k*diff(u, x, 2);
LeftSide = simplify(lhs(PDE)/(k*X(x)*T(t)));
RightSide = simplify(rhs(PDE)/(k*X(x)*T(t)));
eq_T = LeftSide == -lambda;
eq_X = RightSide == -lambda;
T_sol = dsolve(eq_T)
X_sol = dsolve(eq_X)
u_sol = simplify(X_sol*T_sol)`,
        matlabOutput: 'u_sol = C3*exp(k*lambda*t)*(C4*exp(-lambda^(1/2)*x) + C5*exp(lambda^(1/2)*x))',
        blanks: [
          { id: 'b1', before: 'PDE = diff(u, t) == ', answer: 'k*diff(u, x, 2)', acceptedAnswers: ['k*diff(u,x,2)'], after: ';', hint: 'k times 2nd derivative w.r.t. x' },
          { id: 'b2', before: 'LeftSide = simplify(lhs(PDE)/(', answer: 'k*X(x)*T(t)', acceptedAnswers: ['k*X(x)*T(t)'], after: '));', hint: 'Divide by k*X(x)*T(t)' },
        ],
      },
    ],
  },

  {
    id: 'pat-4',
    number: 'Pattern 04',
    title: 'Verification Problems (Lagrange PDE & Particular Integral)',
    unitTag: 'Unit 3.2',
    slideRange: 'Pages 19–21, 27–28 (2 Questions)',
    howToRecognize:
      'Question says: "Verify whether the given solution/particular integral satisfies the PDE... Display the results and state your conclusion."',
    coreIdea:
      'Compute the check expression, wrap in simplify(), and use `if isAlways(check == 0)` to print valid vs not valid.',
    sharedTemplateCode: `syms ...
% Define PDE / Integrals
check = simplify(...);
if isAlways(check == 0)
    disp('The proposed ... is valid.')
else
    disp('The proposed ... is not valid.')
end`,
    changeableLineHints: [
      'Lagrange PDE: check1 = P*u_x + Q*u_y + R*u_z and check2 = P*v_x + Q*v_y + R*v_z, then test BOTH with &&.',
      'PI Verification: Compute LHS of PDE using diff(z,x,2), diff(diff(z,x),y), diff(z,y,2), then check = simplify(LHS - RHS).',
    ],
    questions: [
      {
        id: 'p4-q1',
        title: 'Lagrange Linear PDE Verification',
        slidePage: 'Pages 19–21',
        questionText: 'Verify whether φ(x²+y²+z², lx+my+nz) = 0 satisfies (mz−ny)z_x + (nx−lz)z_y = ly−mx.',
        questionTex: '(mz-ny)\\frac{\\partial z}{\\partial x} + (nx-lz)\\frac{\\partial z}{\\partial y} = ly - mx',
        whatChanges: 'Define P, Q, R and two integrals u, v; check P*u_x + Q*u_y + R*u_z == 0 for both.',
        penAndPaper: [
          { label: 'Auxiliary eqs', mathTex: '\\frac{dx}{mz-ny} = \\frac{dy}{nx-lz} = \\frac{dz}{ly-mx}' },
          { label: 'Multipliers (x, y, z)', mathTex: 'x\\,dx + y\\,dy + z\\,dz = 0 \\implies u = x^2 + y^2 + z^2 = c_1' },
          { label: 'Multipliers (l, m, n)', mathTex: 'l\\,dx + m\\,dy + n\\,dz = 0 \\implies v = lx + my + nz = c_2' },
          { label: 'General solution', mathTex: '\\phi(x^2 + y^2 + z^2,\\; lx + my + nz) = 0' },
        ],
        finalPaperAnswerTex: 'P u_x + Q u_y + R u_z = 0 \\text{ and } P v_x + Q v_y + R v_z = 0',
        matlabCode: `syms x y z l m n
P = m*z - n*y;
Q = n*x - l*z;
R = l*y - m*x;
u = x^2 + y^2 + z^2;
v = l*x + m*y + n*z;
check1 = simplify(P*diff(u,x) + Q*diff(u,y) + R*diff(u,z));
check2 = simplify(P*diff(v,x) + Q*diff(v,y) + R*diff(v,z));
disp('Verification of first integral:'); disp(check1)
disp('Verification of second integral:'); disp(check2)
if isAlways(check1 == 0) && isAlways(check2 == 0)
    disp('The proposed solution is valid.')
else
    disp('The proposed solution is not verified.')
end`,
        matlabOutput: 'check1 = 0, check2 = 0 -> The proposed solution is valid.',
        blanks: [
          { id: 'b1', before: 'u = ', answer: 'x^2 + y^2 + z^2', acceptedAnswers: ['x^2+y^2+z^2'], after: ';', hint: 'First integral' },
          { id: 'b2', before: 'check1 = simplify(', answer: 'P*diff(u,x) + Q*diff(u,y) + R*diff(u,z)', acceptedAnswers: ['P*diff(u, x) + Q*diff(u, y) + R*diff(u, z)'], after: ');', hint: 'P*u_x + Q*u_y + R*u_z' },
          { id: 'b3', before: 'if ', answer: 'isAlways(check1 == 0) && isAlways(check2 == 0)', acceptedAnswers: ['isAlways(check1==0)&&isAlways(check2==0)'], after: '', hint: 'Use isAlways(...) == 0 for both' },
        ],
      },
      {
        id: 'p4-q2',
        title: 'Particular Integral Verification (e^(2x+y))',
        slidePage: 'Pages 27–28',
        questionText: 'Verify whether z_p = (x²/2)e^(2x+y) satisfies ∂²z/∂x² − 4 ∂²z/∂x∂y + 4 ∂²z/∂y² = e^(2x+y).',
        questionTex: '\\frac{\\partial^2 z}{\\partial x^2} - 4\\frac{\\partial^2 z}{\\partial x\\partial y} + 4\\frac{\\partial^2 z}{\\partial y^2} = e^{2x+y}',
        whatChanges: 'Define z = (x^2/2)*exp(2*x+y) and check simplify(LHS - exp(2*x+y)) == 0.',
        penAndPaper: [
          { label: 'Operator form', mathTex: '(D^2 - 4DD\' + 4D\'^2)z = (D - 2D\')^2 z = e^{2x+y}' },
          { label: 'Denominator test', mathTex: 'D \\to 2, D\' \\to 1 \\implies (2 - 2(1))^2 = 0 \\text{ (Case of failure)}' },
          { label: 'PI rule', mathTex: 'z_p = \\frac{x^2}{2!} e^{2x+y} = \\frac{x^2}{2} e^{2x+y}' },
        ],
        finalPaperAnswerTex: 'z_p = \\frac{x^2}{2}e^{2x+y}',
        matlabCode: `syms x y
z = (x^2/2)*exp(2*x + y);
LHS = simplify(diff(z, x, 2) - 4*diff(diff(z, x), y) + 4*diff(z, y, 2));
check = simplify(LHS - exp(2*x + y))
if isAlways(check == 0)
    disp('The proposed particular integral is valid.')
else
    disp('The proposed particular integral is not valid.')
end`,
        matlabOutput: 'check = 0 -> The proposed particular integral is valid.',
        blanks: [
          { id: 'b1', before: 'z = ', answer: '(x^2/2)*exp(2*x + y)', acceptedAnswers: ['(x^2/2)*exp(2*x+y)'], after: ';', hint: 'Proposed particular integral' },
          { id: 'b2', before: 'LHS = simplify(diff(z, x, 2) - 4*', answer: 'diff(diff(z, x), y)', acceptedAnswers: ['diff(diff(z,x),y)', 'diff(z,x,y)'], after: ' + 4*diff(z, y, 2));', hint: 'Mixed partial diff(diff(z, x), y)' },
          { id: 'b3', before: 'check = simplify(', answer: 'LHS - exp(2*x + y)', acceptedAnswers: ['LHS-exp(2*x+y)'], after: ')', hint: 'LHS minus RHS' },
        ],
      },
    ],
  },

  {
    id: 'pat-5',
    number: 'Pattern 05',
    title: 'Higher-Order PDEs via Characteristic Roots (D, D′)',
    unitTag: 'Unit 3.2',
    slideRange: 'Pages 22–26 (3 Questions)',
    howToRecognize:
      'Homogeneous 2nd-order PDE with constant coefficients: (D² + aDD′ + bD′²)z = 0 or a·z_xx + b·z_xy + c·z_yy = 0.',
    coreIdea:
      'Replace D -> m, D′ -> 1 to build P = m^2 + ...; solve(P==0, m) gives roots r. Distinct roots use f1(y+r(1)*x) + f2(y+r(2)*x); REPEATED roots MUST add x* before f2!',
    sharedTemplateCode: `syms x y m u v f1(u) f2(v)
P = m^2 + <A>*m + <B>;         % <-- CHANGES
r = solve(P == 0, m);
% Distinct roots:
z = f1(y + r(1)*x) + f2(y + r(2)*x)
% Repeated roots (r(1) == r(2)):
z = f1(y + r(1)*x) + x*f2(y + r(1)*x)`,
    changeableLineHints: [
      'Only P = m^2 ... changes for the CF.',
      'For Elastic Plate (Page 22), also add the 3D surf(X,Y,Z) visualization block.',
      'For Repeated Roots (Page 26), watch out: you MUST type x*f2(y + r(1)*x).',
    ],
    questions: [
      {
        id: 'p5-q1',
        title: 'Elastic Plate (D² − 5DD′ + 6D′²)z = 0 + 3D Plot',
        slidePage: 'Pages 22–24',
        questionText: 'The deflection of a thin elastic plate is modeled by (D² − 5DD′ + 6D′²)z = 0. Determine CF and visualize in MATLAB.',
        questionTex: '(D^2 - 5DD\' + 6D\'^2)z = 0',
        whatChanges: 'P = m^2 - 5*m + 6, plus matlabFunction + meshgrid(-2:0.2:2) + surf(X,Y,Z).',
        penAndPaper: [
          { label: 'Auxiliary eq', mathTex: 'm^2 - 5m + 6 = 0 \\implies (m - 2)(m - 3) = 0' },
          { label: 'Roots', mathTex: 'm = 2,\\; 3 \\quad (\\text{distinct})' },
          { label: 'CF', mathTex: 'z = f_1(y + 2x) + f_2(y + 3x)' },
        ],
        finalPaperAnswerTex: 'z = f_1(y + 2x) + f_2(y + 3x)',
        matlabCode: `syms x y m u v f1(u) f2(v)
P = m^2 - 5*m + 6;
r = solve(P == 0, m);
z = f1(y + r(1)*x) + f2(y + r(2)*x)

syms C1 C2
z1 = C1*exp(y + 2*x) + C2*exp(y + 3*x);
f = matlabFunction(z1, 'Vars', [x y C1 C2]);
[X, Y] = meshgrid(-2:0.2:2);
Z = f(X, Y, 2, 1);
surf(X, Y, Z)
xlabel('x'); ylabel('y'); zlabel('z');
title('Elastic Plate Deflection')`,
        matlabOutput: 'z = f1(2*x + y) + f2(3*x + y) + 3D surface plot',
        blanks: [
          { id: 'b1', before: 'P = ', answer: 'm^2 - 5*m + 6', acceptedAnswers: ['m^2-5*m+6'], after: ';', hint: 'Replace D->m, D\'->1' },
          { id: 'b2', before: 'r = ', answer: 'solve(P == 0, m)', acceptedAnswers: ['solve(P==0,m)'], after: ';', hint: 'Solve characteristic equation' },
          { id: 'b3', before: '[X, Y] = ', answer: 'meshgrid(-2:0.2:2)', after: ';', hint: 'Grid from -2 to 2 step 0.2' },
        ],
      },
      {
        id: 'p5-q2',
        title: 'Distinct Roots: z_xx − z_xy − 6z_yy = 0',
        slidePage: 'Page 25',
        questionText: 'Find the general solution of ∂²z/∂x² − ∂²z/∂x∂y − 6 ∂²z/∂y² = 0 by characteristic roots.',
        questionTex: '\\frac{\\partial^2 z}{\\partial x^2} - \\frac{\\partial^2 z}{\\partial x\\partial y} - 6\\frac{\\partial^2 z}{\\partial y^2} = 0',
        whatChanges: 'P = m^2 - m - 6 -> r = [-2; 3].',
        penAndPaper: [
          { label: 'Auxiliary eq', mathTex: 'm^2 - m - 6 = 0 \\implies (m - 3)(m + 2) = 0' },
          { label: 'Roots', mathTex: 'm = -2,\\; 3' },
        ],
        finalPaperAnswerTex: 'z = f_1(y - 2x) + f_2(y + 3x)',
        matlabCode: `syms x y m u v f1(u) f2(v)
P = m^2 - m - 6;
r = solve(P == 0, m)
z = f1(y + r(1)*x) + f2(y + r(2)*x)`,
        matlabOutput: 'r = [-2; 3], z = f1(y - 2*x) + f2(3*x + y)',
        blanks: [
          { id: 'b1', before: 'P = ', answer: 'm^2 - m - 6', acceptedAnswers: ['m^2-m-6'], after: ';', hint: 'Auxiliary polynomial' },
          { id: 'b2', before: 'z = ', answer: 'f1(y + r(1)*x) + f2(y + r(2)*x)', acceptedAnswers: ['f1(y+r(1)*x)+f2(y+r(2)*x)'], after: '', hint: 'Distinct roots formula' },
        ],
      },
      {
        id: 'p5-q3',
        title: 'Repeated Roots: z_xx − 4z_xy + 4z_yy = 0',
        slidePage: 'Page 26',
        questionText: 'Find the general solution of ∂²z/∂x² − 4 ∂²z/∂x∂y + 4 ∂²z/∂y² = 0 by characteristic roots.',
        questionTex: '\\frac{\\partial^2 z}{\\partial x^2} - 4\\frac{\\partial^2 z}{\\partial x\\partial y} + 4\\frac{\\partial^2 z}{\\partial y^2} = 0',
        whatChanges: 'P = m^2 - 4*m + 4 gives repeated root [2; 2], so multiply f2 by x*!',
        penAndPaper: [
          { label: 'Auxiliary eq', mathTex: 'm^2 - 4m + 4 = 0 \\implies (m - 2)^2 = 0' },
          { label: 'Repeated root', mathTex: 'm = 2,\\; 2' },
        ],
        finalPaperAnswerTex: 'z = f_1(y + 2x) + x\\,f_2(y + 2x)',
        matlabCode: `syms x y m u f1(u) f2(u)
P = m^2 - 4*m + 4;
r = solve(P == 0, m)
z = f1(y + r(1)*x) + x*f2(y + r(1)*x)`,
        matlabOutput: 'r = [2; 2], z = f1(2*x + y) + x*f2(2*x + y)',
        blanks: [
          { id: 'b1', before: 'P = ', answer: 'm^2 - 4*m + 4', acceptedAnswers: ['m^2-4*m+4'], after: ';', hint: 'Auxiliary polynomial' },
          { id: 'b2', before: 'z = f1(y + r(1)*x) + ', answer: 'x*f2(y + r(1)*x)', acceptedAnswers: ['x*f2(y+r(1)*x)'], after: '', hint: 'Multiply second function by x!' },
        ],
      },
    ],
  },

  {
    id: 'pat-6',
    number: 'Pattern 06',
    title: '1D Heat & Diffusion Word Problems (4 Identical Templates!)',
    unitTag: 'Unit 3.3',
    slideRange: 'Pages 35–54 (4 Questions)',
    howToRecognize:
      'Long word problem (metal rod, pipeline, river spill) saying: length L, sinusoidal initial temperature/concentration with 0 at both ends and max A at midpoint, diffusivity c² (or D).',
    coreIdea:
      'ALL 4 QUESTIONS USE THE EXACT SAME 12-LINE MATLAB CODE! Literally ONLY L, c2, and A change. On pen & paper, write the exact same 8 steps with your L, c², A!',
    sharedTemplateCode: `clc; clear;
syms x t X(x) T(t)
L  = sym(<LENGTH>);          % <-- ONLY THIS BLOCK CHANGES
c2 = sym(<DIFFUSIVITY>);     % <-- ONLY THIS BLOCK CHANGES
A  = sym(<MIDPOINT_PEAK>);   % <-- ONLY THIS BLOCK CHANGES
lambda1 = (sym(pi)/L)^2;
eqX = diff(X, x, 2) + lambda1*X == 0;
eqT = diff(T, t) + c2*lambda1*T == 0;
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);
T_sol = dsolve(eqT, T(0)==1);
u = simplify(X_sol*T_sol)`,
    changeableLineHints: [
      'Prob 1 (Auto Rod): L = 10, c2 = 1, A = 100',
      'Prob 2 (Pipeline): L = 1, c2 = 4, A = 80',
      'Prob 3 (Metal Forming): L = 1, c2 = 16, A = 100',
      'Prob 4 (River Spill): L = 1, c2 = 1, A = 100',
    ],
    questions: [
      {
        id: 'p6-q1',
        title: 'Prob 1: Automobile Metal Rod (L=10, c²=1, A=100)',
        slidePage: 'Pages 35, 44–45',
        questionText: 'Uniform metal rod of length 10 cm, sinusoidal initial temperature with 0°C at ends, max 100°C at midpoint, ends maintained at 0°C, thermal diffusivity c² = 1.',
        questionTex: 'L = 10,\\quad c^2 = 1,\\quad A = 100',
        whatChanges: 'L = sym(10); c2 = sym(1); A = sym(100);',
        penAndPaper: [
          { label: '1. PDE', mathTex: '\\frac{\\partial u}{\\partial t} = c^2\\frac{\\partial^2 u}{\\partial x^2} = \\frac{\\partial^2 u}{\\partial x^2}' },
          { label: '2. BCs & IC', mathTex: 'u(0,t)=0,\\; u(10,t)=0,\\quad u(x,0)=100\\sin\\!\\left(\\frac{\\pi x}{10}\\right)' },
          { label: '3. Separate & λ₁', mathTex: 'X\'\'+\\lambda X=0,\\; T\'+c^2\\lambda T=0 \\implies \\lambda_1=\\left(\\frac{\\pi}{10}\\right)^2' },
          { label: '4. Solve X & T', mathTex: 'X(x)=100\\sin\\!\\left(\\frac{\\pi x}{10}\\right),\\quad T(t)=e^{-\\pi^2 t/100}' },
        ],
        finalPaperAnswerTex: 'u(x,t) = 100\\sin\\!\\left(\\frac{\\pi x}{10}\\right)e^{-\\frac{\\pi^2 t}{100}}',
        matlabCode: `clc; clear;
syms x t X(x) T(t)
L  = sym(10);
c2 = sym(1);
A  = sym(100);
lambda1 = (sym(pi)/L)^2;
eqX = diff(X, x, 2) + lambda1*X == 0;
eqT = diff(T, t) + c2*lambda1*T == 0;
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);
T_sol = dsolve(eqT, T(0)==1);
u = simplify(X_sol*T_sol)`,
        matlabOutput: 'u = 100*exp(-(pi^2*t)/100)*sin((pi*x)/10)',
        blanks: [
          { id: 'b1', before: 'L  = ', answer: 'sym(10)', after: ';', hint: 'Length is 10 cm' },
          { id: 'b2', before: 'c2 = ', answer: 'sym(1)', after: ';', hint: 'Diffusivity is 1' },
          { id: 'b3', before: 'A  = ', answer: 'sym(100)', after: ';', hint: 'Midpoint max is 100' },
          { id: 'b4', before: 'lambda1 = ', answer: '(sym(pi)/L)^2', after: ';', hint: '(sym(pi)/L)^2' },
          { id: 'b5', before: 'X_sol = dsolve(eqX, ', answer: 'X(0)==0, X(L/2)==A', acceptedAnswers: ['X(0)==0,X(L/2)==A'], after: ');', hint: 'Left end 0, midpoint A' },
        ],
      },
      {
        id: 'p6-q2',
        title: 'Prob 2: Chemical Pipeline (L=1, c²=4, A=80)',
        slidePage: 'Pages 46–48',
        questionText: '1 m long insulated pipeline, 0°C at both ends, max 80°C at midpoint, constant thermal diffusivity 4 m²/s.',
        questionTex: 'L = 1,\\quad c^2 = 4,\\quad A = 80',
        whatChanges: 'L = sym(1); c2 = sym(4); A = sym(80);',
        penAndPaper: [
          { label: '1. PDE', mathTex: '\\frac{\\partial u}{\\partial t} = 4\\frac{\\partial^2 u}{\\partial x^2}' },
          { label: '2. BCs & IC', mathTex: 'u(0,t)=0,\\; u(1,t)=0,\\quad u(x,0)=80\\sin(\\pi x)' },
          { label: '3. Eigenvalue', mathTex: '\\lambda_1 = \\left(\\frac{\\pi}{1}\\right)^2 = \\pi^2' },
        ],
        finalPaperAnswerTex: 'u(x,t) = 80\\sin(\\pi x)e^{-4\\pi^2 t}',
        matlabCode: `clc; clear;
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
        matlabOutput: 'u = 80*sin(pi*x)*exp(-4*pi^2*t)',
        blanks: [
          { id: 'b1', before: 'L  = ', answer: 'sym(1)', after: ';', hint: 'Length 1 m' },
          { id: 'b2', before: 'c2 = ', answer: 'sym(4)', after: ';', hint: 'Diffusivity 4' },
          { id: 'b3', before: 'A  = ', answer: 'sym(80)', after: ';', hint: 'Midpoint 80°C' },
        ],
      },
      {
        id: 'p6-q3',
        title: 'Prob 3: Metal Forming Rod (L=1, c²=16, A=100)',
        slidePage: 'Pages 49–51',
        questionText: '1 m cylindrical rod, 0°C at both ends, max 100°C at midpoint, thermal diffusivity 16 m²/s.',
        questionTex: 'L = 1,\\quad c^2 = 16,\\quad A = 100',
        whatChanges: 'L = sym(1); c2 = sym(16); A = sym(100);',
        penAndPaper: [
          { label: '1. PDE', mathTex: '\\frac{\\partial u}{\\partial t} = 16\\frac{\\partial^2 u}{\\partial x^2}' },
          { label: '2. BCs & IC', mathTex: 'u(0,t)=0,\\; u(1,t)=0,\\quad u(x,0)=100\\sin(\\pi x)' },
          { label: '3. Eigenvalue', mathTex: '\\lambda_1 = \\pi^2' },
        ],
        finalPaperAnswerTex: 'u(x,t) = 100\\sin(\\pi x)e^{-16\\pi^2 t}',
        matlabCode: `clc; clear;
syms x t X(x) T(t)
L  = sym(1);
c2 = sym(16);
A  = sym(100);
lambda1 = (sym(pi)/L)^2;
eqX = diff(X, x, 2) + lambda1*X == 0;
eqT = diff(T, t) + c2*lambda1*T == 0;
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);
T_sol = dsolve(eqT, T(0)==1);
u = simplify(X_sol*T_sol)`,
        matlabOutput: 'u = 100*sin(pi*x)*exp(-16*pi^2*t)',
        blanks: [
          { id: 'b1', before: 'L  = ', answer: 'sym(1)', after: ';', hint: 'Length 1 m' },
          { id: 'b2', before: 'c2 = ', answer: 'sym(16)', after: ';', hint: 'Diffusivity 16' },
          { id: 'b3', before: 'A  = ', answer: 'sym(100)', after: ';', hint: 'Max 100°C' },
        ],
      },
      {
        id: 'p6-q4',
        title: 'Prob 4: River Chemical Spill (L=1, D=1, A=100)',
        slidePage: 'Pages 52–54',
        questionText: '1 km river segment, zero concentration at ends, max 100 units at midpoint, diffusion coefficient D = 1 km²/hr.',
        questionTex: 'L = 1,\\quad D = 1,\\quad A = 100',
        whatChanges: 'L = sym(1); c2 = sym(1); A = sym(100); (D acts just like c²!)',
        penAndPaper: [
          { label: '1. PDE', mathTex: '\\frac{\\partial u}{\\partial t} = D\\frac{\\partial^2 u}{\\partial x^2} = \\frac{\\partial^2 u}{\\partial x^2}' },
          { label: '2. BCs & IC', mathTex: 'u(0,t)=0,\\; u(1,t)=0,\\quad u(x,0)=100\\sin(\\pi x)' },
          { label: '3. Eigenvalue', mathTex: '\\lambda_1 = \\pi^2' },
        ],
        finalPaperAnswerTex: 'u(x,t) = 100\\sin(\\pi x)e^{-\\pi^2 t}',
        matlabCode: `clc; clear;
syms x t X(x) T(t)
L  = sym(1);
c2 = sym(1);
A  = sym(100);
lambda1 = (sym(pi)/L)^2;
eqX = diff(X, x, 2) + lambda1*X == 0;
eqT = diff(T, t) + c2*lambda1*T == 0;
X_sol = dsolve(eqX, X(0)==0, X(L/2)==A);
T_sol = dsolve(eqT, T(0)==1);
u = simplify(X_sol*T_sol)`,
        matlabOutput: 'u = 100*sin(pi*x)*exp(-pi^2*t)',
        blanks: [
          { id: 'b1', before: 'L  = ', answer: 'sym(1)', after: ';', hint: '1 km' },
          { id: 'b2', before: 'c2 = ', answer: 'sym(1)', after: ';', hint: 'D = 1' },
          { id: 'b3', before: 'A  = ', answer: 'sym(100)', after: ';', hint: '100 units' },
        ],
      },
    ],
  },

  {
    id: 'pat-7',
    number: 'Pattern 07',
    title: 'Gamma & Beta Integrals + Direct Applications',
    unitTag: 'Unit 4.1',
    slideRange: 'Pages 66–72 (7 Questions)',
    howToRecognize:
      'Definite integral on [0, π/2], [0, 1], or [0, ∞), OR total heat H(t) / curve area y = x^a(1−x)^b asking to evaluate using Beta or Gamma functions.',
    coreIdea:
      'On pen & paper, convert the integral into B(m, n) or Γ(n) using one of 3 standard substitutions. In MATLAB, it is literally a 1-line calculation + disp()!',
    sharedTemplateCode: `clc; clear;
ans_val = <BETA_OR_GAMMA_FORMULA>;  % <-- 1 LINE FROM PEN & PAPER!
disp(ans_val)`,
    changeableLineHints: [
      'Trig [0, π/2]: (1/2)*beta((m+1)/2, (n+1)/2) or gamma((m+1)/2)*gamma((n+1)/2)/(2*gamma((m+n+2)/2)).',
      'Algebraic [0, 1]: x^a(1-x)^b -> beta(a+1, b+1). If (1-x^k), substitute t = x^k.',
      'Exponential [0, ∞): t^p * e^(-t) -> gamma(p+1).',
    ],
    questions: [
      {
        id: 'p7-q1',
        title: '∫₀^(π/2) sin⁶θ cos⁷θ dθ (Slide 66)',
        slidePage: 'Page 66',
        questionText: 'Evaluate ∫₀^(π/2) sin⁶θ cos⁷θ dθ in terms of Beta functions.',
        questionTex: '\\int_0^{\\pi/2} \\sin^6\\theta\\cos^7\\theta\\,d\\theta',
        whatChanges: 'Note: Slide 66 uses 0.5*beta(7/2, 5/2) = 0.0184 in code.',
        penAndPaper: [
          { label: 'Formula', mathTex: '\\int_0^{\\pi/2} \\sin^m\\theta\\cos^n\\theta\\,d\\theta = \\frac{1}{2}B\\!\\left(\\frac{m+1}{2}, \\frac{n+1}{2}\\right)' },
          { label: 'Slide 66 expression', mathTex: '\\frac{1}{2}B\\!\\left(\\frac{7}{2}, \\frac{5}{2}\\right) = 0.0184' },
        ],
        finalPaperAnswerTex: '\\frac{1}{2}B\\!\\left(\\frac{7}{2}, \\frac{5}{2}\\right) = 0.0184',
        matlabCode: `clc;
clear;
ans = 0.5*beta(7/2, 5/2);
disp(ans)`,
        matlabOutput: '0.0184',
        blanks: [
          { id: 'b1', before: 'ans = ', answer: '0.5*beta(7/2, 5/2)', acceptedAnswers: ['0.5*beta(7/2,5/2)'], after: ';', hint: '0.5 * beta(7/2, 5/2)' },
        ],
      },
      {
        id: 'p7-q2',
        title: '∫₀^(π/2) sin¹⁰θ dθ (Slide 67)',
        slidePage: 'Page 67',
        questionText: 'Evaluate ∫₀^(π/2) sin¹⁰θ dθ in terms of Gamma functions.',
        questionTex: '\\int_0^{\\pi/2} \\sin^{10}\\theta\\,d\\theta',
        whatChanges: 'm = 10, n = 0 -> Γ(11/2)Γ(1/2) / (2Γ(6)).',
        penAndPaper: [
          { label: 'Formula', mathTex: 'm=10,\\; n=0 \\implies \\frac{1}{2}B\\!\\left(\\frac{11}{2}, \\frac{1}{2}\\right)' },
          { label: 'Beta to Gamma', mathTex: '= \\frac{\\Gamma(11/2)\\Gamma(1/2)}{2\\Gamma(6)}' },
        ],
        finalPaperAnswerTex: '\\frac{\\Gamma(11/2)\\Gamma(1/2)}{2\\Gamma(6)} = 0.3866',
        matlabCode: `clc;
clear;
result = gamma(11/2)*gamma(1/2)/(2*gamma(6));
disp(result)`,
        matlabOutput: '0.3866',
        blanks: [
          { id: 'b1', before: 'result = ', answer: 'gamma(11/2)*gamma(1/2)/(2*gamma(6))', acceptedAnswers: ['gamma(11/2)*gamma(1/2)/(2*gamma(6))'], after: ';', hint: 'gamma(11/2)*gamma(1/2)/(2*gamma(6))' },
        ],
      },
      {
        id: 'p7-q3',
        title: '∫₀¹ (x / (1 − x³))^(1/2) dx (Slide 68)',
        slidePage: 'Page 68',
        questionText: 'Evaluate I = ∫₀¹ (x / (1 − x³))^(1/2) dx using the Beta function.',
        questionTex: 'I = \\int_0^1 \\left(\\frac{x}{1-x^3}\\right)^{1/2} dx',
        whatChanges: 'Put t = x³ -> (1/3)*beta(1/2, 1/2).',
        penAndPaper: [
          { label: 'Substitution', mathTex: '\\text{Put } t = x^3 \\implies x = t^{1/3},\\; dx = \\frac{1}{3}t^{-2/3}dt' },
          { label: 'Simplify integrand', mathTex: 'I = \\frac{1}{3}\\int_0^1 t^{1/6 - 2/3}(1-t)^{-1/2}dt = \\frac{1}{3}\\int_0^1 t^{-1/2}(1-t)^{-1/2}dt' },
          { label: 'Match Beta', mathTex: 'm-1=-\\tfrac{1}{2} \\Rightarrow m=\\tfrac{1}{2},\\quad n-1=-\\tfrac{1}{2} \\Rightarrow n=\\tfrac{1}{2}' },
        ],
        finalPaperAnswerTex: 'I = \\frac{1}{3}B\\!\\left(\\frac{1}{2}, \\frac{1}{2}\\right) = 1.0472',
        matlabCode: `clc;
clear;
p = 1/2; q = 1/2;
I = (1/3)*beta(p, q);
disp(I)`,
        matlabOutput: '1.0472',
        blanks: [
          { id: 'b1', before: 'p = 1/2; q = ', answer: '1/2', after: ';', hint: 'Both m and n are 1/2' },
          { id: 'b2', before: 'I = ', answer: '(1/3)*beta(p, q)', acceptedAnswers: ['(1/3)*beta(p,q)', '1/3*beta(p,q)'], after: ';', hint: 'Multiply beta(p,q) by 1/3' },
        ],
      },
      {
        id: 'p7-q4',
        title: '∫₀^∞ √x e^(−3x²) dx (Slide 69)',
        slidePage: 'Page 69',
        questionText: 'Evaluate ∫₀^∞ √x e^(−3x²) dx in terms of Gamma functions.',
        questionTex: '\\int_0^\\infty \\sqrt{x}\\,e^{-3x^2}\\,dx',
        whatChanges: 'Put t = 3x² -> gamma(3/4)/(2*3^(3/4)).',
        penAndPaper: [
          { label: 'Substitution', mathTex: '\\text{Put } t = 3x^2 \\implies x = (t/3)^{1/2},\\; dx = \\frac{1}{2\\sqrt{3}}t^{-1/2}dt' },
          { label: 'Simplify', mathTex: 'I = \\frac{1}{2(3)^{3/4}}\\int_0^\\infty t^{-1/4}e^{-t}\\,dt = \\frac{\\Gamma(3/4)}{2(3)^{3/4}}' },
        ],
        finalPaperAnswerTex: 'I = \\frac{\\Gamma(3/4)}{2(3)^{3/4}} = 0.2688',
        matlabCode: `clc;
clear;
I = gamma(3/4)/(2*3^(3/4));
disp(I)`,
        matlabOutput: '0.2688',
        blanks: [
          { id: 'b1', before: 'I = ', answer: 'gamma(3/4)/(2*3^(3/4))', acceptedAnswers: ['gamma(3/4)/(2*3^(3/4))'], after: ';', hint: 'gamma(3/4)/(2*3^(3/4))' },
        ],
      },
      {
        id: 'p7-q5',
        title: '∫₀¹ √(−log x) dx (Slide 70)',
        slidePage: 'Page 70',
        questionText: 'Evaluate ∫₀¹ √(−log x) dx in terms of Gamma functions.',
        questionTex: '\\int_0^1 \\sqrt{-\\log x}\\,dx',
        whatChanges: 'Put t = -log x -> gamma(3/2).',
        penAndPaper: [
          { label: 'Substitution', mathTex: '\\text{Put } t = -\\log x \\implies x = e^{-t},\\; dx = -e^{-t}dt' },
          { label: 'Limits & Integral', mathTex: 'I = \\int_\\infty^0 t^{1/2}(-e^{-t}dt) = \\int_0^\\infty t^{1/2}e^{-t}dt = \\Gamma\\!\\left(\\frac{3}{2}\\right)' },
        ],
        finalPaperAnswerTex: 'I = \\Gamma\\!\\left(\\frac{3}{2}\\right) = 0.8862',
        matlabCode: `clc;
clear;
I = gamma(3/2);
disp(I)`,
        matlabOutput: '0.8862',
        blanks: [
          { id: 'b1', before: 'I = ', answer: 'gamma(3/2)', after: ';', hint: 'Exponent 1/2 + 1 = 3/2' },
        ],
      },
      {
        id: 'p7-q6',
        title: 'Total Heat H(t) = t^(3/2)e^(−t) (Slide 71)',
        slidePage: 'Page 71',
        questionText: 'Rate of heat generation is H(t) = t^(3/2)e^(−t), t ≥ 0. Calculate total heat using Gamma function.',
        questionTex: 'Q = \\int_0^\\infty t^{3/2}e^{-t}\\,dt',
        whatChanges: 'Exponent 3/2 + 1 = 5/2 -> H = gamma(5/2).',
        penAndPaper: [
          { label: 'Total heat integral', mathTex: 'Q = \\int_0^\\infty t^{3/2}e^{-t}\\,dt = \\Gamma\\!\\left(\\frac{3}{2} + 1\\right) = \\Gamma\\!\\left(\\frac{5}{2}\\right)' },
        ],
        finalPaperAnswerTex: 'Q = \\Gamma\\!\\left(\\frac{5}{2}\\right) = 1.3293',
        matlabCode: `clc;
clear;
H = gamma(5/2);
disp(H)`,
        matlabOutput: 'H = 1.3293',
        blanks: [
          { id: 'b1', before: 'H = ', answer: 'gamma(5/2)', after: ';', hint: '3/2 + 1 = 5/2' },
        ],
      },
      {
        id: 'p7-q7',
        title: 'Area under y = x^(1/2)(1−x)^(3/2) (Slide 72)',
        slidePage: 'Page 72',
        questionText: 'Find area bounded by y = x^(1/2)(1−x)^(3/2), 0 ≤ x ≤ 1 using Beta function.',
        questionTex: '\\text{Area} = \\int_0^1 x^{1/2}(1-x)^{3/2}\\,dx',
        whatChanges: 'Add +1 to both exponents -> A = beta(3/2, 5/2).',
        penAndPaper: [
          { label: 'Area integral', mathTex: '\\text{Area} = \\int_0^1 x^{1/2}(1-x)^{3/2}\\,dx = B\\!\\left(\\frac{1}{2}+1,\\; \\frac{3}{2}+1\\right) = B\\!\\left(\\frac{3}{2},\\; \\frac{5}{2}\\right)' },
        ],
        finalPaperAnswerTex: 'B\\!\\left(\\frac{3}{2}, \\frac{5}{2}\\right) = 0.1963',
        matlabCode: `% Area using Beta function
A = beta(3/2, 5/2);
disp('Area under the curve:')
disp(A)`,
        matlabOutput: 'Area under the curve: 0.1963',
        blanks: [
          { id: 'b1', before: 'A = ', answer: 'beta(3/2, 5/2)', acceptedAnswers: ['beta(3/2,5/2)'], after: ';', hint: 'Add 1 to 1/2 and 3/2' },
        ],
      },
    ],
  },

  {
    id: 'pat-8',
    number: 'Pattern 08',
    title: 'Series Solutions (Power, Frobenius & Bessel)',
    unitTag: 'Unit 4.2',
    slideRange: 'Pages 73–81 (3 Questions)',
    howToRecognize:
      'Question gives a recurrence relation for a_{n+2} or a_n, indicial equation for r, or Bessel series J_n(x) and asks to generate N terms and/or plot.',
    coreIdea:
      'Remember MATLAB 1-based indexing: a_0 is `a(1)`, a_n is `a(n+1)`. Preallocate `a = sym(zeros(1, N+1))`, run a `for` loop for recurrence, then a second `for` loop to build `y`.',
    sharedTemplateCode: `clc; clear; syms x
N = <MAX_INDEX>;
a = sym(zeros(1, N+1));
a(1) = 1;
for n = ...
    % Fill recurrence into a(...)
end
y = sym(0);
for n = 0:N
    y = y + a(n+1)*x^n;   % Or x^(n+r0) for Frobenius
end`,
    changeableLineHints: [
      'Power series: a(1)=1, a(2)=0, loop n=0:N-2, fplot(y, [-3 3]).',
      'Frobenius: solve indicial eq P==0 for R, outer loop j=1:length(R), use x^(n+r0).',
      'Bessel: no recurrence array needed—just sum (-1)^k*(x/2)^(2*k+n)/(factorial(k)*gamma(k+n+1)) for k=0:5, then fplot against besselj(n,x).',
    ],
    questions: [
      {
        id: 'p8-q1',
        title: 'Power Series: y″ + y = 0 up to x¹⁰',
        slidePage: 'Pages 73–74',
        questionText: 'Obtain power series solution of y″ + y = 0 about x = 0 using a_{n+2} = −a_n/((n+2)(n+1)), a₀ = 1, a₁ = 0 up to x¹⁰ and plot over [−3, 3].',
        questionTex: 'y\'\' + y = 0, \\quad a_{n+2} = -\\frac{a_n}{(n+2)(n+1)}',
        whatChanges: 'N = 10, a(1)=1, a(2)=0, loop n=0:N-2 -> a(n+3).',
        penAndPaper: [
          { label: 'Recurrence', mathTex: 'a_{n+2} = -\\frac{a_n}{(n+2)(n+1)}' },
          { label: 'Compute terms', mathTex: 'a_2 = -\\frac{1}{2},\\; a_4 = \\frac{1}{24},\\; a_6 = -\\frac{1}{720},\\; a_8 = \\frac{1}{40320},\\; a_{10} = -\\frac{1}{3628800}' },
          { label: 'Odd terms', mathTex: 'a_1 = a_3 = a_5 = a_7 = a_9 = 0' },
        ],
        finalPaperAnswerTex: 'y = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\frac{x^6}{720} + \\frac{x^8}{40320} - \\frac{x^{10}}{3628800}',
        matlabCode: `clc; clear;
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
grid on; xlabel('x'); ylabel('y'); title('Power Series Solution')`,
        matlabOutput: '-x^10/3628800 + x^8/40320 - x^6/720 + x^4/24 - x^2/2 + 1',
        blanks: [
          { id: 'b1', before: 'a = ', answer: 'sym(zeros(1, N+1))', acceptedAnswers: ['sym(zeros(1,N+1))'], after: ';', hint: 'Symbolic array of length N+1' },
          { id: 'b2', before: 'for n = ', answer: '0:N-2', after: '', hint: 'Stops at N-2 so n+3 reaches N+1' },
          { id: 'b3', before: 'a(n+3) = ', answer: '-a(n+1)/((n+2)*(n+1))', acceptedAnswers: ['-a(n+1)/((n+2)*(n+1))'], after: ';', hint: 'Shifted recurrence formula' },
          { id: 'b4', before: 'fplot(y, ', answer: '[-3 3]', acceptedAnswers: ['[-3, 3]', '[-3,3]'], after: ')', hint: 'Plot interval [-3 3]' },
        ],
      },
      {
        id: 'p8-q2',
        title: 'Frobenius Method: 8x²y″ + 10xy′ − (x+1)y = 0',
        slidePage: 'Pages 76–78',
        questionText: 'Obtain first 6 terms for each indicial root of 8x²y″ + 10xy′ − (x+1)y = 0 using indicial equation 8r(r−1)+10r−1=0.',
        questionTex: '8x^2y\'\' + 10xy\' - (x+1)y = 0',
        whatChanges: 'Solve P == 0 for R, loop j = 1:length(R), sum a(n+1)*x^(n+r0).',
        penAndPaper: [
          { label: 'Indicial eq', mathTex: '8r(r-1) + 10r - 1 = 8r^2 + 2r - 1 = (4r-1)(2r+1) = 0' },
          { label: 'Roots', mathTex: 'r_1 = -\\frac{1}{2}, \\qquad r_2 = \\frac{1}{4}' },
          { label: 'Series form', mathTex: 'y_j(x) = x^{r_j}\\sum_{n=0}^{5} a_n x^n,\\quad a_n = \\frac{a_{n-1}}{8(n+r)(n+r-1)+10(n+r)-1}' },
        ],
        finalPaperAnswerTex: 'r = -\\frac{1}{2},\\; \\frac{1}{4}',
        matlabCode: `syms x r
P = 8*r*(r - 1) + 10*r - 1;
R = solve(P == 0, r);
disp('Indicial roots:'); disp(R)
N = 5;
for j = 1:length(R)
    r0 = R(j);
    a = sym(zeros(1, N+1));
    a(1) = 1;
    for n = 1:N
        a(n+1) = simplify(a(n)/(8*(n+r0)*(n+r0-1)+10*(n+r0)-1));
    end
    y = sym(0);
    for n = 0:N
        y = y + a(n+1)*x^(n+r0);
    end
    fprintf('Series solution %d:\\n', j)
    disp(y)
end`,
        matlabOutput: 'R = [-1/2; 1/4] + Series solution 1 & Series solution 2 (6 terms each)',
        blanks: [
          { id: 'b1', before: 'R = ', answer: 'solve(P == 0, r)', acceptedAnswers: ['solve(P==0,r)'], after: ';', hint: 'Solve indicial equation for r' },
          { id: 'b2', before: 'for j = ', answer: '1:length(R)', after: '', hint: 'Loop over both indicial roots' },
          { id: 'b3', before: 'y = y + ', answer: 'a(n+1)*x^(n+r0)', acceptedAnswers: ['a(n+1)*x^(n + r0)'], after: ';', hint: 'Multiply by x^(n+r0)' },
        ],
      },
      {
        id: 'p8-q3',
        title: 'Bessel Series J₁/₂(x) vs besselj()',
        slidePage: 'Pages 79–81',
        questionText: 'Obtain first 6 nonzero terms of Bessel differential equation for n = 1/2 and compare graphically with besselj() over [0, 5].',
        questionTex: 'x^2y\'\' + xy\' + \\left(x^2 - \\frac{1}{4}\\right)y = 0',
        whatChanges: 'Sum k=0:5 of (-1)^k*(x/2)^(2*k+n)/(factorial(k)*gamma(k+n+1)), then overlay fplot(@(x)besselj(n,x), [0 5]).',
        penAndPaper: [
          { label: 'Bessel series', mathTex: 'J_{1/2}(x) = \\sum_{k=0}^{5} \\frac{(-1)^k}{k!\\,\\Gamma(k + 3/2)}\\left(\\frac{x}{2}\\right)^{2k+1/2}' },
          { label: 'First terms', mathTex: '= \\sqrt{\\frac{2}{\\pi x}}\\left(x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots\\right)' },
        ],
        finalPaperAnswerTex: 'J_{1/2}(x) = \\sqrt{\\frac{2}{\\pi x}}\\sin(x)',
        matlabCode: `clc; clear;
syms x
n = 1/2;
N = 5;
y = sym(0);
for k = 0:N
    term = (-1)^k*(x/2)^(2*k+n)/(factorial(k)*gamma(k+n+1));
    y = y + term;
end
disp('Bessel series solution:')
disp(expand(y))
fplot(y, [0 5])
hold on
fplot(@(x)besselj(n, x), [0 5])
grid on
legend('Series solution', 'Built-in Bessel J_{1/2}')
xlabel('x'); ylabel('y'); title('Bessel Function')
hold off`,
        matlabOutput: 'Plots 6-term series overlaid with built-in Bessel J_{1/2} on [0, 5]',
        blanks: [
          { id: 'b1', before: 'n = 1/2; N = ', answer: '5', after: ';', hint: 'k = 0..5 gives 6 nonzero terms' },
          { id: 'b2', before: 'term = (-1)^k*(x/2)^(2*k+n)/(', answer: 'factorial(k)*gamma(k+n+1)', acceptedAnswers: ['factorial(k)*gamma(k+n+1)'], after: ');', hint: 'factorial(k)*gamma(k+n+1)' },
          { id: 'b3', before: 'fplot(', answer: '@(x)besselj(n, x), [0 5]', acceptedAnswers: ['@(x)besselj(n,x),[0 5]', '@(x)besselj(n, x), [0, 5]'], after: ')', hint: '@(x)besselj(n, x), [0 5]' },
        ],
      },
    ],
  },

  {
    id: 'pat-9',
    number: 'Pattern 09',
    title: 'Coupled Beta/Gamma + dsolve() (4 Identical Templates!)',
    unitTag: 'Unit 4.3',
    slideRange: 'Pages 84–91 (4 Questions)',
    howToRecognize:
      'Two-part question: (a) Determine K using Beta or Gamma function from total heat/energy/workload, (b) Solve y″ + y = Kx², y(0)=0, y′(0)=0 using dsolve().',
    coreIdea:
      'Part (b) is 100% IDENTICAL across all 4 problems! Literally ONLY the single `K = ...` line changes between all 4 questions!',
    sharedTemplateCode: `clc; clear;
syms x y(x)
% Part (a): Find K using beta() or gamma()
K = <ONLY_THIS_LINE_CHANGES>;
disp(K)

% Part (b): ALWAYS IDENTICAL ACROSS ALL 4 PROBLEMS!
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))`,
    changeableLineHints: [
      'Prob 1 (Sensor, Beta): K = 60 / beta(3, 4) = 3600',
      'Prob 2 (Channel, Beta): K = 24 / beta(2, 3) = 288',
      'Prob 3 (Capacitor, Gamma): K = 48 / (2^2 * gamma(2)) = 12',
      'Prob 4 (CPU Load, Gamma): K = 48 / gamma(3) = 24',
    ],
    questions: [
      {
        id: 'p9-q1',
        title: 'Prob 1: Temperature Sensor (K = 60/beta(3,4))',
        slidePage: 'Pages 84–85',
        questionText: 'q(x) = Kx²(1−x)³ on [0,1], total heat = 60 W. (a) Find K using Beta function. (b) Solve y″ + y = Kx², y(0)=0, y′(0)=0.',
        questionTex: 'q(x) = Kx^2(1-x)^3,\\; Q = 60',
        whatChanges: 'K = 60/beta(3, 4); -> K = 3600.',
        penAndPaper: [
          { label: 'Part (a) Beta', mathTex: '60 = K\\int_0^1 x^2(1-x)^3 dx = K\\,B(3, 4) = K\\frac{2!\\,3!}{6!} = \\frac{K}{60} \\implies K = 3600' },
          { label: 'Part (b) CF', mathTex: 'm^2 + 1 = 0 \\implies y_c = C_1\\cos x + C_2\\sin x' },
          { label: 'Part (b) PI', mathTex: 'y_p = (1 + D^2)^{-1}(K x^2) = K(x^2 - 2)' },
          { label: 'Apply ICs', mathTex: 'y(0)=0 \\Rightarrow C_1=2K,\\; y\'(0)=0 \\Rightarrow C_2=0' },
        ],
        finalPaperAnswerTex: 'K = 3600,\\qquad y = 3600(x^2 - 2 + 2\\cos x)',
        matlabCode: `clc; clear;
syms x y(x)
K = 60/beta(3, 4);
disp(K)
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))`,
        matlabOutput: '3600  |  Solution: 3600*(x^2 - 2 + 2*cos(x))',
        blanks: [
          { id: 'b1', before: 'K = ', answer: '60/beta(3, 4)', acceptedAnswers: ['60/beta(3,4)'], after: ';', hint: 'Add 1 to powers 2 and 3 -> beta(3,4)' },
          { id: 'b2', before: 'eqn = ', answer: 'diff(y, x, 2) + y == K*x^2', acceptedAnswers: ['diff(y,x,2)+y==K*x^2'], after: ';', hint: 'y\'\' + y == K*x^2' },
          { id: 'b3', before: 'cond = ', answer: '[y(0)==0, Dy(0)==0]', acceptedAnswers: ['[y(0)==0,Dy(0)==0]'], after: ';', hint: 'Both initial conditions are 0' },
        ],
      },
      {
        id: 'p9-q2',
        title: 'Prob 2: Comm Channel (K = 24/beta(2,3))',
        slidePage: 'Pages 86–87',
        questionText: 'q(x) = Kx(1−x)² on [0,1], total energy = 24 J. (a) Find K using Beta function. (b) Solve y″ + y = Kx², y(0)=0, y′(0)=0.',
        questionTex: 'q(x) = Kx(1-x)^2,\\; E = 24',
        whatChanges: 'K = 24/beta(2, 3); -> K = 288.',
        penAndPaper: [
          { label: 'Part (a) Beta', mathTex: '24 = K\\,B(2, 3) = K\\frac{1!\\,2!}{4!} = \\frac{K}{12} \\implies K = 288' },
          { label: 'Part (b) Solve', mathTex: 'y = K(x^2 - 2 + 2\\cos x) = 576\\cos x + 288x^2 - 576' },
        ],
        finalPaperAnswerTex: 'K = 288,\\qquad y = 576\\cos x + 288x^2 - 576',
        matlabCode: `clc; clear;
syms x y(x)
K = 24/beta(2, 3);
disp(K)
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))`,
        matlabOutput: '288  |  Solution: 576*cos(x) + 288*x^2 - 576',
        blanks: [
          { id: 'b1', before: 'K = ', answer: '24/beta(2, 3)', acceptedAnswers: ['24/beta(2,3)'], after: ';', hint: 'Powers 1 and 2 -> beta(2, 3)' },
          { id: 'b2', before: 'sol = ', answer: 'dsolve(eqn, cond)', acceptedAnswers: ['dsolve(eqn,cond)'], after: ';', hint: 'dsolve(eqn, cond)' },
        ],
      },
      {
        id: 'p9-q3',
        title: 'Prob 3: Capacitor Dissipation (K = 48/(2²·gamma(2)))',
        slidePage: 'Pages 88–89',
        questionText: 'P(t) = Kte^(−t/2), t ≥ 0, total energy = 48 J. (a) Find K using Gamma function. (b) Solve y″ + y = Kx², y(0)=0, y′(0)=0.',
        questionTex: 'P(t) = Kte^{-t/2},\\; E = 48',
        whatChanges: 'K = 48/(2^2*gamma(2)); -> K = 12 (from substituting u = t/2).',
        penAndPaper: [
          { label: 'Substitute u = t/2', mathTex: 't = 2u,\\; dt = 2du \\implies 48 = K\\int_0^\\infty (2u)e^{-u}(2du) = 4K\\,\\Gamma(2) = 4K' },
          { label: 'Find K', mathTex: 'K = \\frac{48}{4} = 12' },
          { label: 'Part (b) Solve', mathTex: 'y = 12(x^2 - 2 + 2\\cos x) = 24\\cos x + 12x^2 - 24' },
        ],
        finalPaperAnswerTex: 'K = 12,\\qquad y = 24\\cos x + 12x^2 - 24',
        matlabCode: `clc; clear;
syms x y(x)
K = 48/(2^2*gamma(2));
disp(K)
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))`,
        matlabOutput: '12  |  Solution: 24*cos(x) + 12*x^2 - 24',
        blanks: [
          { id: 'b1', before: 'K = ', answer: '48/(2^2*gamma(2))', acceptedAnswers: ['48/(4*gamma(2))'], after: ';', hint: '48/(2^2*gamma(2))' },
          { id: 'b2', before: 'Dy = ', answer: 'diff(y, x)', acceptedAnswers: ['diff(y,x)'], after: ';', hint: 'First derivative for y\'(0)==0' },
        ],
      },
      {
        id: 'p9-q4',
        title: 'Prob 4: Computer Workload (K = 48/gamma(3))',
        slidePage: 'Pages 90–91',
        questionText: 'P(t) = Kt²e^(−t), t ≥ 0, total workload = 48 units. (a) Find K using Gamma function. (b) Solve y″ + y = Kx², y(0)=0, y′(0)=0.',
        questionTex: 'P(t) = Kt^2e^{-t},\\; W = 48',
        whatChanges: 'K = 48/gamma(3); -> K = 24.',
        penAndPaper: [
          { label: 'Part (a) Gamma', mathTex: '48 = K\\int_0^\\infty t^2 e^{-t}dt = K\\,\\Gamma(3) = 2K \\implies K = 24' },
          { label: 'Part (b) Solve', mathTex: 'y = 24(x^2 - 2 + 2\\cos x) = 48\\cos x + 24x^2 - 48' },
        ],
        finalPaperAnswerTex: 'K = 24,\\qquad y = 48\\cos x + 24x^2 - 48',
        matlabCode: `clc; clear;
syms x y(x)
K = 48/gamma(3);
disp(K)
eqn = diff(y, x, 2) + y == K*x^2;
Dy = diff(y, x);
cond = [y(0)==0, Dy(0)==0];
sol = dsolve(eqn, cond);
disp('Solution:')
disp(simplify(sol))`,
        matlabOutput: '24  |  Solution: 48*cos(x) + 24*x^2 - 48',
        blanks: [
          { id: 'b1', before: 'K = ', answer: '48/gamma(3)', after: ';', hint: 'Power t^2 -> gamma(2+1) = gamma(3)' },
          { id: 'b2', before: 'disp(', answer: 'simplify(sol)', after: ')', hint: 'simplify(sol)' },
        ],
      },
    ],
  },
];
