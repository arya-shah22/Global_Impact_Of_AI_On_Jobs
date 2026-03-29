# **Global Impact of AI on Jobs 2030: Analytical Dashboard**
**Author / Project Developer**: Arya Shah — AI Developer | BE in Information Technology
**Date of Publication**: March 2026

---

## **1. Executive Summary**
The "Global Impact of AI on Jobs 2030" project is an interactive data dashboard designed to predict and visualize how Artificial Intelligence will affect 20 distinct professions. Rather than relying on static reports, this tool transforms 3,000 algorithmic data points into accessible, real-time charts. 

Project Highlights:
* **Target Issue**: Mapping the probability of AI automation by the year 2030.
* **Technology**: Python (FastAPI, Pandas) backend; Vanilla JavaScript & Chart.js frontend.
* **Outcome**: A deeply interactive dashboard proving that AI exposure does *not* necessarily equal job replacement, and that specific human-centric jobs remain safe.

---

## **2. Dataset Description**

The foundation of our analysis is a carefully curated dataset containing exactly 3,000 distinct records representing 20 professional trajectories.

### **Dataset Features Table**

| Column Name | Data Type | Description |
| :--- | :--- | :--- |
| **Job_Title** | String | The profession category (e.g., Software Engineer, Teacher). |
| **Average_Salary** | Float | Annual compensation in USD. |
| **Years_Experience** | Integer | Years active in the current field. |
| **Education_Level** | String | Highest degree obtained (High School to PhD). |
| **AI_Exposure_Index** | Float | Rate of daily AI tool usage (0.0 to 1.0). |
| **Tech_Growth_Factor** | Float | Multiplier indicating how fast a field's tech evolves. |
| **Automation_Probability_2030** | Float | The statistical likelihood of full automation. |
| **Risk_Category** | String | Auto-calculated categorical risk (Low, Medium, High). |

---

## **3. Dashboard Visualizations & Graph Explanations**

The primary interface was designed using modern Cyberpunk/Glassmorphism design language. Below is a breakdown of the key visual components and the data they explain.

### **3.1 The Main Interface & Hero Section**
![Hero Section Screenshot](./screenshots/hero_section.png)

* **Design Concept**: The landing page uses neon cyan and ambient glowing typography to engage the user. The background features a sub-surface "circuit board" SVG animation.
* **Interactive Elements**: The rotating "Data Orbs" on the right simulate raw processing logic, visually framing the analytical nature of the project.

### **3.2 Executive Key Performance Indicators (KPIs)**
![KPI Cards Screenshot](./screenshots/kpi_cards.png)

The KPI grid provides immediate macroscopic insights. These are 3D "Flip Cards"—when an executive clicks them, they flip around to reveal the "Why it matters" context.

| KPI Target | Value / Metric | Explanation |
| :--- | :--- | :--- |
| **Total Workers Analyzed** | 3,000 | Confirms the dataset scale and statistical significance. |
| **Average Annual Salary** | ~$89,372 | Establishes the economic baseline across all professions. |
| **Avg Automation Risk** | ~50.2% | Shows that half of the tracked tasks face high disruption probabilities. |
| **Low / High Risk Roles** | 5 Each | Indicates a perfectly balanced polarization of safe vs. vulnerable jobs. |

### **3.3 Risk Distribution & Automation Graphs**
![Automation Charts Screenshot](./screenshots/charts_1.png)

**Graph 1: Risk Distribution (Doughnut Chart)**
* **What it shows**: The overall breakdown of the workforce into three color-coded tiers.
* **Explanation**: 
  * The Red slice (High Risk) represents roles heavily reliant on predictable physical or routine cognitive tasks.
  * The Cyan slice (Low Risk) represents empathetic or highly abstract roles. 
  * This graph proves that there is very little "middle ground" (Amber) in the future workforce.

**Graph 2: Automation by Job (Horizontal Bar Chart)**
* **What it shows**: The precise probability of automation mapped individually to all 20 jobs.
* **Explanation**: The dashed cyan line denotes the `LOW (0.33)` threshold, and the red line represents the `HIGH (0.67)` threshold. The chart makes it crystal clear that Truck Driving and Customer Support are sitting at nearly 83% probability, while Teachers sit below 20%.

### **3.4 Salary & Experience Dynamics**
![Advanced Charts Screenshot](./screenshots/charts_2.png)

**Graph 3: Average Annual Salary vs. Automation Probability**
* **What it shows**: A Scatter Plot mapping exactly how much a job pays versus its likelihood to be automated.
* **Explanation**: 
  * Each dot represents a specific professional archetype.
  * *Critical Finding*: High salaries do not protect workers from AI. We see red dots (High Risk) dispersed horizontally across both low and high-income bands.

**Graph 4: Tech Growth Factor by Job**
* **What it shows**: How rapidly the baseline technology required for a job is evolving.
* **Explanation**: This bar chart establishes a baseline (1.0x). A profession like 'Chef' demonstrates massive growth (1.08x) due to the rapid influx of robotic kitchen automation, forcing workers in that sector to adapt at incredible speeds.

---

## **4. Data Processing & Architecture**

The underlying engine that drives these graphs relies entirely on advanced Python capabilities. 

### **The Caching Pipeline**
Instead of querying a database repeatedly, the system loads the entire dataset into memory at startup.

| Backend Component | Function |
| :--- | :--- |
| **`main.py`** | Spoons JSON data into the Jinja2 template directly on server boot. |
| **`data_loader.py`** | Validates the 3,000 rows, ensuring no missing values or out-of-range salaries exist. |
| **`summary.py`** | Executes native Pandas `groupby` operations to average metrics before sending them to the UI. |

---

## **5. Final Business Insights & Recommendations**

Based on our thorough automated Exploratory Data Analysis (EDA) and the visualized graphs, we present the following core discoveries:

1. **The Automation Paradox:** The "AI Exposure Index" has an almost zero correlation to "Automation Probability." Using AI daily (like an AI Engineer) correlates with *safety*, while jobs that never touch AI (like Truck Drivers) face the highest risk of systemic replacement.
2. **The irrelevance of the Master's Degree:** Education alone yields a marginal ~3.3% salary bump against automation. Upskilling in cross-disciplinary domains (e.g., teaching *with* tech) is infinitely more protective than static degrees.

### **The Three Tiers of 2030 (Risk Table)**

| Risk Tier | Probability Range | Representative Roles | Survival Strategy |
| :--- | :--- | :--- | :--- |
| **High (Red)** | > 67% | Retail, Truck Driving, Customer Support | Massive horizontal reskilling required. |
| **Medium (Amber)** | 33% - 66% | Financial Analyst, Copywriter | AI-augmentation; learning to pilot the AI. |
| **Low (Cyan)** | < 33% | AI Engineer, Teacher, Doctor | Double-down on human empathy and abstract logic. |

---
