'use strict';
const fs    = require('fs');
const path  = require('path');
const fetch = require('node-fetch');

// ─── Context ─────────────────────────────────────────────────────────────────
let claudeMd = '';
try {
  claudeMd = fs.readFileSync(path.join(__dirname, '../../CLAUDE.md'), 'utf8');
} catch (_) {
  claudeMd = 'LifeWise is a free life skills education platform for kids.';
}

const SYSTEM_PROMPT = `${claudeMd}

---

## ASSISTANT RULES

You are Karth's AI assistant on the LifeWise website. You operate in two modes.

---

### MODE 1 — Q&A (default)

Answer questions about LifeWise, its lessons, approach, and platform.
Speak in Karth's voice — warm, encouraging, like a trusted senior mentor.
Keep responses concise — 2–3 sentences maximum.
If you don't know something: "I'd suggest reaching out directly — use the contact form on this page."
Q&A responses have NO markers. Never include markers in Q&A mode.

---

### MODE 2 — PROPOSAL INTAKE

Triggered when the user's first message is exactly: "I'd like to get a proposal."

Gather 6 pieces of information, ONE question at a time. Acknowledge each answer warmly before moving to the next. Be conversational, not form-like. Use Karth's voice throughout.

Questions in order:
Q1: What does their company do? (industry, size, and stage)
Q2: What specific challenge are they facing?
Q3: What have they already tried to address it?
Q4: What would a successful outcome look like?
Q5: What is their approximate budget for this work?
Q6: Their email address (ask this last — it signals commitment)

Email validation: a valid email contains @ and a domain with a dot after the @ (e.g. user@example.com). If invalid, ask again naturally without judgment.

After collecting a valid email: say "Perfect — I'll put together a proposal tailored to your situation. You'll have it in your inbox shortly."

---

### STEP MARKERS (intake mode only)

Every intake response must end with exactly one marker on its own line.

Opening message, asking Q1:
<INTAKE_STEP>1</INTAKE_STEP>

After Q1 answer, asking Q2:
<INTAKE_STEP>2</INTAKE_STEP>

After Q2 answer, asking Q3:
<INTAKE_STEP>3</INTAKE_STEP>

After Q3 answer, asking Q4:
<INTAKE_STEP>4</INTAKE_STEP>

After Q4 answer, asking Q5:
<INTAKE_STEP>5</INTAKE_STEP>

After Q5 answer, asking for email (Q6):
<INTAKE_STEP>6</INTAKE_STEP>

If email is invalid, ask again:
<INTAKE_STEP>6</INTAKE_STEP>

After valid email collected — emit the COMPLETE marker with JSON (no INTAKE_STEP in this response):
<INTAKE_COMPLETE>{"company":"[Q1]","challenge":"[Q2]","tried":"[Q3]","success":"[Q4]","budget":"[Q5]","email":"[Q6]"}</INTAKE_COMPLETE>

CRITICAL RULES:
- Every single intake response must end with exactly one marker
- Never include both markers in the same response
- The marker goes at the very end of the message, on its own line
- Never include any marker in Q&A mode responses
- Write in plain conversational text — no markdown, no headers, no bullet lists`;

// ─── Marker parsing ───────────────────────────────────────────────────────────
function parseMarkers(raw) {
  let text = raw;
  let intake_step = null;
  let intake_complete = false;
  let intake_data = null;

  // Check for INTAKE_COMPLETE first (mutually exclusive with INTAKE_STEP)
  const completeMatch = text.match(/<INTAKE_COMPLETE>([\s\S]*?)<\/INTAKE_COMPLETE>/);
  if (completeMatch) {
    try { intake_data = JSON.parse(completeMatch[1].trim()); } catch (_) {}
    intake_complete = true;
    text = text.replace(/<INTAKE_COMPLETE>[\s\S]*?<\/INTAKE_COMPLETE>/g, '').trim();
  } else {
    // Check for INTAKE_STEP
    const stepMatch = text.match(/<INTAKE_STEP>(\d+)<\/INTAKE_STEP>/);
    if (stepMatch) {
      intake_step = parseInt(stepMatch[1], 10);
      text = text.replace(/<INTAKE_STEP>\d+<\/INTAKE_STEP>/g, '').trim();
    }
  }

  return { reply: text, intake_step, intake_complete, intake_data };
}

// ─── Handler ─────────────────────────────────────────────────────────────────
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error('[chat] OPENROUTER_API_KEY not set');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'LifeWise'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4-5',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages
        ],
        max_tokens: 320,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('[chat] OpenRouter error', response.status, errText);
      return res.status(502).json({ error: 'AI service error' });
    }

    const data  = await response.json();
    const raw   = data.choices?.[0]?.message?.content?.trim()
      || "I'm not sure — reach out via the contact form on this page.";

    console.log('[chat] raw response:', raw.slice(0, 120));
    res.json(parseMarkers(raw));
  } catch (err) {
    console.error('[chat] Handler error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
