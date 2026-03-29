"""
Data Loader — Single source of truth for loading the AI Impact on Jobs 2030 dataset.
All other analysis modules import from here.
"""

import pandas as pd
import os

# Path to the CSV file (relative to the project root)
CSV_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "AI_Impact_on_Jobs_2030.csv")

# Expected columns in the dataset
EXPECTED_COLUMNS = [
    "Job_Title", "Average_Salary", "Years_Experience",
    "Education_Level", "AI_Exposure_Index", "Tech_Growth_Factor",
    "Automation_Probability_2030", "Risk_Category",
    "Skill_1", "Skill_2", "Skill_3", "Skill_4", "Skill_5",
    "Skill_6", "Skill_7", "Skill_8", "Skill_9", "Skill_10"
]

VALID_RISK_CATEGORIES = {"Low", "Medium", "High"}

# Module-level cache — loaded once, reused on every call
_cached_df = None


def load_data() -> pd.DataFrame:
    """
    Load and validate the AI Impact on Jobs 2030 dataset.
    Uses module-level cache to avoid redundant file reads.

    Returns:
        pd.DataFrame: The validated dataset
    """
    global _cached_df
    if _cached_df is not None:
        return _cached_df

    df = pd.read_csv(CSV_PATH)

    # --- Validation 1: Column check ---
    missing_cols = set(EXPECTED_COLUMNS) - set(df.columns)
    extra_cols = set(df.columns) - set(EXPECTED_COLUMNS)
    if missing_cols:
        print(f"⚠️  Missing columns: {missing_cols}")
    if extra_cols:
        print(f"⚠️  Unexpected extra columns: {extra_cols}")

    # --- Validation 2: Row count ---
    if len(df) != 3000:
        print(f"⚠️  Expected 3000 rows, found {len(df)}")

    # --- Validation 3: Missing values ---
    missing_count = df.isnull().sum().sum()
    if missing_count > 0:
        print(f"⚠️  Found {missing_count} missing values")
        cols_with_missing = df.columns[df.isnull().any()].tolist()
        print(f"    Columns affected: {cols_with_missing}")

    # --- Validation 4: Risk_Category values ---
    if "Risk_Category" in df.columns:
        invalid_risk = set(df["Risk_Category"].unique()) - VALID_RISK_CATEGORIES
        if invalid_risk:
            print(f"⚠️  Invalid Risk_Category values found: {invalid_risk}")

    # --- Validation 5: Automation_Probability_2030 range ---
    if "Automation_Probability_2030" in df.columns:
        auto_min = df["Automation_Probability_2030"].min()
        auto_max = df["Automation_Probability_2030"].max()
        if auto_min < 0 or auto_max > 1:
            print(f"⚠️  Automation_Probability_2030 out of [0, 1] range: [{auto_min}, {auto_max}]")

    # --- Validation 6: Average_Salary range ---
    if "Average_Salary" in df.columns:
        sal_min = df["Average_Salary"].min()
        sal_max = df["Average_Salary"].max()
        if sal_min < 0 or sal_max > 200000:
            print(f"⚠️  Average_Salary out of [0, 200000] range: [{sal_min}, {sal_max}]")

    print(f"✅ Dataset loaded: {len(df)} rows × {len(df.columns)} columns")
    _cached_df = df
    return df
