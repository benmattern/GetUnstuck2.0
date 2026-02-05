# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


I’ve written it to work for:

* future you (context recall)
* collaborators
* cautious readers (legal / scope clarity)
* open-source–adjacent audiences (without oversharing internals)

---

# 🧭 Unstuck 2.0

**Unstuck 2.0** is a **non-clinical, motivational decision-support tool** designed to help people navigate moments of distraction, low motivation, or self-defeating habits — *in the moment*, when choices matter.

It is **not** a diagnostic or therapeutic system.
It does **not** provide medical or mental-health advice.

Instead, Unstuck helps users:

* Pause impulsive behavior
* Reflect on what actually matters
* Surface internal friction or resistance
* Regain focus, clarity, and momentum
* Make a better *next* choice — not a permanent self-judgment

---

## 🚫 Explicit Scope & Guardrails (Important)

Unstuck 2.0 **does not**:

* Diagnose mental health conditions
* Treat or cure anxiety, depression, addiction, or illness
* Replace professional medical, psychological, or therapeutic care
* Promise long-term outcomes or behavioral change

If a user’s needs exceed motivational or habit-support contexts, the system is intentionally designed to **avoid interpretation, labeling, or analysis** and encourage seeking appropriate external support.

### Language Philosophy

We deliberately avoid clinical framing.

**Preferred language**

* signals, patterns, tendencies
* energy, friction, resistance
* reflection, re-orientation, check-in

**Avoided language**

* diagnosis, disorder, symptoms
* treatment, therapy, cure
* clinical authority or certainty

Signals represent **provisional beliefs**, not truths.

> “This suggests you *may be experiencing* low energy right now”
> not
> “You are depressed.”

---

## 🎯 Core Use Cases

Unstuck 2.0 is designed for moments like:

* *“I’m craving a drink / junk food / doom-scrolling, and I know it won’t help.”*
* *“I feel scattered — help me reset and focus on what matters today.”*
* *“I want to get motivated and anticipate roadblocks before they hit.”*

It is a **companion for moments of choice**, not a system of record for mental health.

---

## 🧠 Architectural Paradigm

Unstuck 2.0 is **not a form builder**.

It is a **graph-driven, state-based question engine**.

### Core Shift

From:

> Linear forms with predefined flows

To:

> A decision graph where questions gather evidence and routing is policy-driven

### Key Principles

* Questions are **nodes**, not steps
* Answers do **not** control navigation
* Answers emit **signals** (derived meaning)
* Signals accumulate over time
* Multiple paths can converge
* Insight is **delayed**, not assumed
* Flow is **state-driven**, not category-driven

---

## 🏗️ Four-Layer Frontend Architecture

### 1️⃣ Question Content (Pure Data)

* All questions live in a single data structure
* Questions define:

  * `id`
  * `prompt`
  * `type`
  * `options` (if applicable)
  * metadata (future): `tags`, `emits`, `prerequisites`
* **No routing or logic** inside questions

> Questions describe *what can be asked*, not *when or why*.

---

### 2️⃣ Answer UI (Interaction Primitives)

* One component per interaction type:

  * Rating
  * Multi-select
  * Single-select
  * Toggle
  * Text
* Responsibilities:

  * Render UI
  * Manage local draft state (if needed)
  * Emit normalized **Answer Events**
* No routing or signal logic

> **UI captures events. Nothing more.**

---

### 3️⃣ State & Signal Engine (Reducer)

Answers are treated as **immutable events**, not mutable fields.

A reducer converts:

```
(previous engine state + answer event)
→ next engine state
```

#### Engine State Includes

* `answers` (event history)
* `signals` (scored, provisional beliefs)

Example:

```js
energy_low: 0.6
avoidance_present: 0.4
focus_high: 0.7
```

Signals:

* Accumulate evidence
* Support thresholds and decay
* Enable convergence across flows
* Are **heuristics**, not diagnoses

---

### 4️⃣ Router (Decision Policy)

Routing is **centralized and deterministic (initially)**.

The router:

1. Filters eligible nodes (constraints, prerequisites, fatigue)
2. Scores candidates by:

   * relevance to current signals
   * information gain
   * pacing / fatigue
3. Selects the next node

```js
const nextNode = getNextNode(engineState)
setCurrentQuestion(nextNode)
```

> **The router applies policy.**

---

## 🧩 Composite Screens

Some nodes intentionally bundle:

* 1 main question
* 2–3 sub-questions
* A single “Next” commit

These are:

* Treated as atomic transactions
* Allowed to emit multiple signals
* Fully compatible with the engine model
* Not special-case hacks

---

## 🔒 Two Critical Design Decisions

### 1. Answers Are Immutable Events

* Enables replay and backtracking
* Supports analytics and debugging
* Prevents tangled state mutations

### 2. Routing Starts Deterministic

* Easier reasoning and testing
* Easier debugging
* Randomness can be layered later

---

## 🪲 Debuggability (Strongly Recommended)

To prevent opaque behavior, the engine should expose dev-only visibility:

* Current signals + scores
* Eligible next nodes
* Router scoring breakdown
* Why the chosen node won

This keeps the system:

* Understandable
* Auditable
* Evolvable

---

## ⏱️ Current Status & Next Iteration

### Existing

* Working React prototype (Vite)
* Button-based interaction primitives
* Linear navigation (index-based)
* Centralized UI state

### Next Iteration Focus

* Signal schema + reducer
* Answer → signal mapping (`emits`)
* Router v1 (eligibility + scoring)
* Refactor navigation off index-based flow
* Basic debug visibility

**Estimated scope:** ~14–21 hours
This work compounds — future iterations accelerate significantly.

---

## 🧠 Mental Model (Keep This Front and Center)

> **UI captures events**
> **Signals represent provisional beliefs**
> **The router applies motivational policy**

Unstuck 2.0 exists to help people choose better **right now** — not to explain who they are.

---
