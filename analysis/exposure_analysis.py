"""
Exposure Analysis — AI Exposure Index analysis for the AI Jobs 2030 dashboard.
"""

from analysis.data_loader import load_data


def get_exposure_vs_automation() -> dict:
    """
    Per job: average AI exposure vs average automation probability.
    Includes Pearson correlation coefficient to demonstrate near-zero relationship.

    Returns:
        dict with list of 20 point dicts and correlation_r.
    """
    df = load_data()

    # Pearson correlation between AI_Exposure_Index and Automation_Probability_2030
    correlation_r = round(
        df["AI_Exposure_Index"].corr(df["Automation_Probability_2030"]), 4
    )

    # Per-job averages
    exp_by_job = df.groupby("Job_Title")["AI_Exposure_Index"].mean()
    auto_by_job = df.groupby("Job_Title")["Automation_Probability_2030"].mean()
    risk_by_job = df.groupby("Job_Title")["Risk_Category"].agg(
        lambda x: x.value_counts().index[0]
    )

    points = []
    for job in sorted(df["Job_Title"].unique()):
        points.append({
            "job": job,
            "exposure": round(exp_by_job[job], 3),
            "automation": round(auto_by_job[job], 3),
            "risk": risk_by_job[job]
        })

    return {
        "points": points,
        "correlation_r": correlation_r
    }


def get_exposure_by_job() -> dict:
    """
    Get average AI exposure per job, sorted descending.

    Returns:
        dict with jobs, exposure_values, and risk_categories lists.
    """
    df = load_data()

    exp_by_job = df.groupby("Job_Title")["AI_Exposure_Index"].mean().sort_values(ascending=False)
    risk_by_job = df.groupby("Job_Title")["Risk_Category"].agg(
        lambda x: x.value_counts().index[0]
    )

    jobs = exp_by_job.index.tolist()
    exposure_values = [round(v, 3) for v in exp_by_job.values]
    risk_categories = [risk_by_job[j] for j in jobs]

    return {
        "jobs": jobs,
        "exposure_values": exposure_values,
        "risk_categories": risk_categories
    }
