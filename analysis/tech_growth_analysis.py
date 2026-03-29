"""
Tech Growth Analysis — Tech growth factor analysis for the AI Jobs 2030 dashboard.
"""

from analysis.data_loader import load_data


def get_tech_growth_by_job() -> dict:
    """
    Get all 20 jobs sorted by tech growth factor DESCENDING.

    Colors: amber (#ffaa00) if growth > 1.0, else cyan (#00ffe7).

    Returns:
        dict with jobs, growth_factors, and colors lists.
    """
    df = load_data()

    tgf_by_job = df.groupby("Job_Title")["Tech_Growth_Factor"].mean().sort_values(ascending=False)

    jobs = tgf_by_job.index.tolist()
    growth_factors = [round(v, 3) for v in tgf_by_job.values]
    colors = ["#ffaa00" if gf > 1.0 else "#00ffe7" for gf in growth_factors]

    return {
        "jobs": jobs,
        "growth_factors": growth_factors,
        "colors": colors
    }


def get_tech_growth_stats() -> dict:
    """
    Get summary tech growth statistics.

    Returns:
        dict with overall_avg, max/min job and value, above_baseline_count.
    """
    df = load_data()

    tgf_by_job = df.groupby("Job_Title")["Tech_Growth_Factor"].mean()

    max_job = tgf_by_job.idxmax()
    min_job = tgf_by_job.idxmin()
    above_baseline = int((tgf_by_job > 1.0).sum())

    return {
        "overall_avg": round(df["Tech_Growth_Factor"].mean(), 3),
        "max_job": max_job,
        "max_value": round(tgf_by_job[max_job], 3),
        "min_job": min_job,
        "min_value": round(tgf_by_job[min_job], 3),
        "above_baseline_count": above_baseline
    }
