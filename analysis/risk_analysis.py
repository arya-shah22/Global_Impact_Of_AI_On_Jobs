"""
Risk Analysis — All risk category calculations for the AI Jobs 2030 dashboard.
"""

from analysis.data_loader import load_data


def get_risk_distribution() -> dict:
    """
    Get the distribution of risk categories across the entire dataset.

    Returns:
        dict with labels, counts, percentages, and avg_salaries per risk level.
    """
    df = load_data()

    order = ["Low", "Medium", "High"]
    counts = df["Risk_Category"].value_counts()

    labels = order
    count_values = [int(counts.get(cat, 0)) for cat in order]
    total = len(df)
    percentages = [round(c / total * 100, 1) for c in count_values]

    avg_salaries = {}
    for cat in order:
        subset = df[df["Risk_Category"] == cat]
        avg_salaries[cat] = round(subset["Average_Salary"].mean(), 0)

    return {
        "labels": labels,
        "counts": count_values,
        "percentages": percentages,
        "avg_salaries": avg_salaries
    }


def get_risk_by_job() -> dict:
    """
    For each job, find its dominant risk category and what percentage
    of that job's workers fall into that category.

    Returns:
        dict with jobs, risk_categories, and dominant_pct lists.
    """
    df = load_data()

    jobs = []
    risk_categories = []
    dominant_pcts = []

    for job in sorted(df["Job_Title"].unique()):
        subset = df[df["Job_Title"] == job]
        risk_counts = subset["Risk_Category"].value_counts()
        dominant_risk = risk_counts.index[0]
        dominant_count = risk_counts.iloc[0]
        pct = round(dominant_count / len(subset) * 100, 1)

        jobs.append(job)
        risk_categories.append(dominant_risk)
        dominant_pcts.append(pct)

    return {
        "jobs": jobs,
        "risk_categories": risk_categories,
        "dominant_pct": dominant_pcts
    }


def get_salary_by_risk() -> dict:
    """
    Get avg, min, and max salary for each risk category.

    Returns:
        dict with categories, avg, min, max lists.
    """
    df = load_data()

    order = ["Low", "Medium", "High"]
    avg_vals = []
    min_vals = []
    max_vals = []

    for cat in order:
        subset = df[df["Risk_Category"] == cat]
        avg_vals.append(round(subset["Average_Salary"].mean(), 0))
        min_vals.append(int(subset["Average_Salary"].min()))
        max_vals.append(int(subset["Average_Salary"].max()))

    return {
        "categories": order,
        "avg": avg_vals,
        "min": min_vals,
        "max": max_vals
    }
