"""
Education Analysis — Education level analysis for the AI Jobs 2030 dashboard.
"""

from analysis.data_loader import load_data


# Canonical order for education levels
EDUCATION_ORDER = ["High School", "Bachelor's", "Master's", "PhD"]


def get_salary_by_education() -> dict:
    """
    Get average salary and count per education level.

    Returns:
        dict with levels, avg_salaries, and counts in canonical order.
    """
    df = load_data()

    avg_salaries = []
    counts = []

    for level in EDUCATION_ORDER:
        subset = df[df["Education_Level"] == level]
        avg_salaries.append(round(subset["Average_Salary"].mean(), 0))
        counts.append(len(subset))

    return {
        "levels": EDUCATION_ORDER,
        "avg_salaries": avg_salaries,
        "counts": counts
    }


def get_automation_by_education() -> dict:
    """
    Get average automation probability per education level.

    Returns:
        dict with levels and avg_automation in canonical order.
    """
    df = load_data()

    avg_automation = []
    for level in EDUCATION_ORDER:
        subset = df[df["Education_Level"] == level]
        avg_automation.append(round(subset["Automation_Probability_2030"].mean(), 3))

    return {
        "levels": EDUCATION_ORDER,
        "avg_automation": avg_automation
    }


def get_education_stats() -> dict:
    """
    Get summary education statistics.

    Returns:
        dict with max_salary_level, min_salary_level, salary_gap_pct, distribution.
    """
    df = load_data()

    avg_sal_by_edu = df.groupby("Education_Level")["Average_Salary"].mean()

    max_level = avg_sal_by_edu.idxmax()
    min_level = avg_sal_by_edu.idxmin()
    gap_pct = round(
        (avg_sal_by_edu[max_level] - avg_sal_by_edu[min_level])
        / avg_sal_by_edu[min_level] * 100,
        1
    )

    distribution = {}
    for level in EDUCATION_ORDER:
        distribution[level] = int(df[df["Education_Level"] == level].shape[0])

    return {
        "max_salary_level": max_level,
        "min_salary_level": min_level,
        "salary_gap_pct": gap_pct,
        "distribution": distribution
    }
