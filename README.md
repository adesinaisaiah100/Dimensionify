# 📐 Dimensionify

> **An Agentic Engineering Tool for Converting 2D Blueprints into Parametric 3D CAD Models (B-Rep / STEP)**

---

## 🌟 The Vision

In mechanical engineering and manufacturing, legacy 2D blueprints and orthographic drawings are abundant, but modern CNC machining, simulation, and CAD workflows require clean 3D parametric models. 

**Dimensionify** bridges this gap. Unlike standard AI 3D generators that output non-parametric, "dumb" surface meshes (like STL or OBJ files), Dimensionify deploys a **Multi-Agent AI Engineering Pipeline** that generates clean, fully parameterized **STEP / B-Rep models** using Python's `build123d` CAD library.

---

## 🧠 Core Engineering Philosophy

1. **Parametric Over Meshes**: We do not generate polygon approximations. We generate explicit CAD code with parameters (length, width, hole diameters, fillet radii) so that mechanical engineers can easily tweak tolerances and maintain design intent.
2. **Agentic Team Workflows**: Converting complex engineering drawings cannot be solved by a single LLM prompt. We use a multi-agent system powered by **Gemini 2.5** that mimics a human engineering department: Extraction, Coding, and Quality Assurance.

---

## 🔄 Multi-Agent System Architecture

```
+-------------------------------------------------------+
|                 2D Blueprint / Drawing                |
+---------------------------+---------------------------+
                            |
                            v
+-------------------------------------------------------+
|  1. Vision Extractor Agent (Gemini 2.5)               |
|     - Parses orthographic views, dimensions & geometry|
|     - Dynamic crop/zoom for complex/unreadable areas  |
+---------------------------+---------------------------+
                            |
                            | Extracted JSON Constraints
                            v
+-------------------------------------------------------+
|  2. CAD Coder Agent                                   |
|     - Translates JSON constraints into Python         |
|     - Utilizes 'build123d' parametric library         |
+---------------------------+---------------------------+
                            |
                            | Python Script & STEP Output
                            v
+-------------------------------------------------------+
|  3. QA / Reviewer Agent                               |
|     - Verifies logic & output against original image  |
|     - Hunts for missed tolerances, holes, or conflicts|
+---------------------------+---------------------------+
                            |
        +-------------------+-------------------+
        | (Errors Found)                        | (Passed QA)
        v                                       v
+-----------------------+             +-----------------+
| Force Script Revision |             | Final STEP Model|
| by CAD Coder Agent    |             | Ready for CNC   |
+-----------------------+             +-----------------+
```

---

## 📂 Project Directory Structure

```
Dimensionify/
├── backend/                   # Python AI & CAD Generation Engine
│   ├── extractor.py           # Blueprint parsing & JSON constraint extraction
│   ├── generator.py           # build123d parametric STEP generation engine
│   ├── mounting_plate.step    # Reference test output model
│   └── venv/                  # Python virtual environment (ignored by Git)
├── frontend/                  # Next.js Web Application & CAD Viewer
│   ├── app/                   # App Router pages and layout
│   ├── public/                # Static assets and icons
│   └── package.json           # Frontend dependencies and scripts
├── .gitignore                 # Root gitignore protecting secrets & heavy files
├── AGENTS.md                  # Comprehensive context & instructions for AI Agents
└── README.md                  # This documentation file
```

---

## 🚀 Getting Started

### 1. Backend Setup (Python & CAD Engine)
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install build123d fastapi uvicorn pydantic
```

### 2. Frontend Setup (Next.js UI)
```bash
cd frontend
npm install
npm run dev
```

---

## 🛠️ Work Completed So Far

- [x] **Project Scaffolding**: Initialized unified repository structure with clean separation between Python CAD engine (`backend`) and Next.js UI (`frontend`).
- [x] **Git & Security Setup**: Formulated comprehensive root `.gitignore` to prevent leaking environment secrets (`.env`), Python virtual environments, and Node build directories.
- [x] **Prototype Engine**: Scaffolded baseline python scripts (`extractor.py`, `generator.py`) and generated initial reference STEP files (`mounting_plate.step`).
- [x] **Repository Publication**: Live public repository established on GitHub and collaborative team access granted.

---

## 🎯 Next Engineering Milestones (Current Focus)

1. **Milestone 1: 2.5D Extruded Brackets MVP Schema**  
   Formulate the standardized JSON schema that the Vision Extractor Agent must output for simple 2.5D mechanical parts (e.g., L-brackets, mounting plates with countersunk holes).
2. **Milestone 2: Deterministic CAD Engine Pipeline**  
   Build a robust test harness in `generator.py` that takes raw JSON constraint schemas and deterministically outputs valid, clean STEP files using `build123d`.
3. **Milestone 3: Vision Extractor Integration**  
   Connect Gemini 2.5 vision capabilities to read orthographic drawings and automatically populate the JSON constraint schema.

---

## 👥 Core Team & Contributors

- **Isaiah Adesina** (`adesinaisaiah100`) - Project Lead & Chief Software Architect
- **Aluko Israel** (`ALUKOISREAL`, `alukoisreal007-png`) - Core Engineering Collaborator
