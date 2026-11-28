import { Router } from "express";

export const profiles = Router();

// Greeting echoes the name into HTML without encoding.
profiles.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

// Preferences are merged recursively from the request body, including "__proto__" keys.
export function deepMerge(target: any, source: any): any {
  for (const key of Object.keys(source)) {
    if (typeof source[key] === "object" && source[key] !== null) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const preferences: Record<string, any> = {};
profiles.post("/preferences/:user", (req, res) => {
  preferences[req.params.user] = deepMerge(preferences[req.params.user] || {}, req.body);
  res.json(preferences[req.params.user]);
});

// Fee calculator evaluates a formula sent by the client.
profiles.post("/fees/preview", (req, res) => {
  const total = eval(req.body.formula);
  res.json({ total });
});

// Email check uses a regular expression with nested quantifiers on user input.
profiles.get("/validate-email", (req, res) => {
  const ok = /^([a-zA-Z0-9]+)*@example\.com$/.test(req.query.email as string);
  res.json({ ok });
});
