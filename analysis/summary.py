"""
Summary — Aggregates ALL analysis into one master dict for the AI Jobs 2030 dashboard.
"""

from analysis.risk_analysis import get_risk_distribution, get_risk_by_job, get_salary_by_risk
from analysis.automation_analysis import get_automation_by_job, get_automation_by_experience, get_automation_stats
from analysis.salary_analysis import get_salary_by_job, get_salary_stats, get_salary_vs_automation
from analysis.education_analysis import get_salary_by_education, get_automation_by_education, get_education_stats
from analysis.tech_growth_analysis import get_tech_growth_by_job, get_tech_growth_stats
from analysis.exposure_analysis import get_exposure_vs_automation, get_exposure_by_job


def _safe_call(func, label):
    """Safely call an analysis function, returning empty dict on failure."""
    try:
        return func()
    except Exception as e:
        print(f"⚠️ Warning: {label} failed: {e}")
        return {}


def get_all_data() -> dict:
    """
    Call every function from every analysis module and return one large master dict.
    Each call is wrapped in error handling so the server starts even if one fails.

    Returns:
        dict containing all analysis results organized by category.
    """
    # --- Risk Analysis ---
    risk_distribution = _safe_call(get_risk_distribution, "risk distribution")
    risk_by_job = _safe_call(get_risk_by_job, "risk by job")
    salary_by_risk = _safe_call(get_salary_by_risk, "salary by risk")

    # --- Automation Analysis ---
    automation_by_job = _safe_call(get_automation_by_job, "automation by job")
    automation_by_exp = _safe_call(get_automation_by_experience, "automation by experience")
    automation_stats = _safe_call(get_automation_stats, "automation stats")

    # --- Salary Analysis ---
    salary_by_job = _safe_call(get_salary_by_job, "salary by job")
    salary_stats = _safe_call(get_salary_stats, "salary stats")
    salary_vs_auto = _safe_call(get_salary_vs_automation, "salary vs automation")

    # --- Education Analysis ---
    edu_salary = _safe_call(get_salary_by_education, "education salary")
    edu_automation = _safe_call(get_automation_by_education, "education automation")
    edu_stats = _safe_call(get_education_stats, "education stats")

    # --- Tech Growth Analysis ---
    tech_by_job = _safe_call(get_tech_growth_by_job, "tech growth by job")
    tech_stats = _safe_call(get_tech_growth_stats, "tech growth stats")

    # --- Exposure Analysis ---
    exposure_vs_auto = _safe_call(get_exposure_vs_automation, "exposure vs automation")
    exposure_by_job = _safe_call(get_exposure_by_job, "exposure by job")

    # --- Global KPIs (with safe fallbacks) ---
    global_kpis = {
        "total_records": 3000,
        "total_columns": 18,
        "avg_salary": salary_stats.get("mean", 89372),
        "avg_automation_pct": round(automation_stats.get("overall_avg", 0.502) * 100, 1),
        "high_risk_jobs": 5,
        "low_risk_jobs": 5,
        "correlation_r": exposure_vs_auto.get("correlation_r", 0.014),
        "education_gap_pct": edu_stats.get("salary_gap_pct", 3.3),
        "top_tech_growth_job": tech_stats.get("max_job", "Chef"),
        "top_tech_growth_value": tech_stats.get("max_value", 1.081)
    }

    print("✅ All analysis complete")

    return {
        "risk": {
            "distribution": risk_distribution,
            "by_job": risk_by_job,
            "salary_by_risk": salary_by_risk
        },
        "automation": {
            "by_job": automation_by_job,
            "by_experience": automation_by_exp,
            "stats": automation_stats
        },
        "salary": {
            "by_job": salary_by_job,
            "stats": salary_stats,
            "vs_automation": salary_vs_auto
        },
        "education": {
            "salary": edu_salary,
            "automation": edu_automation,
            "stats": edu_stats
        },
        "tech_growth": {
            "by_job": tech_by_job,
            "stats": tech_stats
        },
        "exposure": {
            "vs_automation": exposure_vs_auto,
            "by_job": exposure_by_job
        },
        "global_kpis": global_kpis
    }
