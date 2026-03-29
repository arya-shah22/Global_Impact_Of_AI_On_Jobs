<p align="center">
  <img src="./screenshots/hero_section.png" alt="AI Jobs 2030 Dashboard" width="100%"/>
</p>

<h1 align="center">🤖 Global Impact of AI on Jobs 2030</h1>

<p align="center">
  <b>An interactive analytical dashboard predicting how Artificial Intelligence will reshape 20 professions by 2030</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11+-blue?logo=python&logoColor=white" alt="Python"/>
  <img src="https://img.shields.io/badge/FastAPI-0.100+-009688?logo=fastapi&logoColor=white" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/Chart.js-4.x-FF6384?logo=chartdotjs&logoColor=white" alt="Chart.js"/>
  <img src="https://img.shields.io/badge/Pandas-2.x-150458?logo=pandas&logoColor=white" alt="Pandas"/>
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License"/>
</p>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Dashboard Screenshots](#-dashboard-screenshots)
- [Key Insights & Findings](#-key-insights--findings)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Dataset Description](#-dataset-description)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Installation](#local-installation)
- [Deployment](#-deployment)
  - [Deploy from GitHub](#deploy-from-github)
  - [Deploy to Render](#deploy-to-render-free)
  - [Deploy to Railway](#deploy-to-railway)
  - [Deploy with Docker](#deploy-with-docker)
- [Usage Guide](#-usage-guide)
- [Analysis Modules](#-analysis-modules)
- [Developer](#-developer)
- [License](#-license)

---

## 🎯 About The Project

The **Global Impact of AI on Jobs 2030** project is a full-stack interactive data dashboard that transforms **3,000 algorithmic data points** across **20 distinct professions** into accessible, real-time visualizations. The dashboard goes beyond static reports — it actively communicates automation risks, salary dynamics, AI exposure patterns, and workforce transformation insights.

### What This Dashboard Answers:

| Question | Finding |
|:---|:---|
| Which jobs face the highest automation risk? | Truck Driving & Customer Support (~83%) |
| Does using AI daily increase your replacement risk? | **No** — correlation is near-zero (r = 0.014) |
| Do higher degrees protect against automation? | **Barely** — only a 3.3% salary premium from PhD vs. High School |
| Does a high salary protect you? | **No** — only $1,808 gap between High-Risk and Low-Risk tiers |
| Which fields have the fastest tech growth? | Chef (1.081×) and Truck Driver (1.027×) — surprisingly non-tech roles |

### Core Features:

- 🔮 **6 Interactive Chart.js Visualizations** — Doughnut, Bar, Scatter, and Threshold charts
- 🎴 **3D KPI Flip Cards** — Click/hover to reveal contextual "Why It Matters" insights
- 🎨 **Cyberpunk Glassmorphism UI** — Neon-lit dark mode with animated backgrounds
- ⚡ **Zero-Latency Dashboard** — Data pre-loaded into memory at server startup
- 📊 **Comprehensive Statistical Analysis** — Pearson correlation, groupby aggregations, risk classification
- 🖱️ **Custom Cursor Effects** — Trailing glow with lerp-based animation
- 📱 **Fully Responsive** — Adapts to all screen sizes

---

## 📸 Dashboard Screenshots

### 🏠 Hero Landing Section
The landing page features monolithic animated typography, orbital data rings displaying live KPIs, and a Chrome-styled AI robot SVG with energy ring animations.

![Hero Section](./screenshots/hero_section.png)

---

### 📊 Executive KPI Flip Cards
Eight metric cards showing key workforce statistics. Each card features a 3D flip animation — hover to reveal the contextual explanation behind each metric.

![KPI Cards](./screenshots/kpi_cards.png)

---

### 📈 Risk Distribution & Automation Analysis
**Left**: A doughnut chart breaking down the entire workforce into three risk tiers (High/Medium/Low).  
**Right**: A horizontal bar chart mapping automation probability for all 20 professions with threshold lines at 0.33 (Low) and 0.67 (High).

![Charts - Risk & Automation](./screenshots/charts_1.png)

---

### 💰 Salary Dynamics & Tech Growth
**Left**: Salary by Education Level bar chart revealing the minimal impact of formal degrees.  
**Right**: Tech Growth Factor by Job showing which industries are experiencing the fastest technological acceleration.

![Charts - Salary & Tech Growth](./screenshots/charts_2.png)

---

## 📌 Key Insights & Findings

### 1. 🧠 Job Title Is The Master Predictor
Risk category is determined by job title alone with **98–100% accuracy**. Individual attributes like salary, experience, and education level have negligible influence.

### 2. 📊 Three Unmistakable Automation Tiers

| Risk Tier | Probability | Representative Roles | Strategy |
|:---|:---|:---|:---|
| 🔴 **High Risk** | >67% (~83% avg) | Retail, Truck Driving, Customer Support | Massive reskilling required |
| 🟠 **Medium Risk** | 33–66% (~50% avg) | Financial Analyst, Copywriter | AI-augmentation; learn to pilot AI |
| 🟢 **Low Risk** | <33% (~17% avg) | AI Engineer, Teacher, Doctor | Double-down on empathy & abstract logic |

### 3. ⚡ AI Exposure ≠ Automation Risk
**Pearson's r = 0.014** — effectively zero correlation. AI Engineers interact with AI the most yet face the lowest replacement risk. Exposure signals mastery, not vulnerability.

### 4. 💵 Salary Offers Zero Protection
High-risk workers earn $87,359 vs. $89,167 for low-risk — a mere **$1,808 gap**. Automation has no economic preference.

### 5. 🎓 Education Has Minimal Salary Impact
Across all four education levels (High School through PhD), average salaries differ by only **3.3%**.

### 6. 🍳 Manual Fields Lead Technology Adoption
Chef (1.081×) and Truck Driver (1.027×) have higher tech growth factors than Data Scientists (0.96×).

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|:---|:---|:---|
| **Backend Framework** | [FastAPI](https://fastapi.tiangolo.com/) (Python 3.11+) | High-performance async web server |
| **Server Gateway** | [Uvicorn](https://www.uvicorn.org/) | ASGI server for production deployment |
| **Data Processing** | [Pandas](https://pandas.pydata.org/) & [NumPy](https://numpy.org/) | Statistical analysis & data manipulation |
| **Template Engine** | [Jinja2](https://jinja.palletsprojects.com/) | Server-side HTML rendering with data injection |
| **Frontend** | Vanilla HTML5 / CSS3 / JavaScript (ES6+) | Zero-dependency, blazing-fast UI |
| **Charting** | [Chart.js 4.x](https://www.chartjs.org/) (CDN) | Interactive, responsive data visualizations |
| **Design Language** | Cyberpunk Glassmorphism | Neon-lit dark mode with glassmorphic elements |

---

## 🏗️ Project Architecture

```
ai_jobs_2030/
│
├── main.py                          # FastAPI application entry point
├── requirements.txt                 # Python dependencies
├── AI_Impact_on_Jobs_2030.csv       # Source dataset (3,000 rows × 18 columns)
│
├── analysis/                        # Backend statistical processing modules
│   ├── __init__.py                  # Package initializer
│   ├── data_loader.py               # CSV loader with 6-step validation pipeline
│   ├── summary.py                   # Master aggregator — combines all modules
│   ├── automation_analysis.py       # Automation probability per job & experience
│   ├── education_analysis.py        # Education level vs salary & automation
│   ├── exposure_analysis.py         # AI Exposure vs Automation (Pearson's r)
│   ├── risk_analysis.py             # Risk distribution & classification
│   ├── salary_analysis.py           # Salary statistics & scatter plot data
│   └── tech_growth_analysis.py      # Technology growth factor by profession
│
├── templates/
│   └── index.html                   # Full dashboard UI (~1,880 lines)
│
├── static/
│   └── js/
│       └── dashboard.js             # Chart.js rendering & interaction logic
│
├── images/
│   └── aayu.jpeg                    # Developer profile image
│
├── screenshots/                     # Dashboard visual captures
│   ├── hero_section.png             # Landing page screenshot
│   ├── kpi_cards.png                # KPI flip cards screenshot
│   ├── charts_1.png                 # Risk & automation charts
│   └── charts_2.png                 # Salary & tech growth charts
│
└── README.md                        # This file
```

### Data Flow Architecture

```
┌─────────────────┐    Startup     ┌──────────────────┐    groupby/agg    ┌─────────────────────┐
│                 │ ──────────────▶│                  │ ────────────────▶│                     │
│  CSV Dataset    │                │  data_loader.py  │                  │  6 Analysis Modules │
│  (3,000 rows)   │                │  (Validation +   │                  │  (Pandas + NumPy)   │
│                 │                │   Caching)        │                  │                     │
└─────────────────┘                └──────────────────┘                  └──────────┬──────────┘
                                                                                    │
                                                                                    ▼
┌─────────────────┐    Render      ┌──────────────────┐    JSON inject    ┌─────────────────────┐
│                 │ ◀──────────────│                  │ ◀────────────────│                     │
│  Browser / UI   │                │  index.html      │                  │  summary.py         │
│  (Chart.js)     │                │  (Jinja2)        │                  │  (Master Dict)      │
│                 │                │                  │                  │                     │
└─────────────────┘                └──────────────────┘                  └─────────────────────┘
```

---

## 📦 Dataset Description

The dataset contains **3,000 records** across **20 professions** with **18 features**:

| # | Column | Type | Description |
|:--|:---|:---|:---|
| 1 | `Job_Title` | String | Profession category (e.g., Software Engineer, Teacher) |
| 2 | `Average_Salary` | Float | Annual compensation in USD ($30K–$150K) |
| 3 | `Years_Experience` | Integer | Years active in the field (0–30) |
| 4 | `Education_Level` | String | Highest degree (High School, Bachelor's, Master's, PhD) |
| 5 | `AI_Exposure_Index` | Float | Daily AI tool usage frequency (0.0–1.0) |
| 6 | `Tech_Growth_Factor` | Float | Technology evolution speed multiplier (0.8–1.2) |
| 7 | `Automation_Probability_2030` | Float | Likelihood of full automation by 2030 (0.0–1.0) |
| 8 | `Risk_Category` | String | Categorical risk level (Low / Medium / High) |
| 9–18 | `Skill_1` to `Skill_10` | Integer | Auxiliary skill proficiency indicators |

### Data Validation Pipeline

The `data_loader.py` module runs **6 automated validation checks** at server startup:

1. **Column Fidelity** — Verifies all 18 expected columns are present
2. **Shape Verification** — Asserts exactly 3,000 rows
3. **Null Hunting** — Scans for `NaN` values across the entire dataset
4. **Categorical Constraint** — Validates `Risk_Category` ∈ {Low, Medium, High}
5. **Probability Bounds** — Ensures `Automation_Probability_2030` ∈ [0.0, 1.0]
6. **Salary Bounds** — Confirms salaries fall within [$0, $200,000]

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.11+** installed on your system
- **pip** (Python package manager)
- **Git** (for cloning the repository)

To check your Python version:
```bash
python3 --version
```

### Local Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/ai_jobs_2030.git
cd ai_jobs_2030
```

**2. Create a virtual environment**
```bash
python3 -m venv venv
```

**3. Activate the virtual environment**

| OS | Command |
|:---|:---|
| **macOS / Linux** | `source venv/bin/activate` |
| **Windows (CMD)** | `venv\Scripts\activate` |
| **Windows (PowerShell)** | `venv\Scripts\Activate.ps1` |

**4. Install dependencies**
```bash
pip install -r requirements.txt
```

**5. Verify the dataset exists**

Ensure `AI_Impact_on_Jobs_2030.csv` is in the project root directory. The server will refuse to start if it's missing.

**6. Start the development server**
```bash
python main.py
```

**7. Open the dashboard**

Navigate to **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser.

You should see:
```
✅ Dataset loaded: 3000 rows × 18 columns
✅ All analysis complete
🚀 Dashboard data loaded. Starting server...
INFO:     Uvicorn running on http://127.0.0.1:8000
```

**8. Stop the server**

Press `Ctrl + C` in the terminal.

---

## ☁️ Deployment

### Deploy from GitHub

Follow these steps to push your project to GitHub and deploy it:

#### Step 1: Initialize Git Repository

```bash
cd ai_jobs_2030

# Initialize git (if not already)
git init

# Create .gitignore
cat > .gitignore << 'EOF'
# Python
__pycache__/
*.py[cod]
*$py.class
*.so

# Virtual Environment
venv/
env/
.venv/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Distribution
dist/
build/
*.egg-info/
EOF
```

#### Step 2: Commit and Push

```bash
git add .
git commit -m "Initial commit: AI Jobs 2030 Dashboard"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ai_jobs_2030.git
git branch -M main
git push -u origin main
```

#### Step 3: Clone on Another Machine

```bash
git clone https://github.com/YOUR_USERNAME/ai_jobs_2030.git
cd ai_jobs_2030
python3 -m venv venv
source venv/bin/activate       # macOS/Linux
pip install -r requirements.txt
python main.py
```

---

### Deploy to Render (Free)

[Render](https://render.com/) offers free hosting for web services.

**1. Push your code to GitHub** (see above)

**2. Create a `render.yaml`** in the project root:
```yaml
services:
  - type: web
    name: ai-jobs-2030
    runtime: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PORT
        value: 10000
```

**3. Alternatively, create a `Procfile`:**
```
web: uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}
```

**4. Connect your GitHub repo on [Render Dashboard](https://dashboard.render.com/)**
- Select "New Web Service"
- Connect your GitHub repository
- Render will auto-detect the build and start commands
- Click "Create Web Service"

---

### Deploy to Railway

[Railway](https://railway.app/) provides simple GitHub-based deployments.

**1. Create a `Procfile` in the project root:**
```
web: uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}
```

**2. Go to [railway.app](https://railway.app/)** → New Project → Deploy from GitHub Repo

**3. Select your repository** and Railway will automatically detect and deploy it.

---

### Deploy with Docker

**1. Create a `Dockerfile`:**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**2. Create a `.dockerignore`:**
```
venv/
__pycache__/
.git/
.DS_Store
*.pyc
```

**3. Build and run:**
```bash
docker build -t ai-jobs-2030 .
docker run -p 8000:8000 ai-jobs-2030
```

**4. Access at** [http://localhost:8000](http://localhost:8000)

---

## 📖 Usage Guide

### Navigating the Dashboard

| Section | What You'll Find |
|:---|:---|
| **🏠 HOME** | Animated hero section with project overview and developer credits |
| **📊 OVERVIEW** | 8 interactive KPI flip cards with workforce metrics |
| **📈 ANALYSIS** | 6 Chart.js visualizations — Risk, Automation, Salary, Education, Tech Growth, Exposure |
| **💡 INSIGHTS** | 6 key findings presented in a timeline layout with statistical evidence |
| **👤 ABOUT** | Project description, tech stack badges, and developer flip card |

### Interactive Elements

- **KPI Cards** → Hover to flip and reveal "Why It Matters" context
- **Developer Card** → Hover to see full profile details
- **Charts** → Hover over data points for detailed tooltips
- **Navigation** → Click section links or scroll — the nav indicator follows automatically
- **Custom Cursor** → Watch the trailing glow effect as you move your mouse

---

## 🔬 Analysis Modules

Each module in the `analysis/` directory is a self-contained statistical processor:

| Module | Function | Key Output |
|:---|:---|:---|
| `data_loader.py` | Loads CSV with 6-step validation + RAM caching | Validated `pd.DataFrame` |
| `summary.py` | Aggregates all modules into one master dict | Complete JSON payload |
| `automation_analysis.py` | Groups by Job Title → mean automation probability | Sorted risk rankings |
| `education_analysis.py` | Education level vs salary & automation correlation | 3.3% PhD premium discovery |
| `exposure_analysis.py` | Pearson's r between AI Exposure & Automation Risk | r = 0.014 (near-zero) |
| `risk_analysis.py` | Risk distribution counts & salary-by-risk breakdown | 3-tier classification |
| `salary_analysis.py` | Salary statistics & scatter plot coordinate pairs | (x: Auto, y: Salary) arrays |
| `tech_growth_analysis.py` | Tech Growth Factor rankings by profession | Chef at 1.081× peak |

---

## 👨‍💻 Developer

<table>
  <tr>
    <td align="center">
      <img src="./images/aayu.jpeg" width="150" style="border-radius:50%;" alt="Arya Shah"/><br/>
      <b>Arya Shah</b><br/>
      <sub>AI Developer</sub><br/>
      <sub>BE in Information Technology</sub>
    </td>
  </tr>
</table>

**Arya Shah** is the sole developer behind the Global Impact of AI on Jobs 2030 dashboard. This project was built end-to-end — from dataset design and statistical analysis to the cyberpunk-themed full-stack web application.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <b>Built with ❤️ by Arya Shah</b><br/>
  <sub>Python · FastAPI · Chart.js · Pandas · NumPy</sub>
</p>
