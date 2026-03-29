"""
Salary Analysis — All salary-related calculations for the AI Jobs 2030 dashboard.
"""

from analysis.data_loader import load_data


def get_salary_by_job() -> dict:
    """
    Get average salary per job, sorted DESCENDING.

    Returns:
        dict with jobs, salaries, and risk_categories lists.
    """
    df = load_data()

    # Average salary per job, sorted descending
    sal_by_job = df.groupby("Job_Title")["Average_Salary"].mean().sort_values(ascending=False)

    # Get dominant risk per job
    risk_by_job = df.groupby("Job_Title")["Risk_Category"].agg(
        lambda x: x.value_counts().index[0]
    )

    jobs = sal_by_job.index.tolist()
    salaries = [round(v, 0) for v in sal_by_job.values]
    risk_categories = [risk_by_job[j] for j in jobs]

    return {
        "jobs": jobs,
        "salaries": salaries,
        "risk_categories": risk_categories
    }


def get_salary_stats() -> dict:
    """
    Get summary statistics for salaries across the entire dataset.

    Returns:
        dict with mean, median, std_dev, min, max, min_job, max_job.
    """
    df = load_data()

    salary = df["Average_Salary"]
    min_idx = salary.idxmin()
    max_idx = salary.idxmax()

    return {
        "mean": round(salary.mean(), 0),
        "median": round(salary.median(), 0),
        "std_dev": round(salary.std(), 0),
        "min": int(salary.min()),
        "max": int(salary.max()),
        "min_job": df.loc[min_idx, "Job_Title"],
        "max_job": df.loc[max_idx, "Job_Title"]
    }


def get_salary_vs_automation() -> dict:
    """
    For scatter chart: each job as one data point with avg salary and avg automation.

    Returns:
        dict with a list of 20 point dicts (job, salary, automation, risk).
    """
    df = load_data()

    sal_by_job = df.groupby("Job_Title")["Average_Salary"].mean()
    auto_by_job = df.groupby("Job_Title")["Automation_Probability_2030"].mean()
    risk_by_job = df.groupby("Job_Title")["Risk_Category"].agg(
        lambda x: x.value_counts().index[0]
    )

    points = []
    for job in sorted(df["Job_Title"].unique()):
        points.append({
            "job": job,
            "salary": round(sal_by_job[job], 0),
            "automation": round(auto_by_job[job], 3),
            "risk": risk_by_job[job]
        })

    return {"points": points}
