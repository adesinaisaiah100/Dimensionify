# 🤖 AGENTS.md: AI Coding Assistant & Team Collaboration Protocol

> **CRITICAL INSTRUCTIONS FOR AI AGENTS (Cursor, Antigravity, Claude, Copilot, etc.)**  
> If you are an AI coding assistant working on this repository with **Isaiah Adesina** or **Aluko Israel**, you MUST read and follow the guidelines in this document before writing any code or modifying the repository architecture.

---

## 1. 🎯 Project Overview & Core Mission

**Dimensionify** is a specialized engineering software system designed to convert 2D orthographic mechanical drawings and blueprints into **Parametric 3D CAD Models** (specifically B-Rep / STEP format).

### The Golden Rule of Dimensionify
> **NEVER GENERATE STATIC OR "DUMB" SURFACE MESHES (STL, OBJ, PLY) WHEN A PARAMETRIC CAD MODEL IS REQUESTED.**  

Our entire value proposition relies on preserving **engineering intent**. When converting drawings, we generate Python scripts utilizing the **`build123d`** parametric CAD library. This ensures that every extrusion, hole diameter, fillet radius, and chamfer is defined by explicit mathematical parameters that mechanical engineers can inspect and edit.

---

## 2. 🏗️ Architecture & Technology Stack

The project is split into two primary subsystems:

```
Dimensionify/
├── backend/    # Python 3.10+ (FastAPI, build123d, Pydantic, AI Orchestration)
└── frontend/   # Next.js 15+ (TypeScript, App Router, React, CSS Modules/Tailwind)
```

### Backend (`/backend`)
- **CAD Engine**: Python with **`build123d`** for parametric B-Rep solid modeling and STEP file export.
- **AI Orchestration**: Multi-agent system utilizing **Gemini 2.5** models.
- **API Layer**: FastAPI serving JSON constraint schemas, CAD script generation endpoints, and 3D file downloads.

### Frontend (`/frontend`)
- **Web Application**: Built with **Next.js (App Router)** and **TypeScript**.
- **CAD Visualization**: Integrated web-based 3D viewer (e.g., Three.js / CAD Viewer integration) to allow engineers to inspect generated STEP models directly in the browser.
- **Styling**: Vanilla CSS / modern design tokens prioritizing clean, premium, state-of-the-art aesthetics (glassmorphism, curated dark modes, smooth micro-interactions).

---

## 3. 🤖 The Multi-Agent AI Pipeline (Domain Knowledge)

When implementing or modifying AI logic in `/backend`, adhere to our 3-agent architecture:

1. **Vision Extractor Agent**:
   - Takes 2D blueprint images as input.
   - Outputs a validated **JSON Constraint Schema** detailing orthographic views, bounding dimensions, hole coordinates, tolerances, and geometric relations.
   - *Special Capability*: If a drawing section is blurry or dense, this agent triggers a dynamic crop-and-zoom loop to re-inspect the sub-region at high resolution.
2. **CAD Coder Agent**:
   - Takes the JSON Constraint Schema as input.
   - Synthesizes clean, well-commented, idiomatic Python code using `build123d`.
   - Executes the script locally in a sandbox to generate the `.step` file.
3. **QA / Reviewer Agent**:
   - Inspects the generated CAD script logic and rendered output against the original blueprint.
   - Identifies discrepancies (e.g., missing counterbores, incorrect extrusion depths, tolerance collisions).
   - If errors exist, it rejects the build and forces the CAD Coder Agent to revise the script.

---

## 4. 📜 What We Have Built So Far (Changelog & Status)

As of **July 2026**, the following baseline infrastructure has been established:
- **Repository Unification**: Cleaned up legacy nested `.git` folders in `/frontend` to maintain a single unified Git repository.
- **Security & Secrets**: Configured root `.gitignore` to prevent committing virtual environments (`venv/`), secrets (`.env`), and heavy node build artifacts (`node_modules/`, `.next/`).
- **Initial Prototyping**: Scaffolded initial files in `/backend` (`extractor.py`, `generator.py`, and test model `mounting_plate.step`).
- **Team Setup**: Live on GitHub (`adesinaisaiah100/Dimensionify`) with **Aluko Israel** integrated as a core collaborator.

---

## 5. 🚀 Immediate Roadmap (What You Should Work On Next)

When assisting a user on this codebase, align your tasks with our prioritized backlog:

- [ ] **Milestone 1: Define 2.5D Part JSON Schema**  
  Create a formal Pydantic schema in `/backend` representing 2.5D extruded parts (brackets, plates, flanges).
- [ ] **Milestone 2: Deterministic STEP Generator Harness**  
  Implement a robust function in `generator.py` that accepts the JSON schema and deterministically constructs the `build123d` part and exports `.step`.
- [ ] **Milestone 3: Gemini Vision Extraction Integration**  
  Build the prompt and structured output parser in `extractor.py` using Gemini 2.5 to extract the JSON schema from sample drawings.
- [ ] **Milestone 4: Web 3D Viewer Integration**  
  Enhance `/frontend` to allow uploading a 2D blueprint and viewing the returned STEP/B-Rep model in real-time.

---

## 6. ⚠️ Operational Rules for AI Agents

1. **Aesthetics & UI Quality**: Whenever building or modifying `/frontend` interfaces, do NOT produce generic, basic MVPs. Use vibrant colors, sleek dark modes, modern typography, and smooth micro-animations.
2. **No Hacky Patches**: Never add temporary workarounds (like hardcoding file paths or bypassing validation checks) without explicit user consent. Present production-ready architectural solutions.
3. **Visual Communication**: When presenting plans or summarizing code changes to the developer, use structured Markdown tables, ASCII flowcharts, and clear status indicators (🟢, 🟡, 🔴).
4. **Command Execution**: If you have terminal access, execute standard development commands (`git status`, `npm run dev`, python scripts) directly when needed to validate your work.
