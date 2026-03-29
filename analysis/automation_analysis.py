"""
Automation Analysis — Automation probability calculations for the AI Jobs 2030 dashboard.
"""

import numpy as np
from analysis.data_loader import load_data


# Color mapping for risk categories
RISK_COLORS = {
    "High": "#ff3b3b",
    "Medium": "#ffaa00",
    "Low": "#00ffe7"
}


def get_automation_by_job() -> dict:
    """
    Get all 20 jobs sorted by average automation probability (LOW to HIGH).

    Returns:
        dict with jobs, probabilities, risk_categories, and color-coded hex values.
    """
    df = load_data()

    # Average automation probability per job
    auto_by_job = df.groupby("Job_Title")["Automation_Probability_2030"].mean()
    auto_by_job = auto_by_job.sort_values(ascending=True)

    # Get dominant risk per job
    risk_by_job = df.groupby("Job_Title")["Risk_Category"].agg(
        lambda x: x.value_counts().index[0]
    )

    jobs = auto_by_job.index.tolist()
    probabilities = [round(v, 3) for v in auto_by_job.values]
    risk_categories = [risk_by_job[j] for j in jobs]
    colors = [RISK_COLORS.get(r, "#ffffff") for r in risk_categories]

    return {
        "jobs": jobs,
        "probabilities": probabilities,
        "risk_categories": risk_categories,
        "colors": colors
    }


def get_automation_by_experience() -> dict:
    """
    Group experience into brackets and compute average automation probability per bracket.

    Brackets: 0-5, 6-10, 11-15, 16-20, 21-25, 26-30 years.

    Returns:
        dict with brackets and avg_automation lists.
    """
    df = load_data()

    brackets = [
        (0, 5, "0-5 yr"),
        (6, 10, "6-10 yr"),
        (11, 15, "11-15 yr"),
        (16, 20, "16-20 yr"),
        (21, 25, "21-25 yr"),
        (26, 30, "26-30 yr"),
    ]

    bracket_labels = []
    avg_automation = []

    for lo, hi, label in brackets:
        subset = df[(df["Years_Experience"] >= lo) & (df["Years_Experience"] <= hi)]
        if len(subset) > 0:
            avg = round(subset["Automation_Probability_2030"].mean(), 3)
        else:
            avg = 0.0
        bracket_labels.append(label)
        avg_automation.append(avg)

    return {
        "brackets": bracket_labels,
        "avg_automation": avg_automation
    }


def get_automation_stats() -> dict:
    """
    Get overall and per-tier average automation probabilities.

    Returns:
        dict with overall_avg, high_tier_avg, medium_tier_avg, low_tier_avg.
    """
    df = load_data()

    overall = round(df["Automation_Probability_2030"].mean(), 3)

    high_avg = round(
        df[df["Risk_Category"] == "High"]["Automation_Probability_2030"].mean(), 2
    )
    medium_avg = round(
        df[df["Risk_Category"] == "Medium"]["Automation_Probability_2030"].mean(), 2
    )
    low_avg = round(
        df[df["Risk_Category"] == "Low"]["Automation_Probability_2030"].mean(), 2
    )

    return {
        "overall_avg": overall,
        "high_tier_avg": high_avg,
        "medium_tier_avg": medium_avg,
        "low_tier_avg": low_avg
    }
