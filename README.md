# sutura-demo-payments-ts

**Intentionally vulnerable demo application. Do not deploy. Contains no real secrets.**

A small TypeScript / Express payments API used to demonstrate TCS Sutura, an AI-assisted
vulnerability remediation console. GitHub code scanning (CodeQL) and Dependabot report the
weaknesses below; fixes arrive as pull requests for human review.

Deliberate weaknesses: string-built SQL, unchecked file paths, shell commands from input,
server-side requests to caller-supplied URLs, open redirect, reflected HTML, prototype
pollution, `eval` of client input, a catastrophic-backtracking regular expression, and
outdated dependencies. There is no exploit code. All data is fictional.
