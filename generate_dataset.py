"""
Run this script once to generate the synthetic IoT sensor dataset.
Usage: python generate_dataset.py
"""
import pandas as pd
import numpy as np

np.random.seed(42)

start = pd.Timestamp("2024-01-01 00:00:00")
periods = 60 * 24 * 59  # 59 days, 1-minute intervals
idx = pd.date_range(start, periods=periods, freq="1min")

n = len(idx)
t = np.arange(n)

daily  = np.sin(2 * np.pi * t / 1440)
weekly = np.sin(2 * np.pi * t / 10080)

hour   = idx.hour
dow    = idx.dayofweek  # 0=Mon
office = ((hour >= 8) & (hour <= 19) & (dow < 5)).astype(float)

temp     = 18 + 5 * office + 1.5 * daily + 0.5 * weekly + np.random.normal(0, 0.3, n)
humidity = 55 - 3 * office + 2  * daily + np.random.normal(0, 1, n)
co2      = 400 + 600 * office + 80 * daily + 30 * weekly + np.random.normal(0, 20, n)
light    = np.clip(300 * daily * (daily > 0) + 400 * office + np.random.normal(0, 15, n), 0, None)
occupancy = (office > 0).astype(int)

# Inject anomalies
anom = np.random.choice(n, size=180, replace=False)
temp[anom[:60]]       += np.random.uniform(6, 10, 60)
co2[anom[60:120]]     += np.random.uniform(500, 900, 60)
humidity[anom[120:]]  += np.random.uniform(15, 25, 60)

df = pd.DataFrame({
    "timestamp":   idx,
    "temperature": np.round(temp, 2),
    "humidity":    np.round(humidity, 2),
    "co2":         np.round(co2, 1),
    "light":       np.round(light, 1),
    "occupancy":   occupancy
})

# Introduce missing values
miss = np.random.choice(n, size=80, replace=False)
df.loc[miss[:20],  "temperature"] = np.nan
df.loc[miss[20:40],"humidity"]    = np.nan
df.loc[miss[40:60],"co2"]         = np.nan
df.loc[miss[60:],  "light"]       = np.nan

df.to_csv("iot_sensor_data.csv", index=False)
print(f"Dataset saved: iot_sensor_data.csv  ({len(df):,} rows)")
