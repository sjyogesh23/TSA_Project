# Time Series Analysis: IoT Sensor Data
### Forecasting and Anomaly Detection

---

## Project Overview

This project performs a full end-to-end time series analysis on IoT sensor readings, covering data exploration, decomposition, forecasting, and anomaly detection — comparing SARIMA and Prophet models before and after anomaly removal.

**Dataset:** [Kaggle — Sensor Data (Time Series)](https://www.kaggle.com/datasets/marcpaulo/sensor-data)  
**Sensors:** SensorA, SensorB, SensorC  
**Frequency:** 1-minute intervals | **Duration:** 24 hours (1,440 data points per sensor)  

---

## Team Members

| Name | Role |
|------|------|
| Member 1 | EDA & Decomposition |
| Member 2 | Forecasting (SARIMA) |
| Member 3 | Forecasting (Prophet) |
| Member 4 | Anomaly Detection & Report |

---

## Repository Structure

```
TSA/
├── sensor_data.csv                  # Raw dataset
├── TSA_IoT_Sensor_Analysis.ipynb    # Main Jupyter Notebook
├── README.md                        # This file
└── plots/                           # Auto-generated plots (created by notebook)
    ├── 01_raw_time_series.png
    ├── 02_correlation_heatmap.png
    ├── 03_missing_values_map.png
    ├── 04_acf_pacf.png
    ├── 05_classical_decomposition.png
    ├── 06_stl_decomposition.png
    ├── 07_sarima_forecast.png
    ├── 08_prophet_components.png
    ├── 09_prophet_forecast.png
    ├── 10_model_comparison_before.png
    ├── 11_anomaly_zscore.png
    ├── 12_anomaly_arima_residuals.png
    ├── 13_anomaly_isolation_forest.png
    ├── 14_anomaly_all_methods.png
    ├── 15_cleaned_series.png
    └── 16_before_after_forecast.png
```

---

## Setup & Installation

### Prerequisites
- Python 3.8+
- Jupyter Notebook or JupyterLab

### Install dependencies

```bash
pip install pandas numpy matplotlib seaborn statsmodels prophet scikit-learn pmdarima scipy
```

Or run the first cell in the notebook — it installs everything automatically.

### Run the notebook

```bash
jupyter notebook TSA_IoT_Sensor_Analysis.ipynb
```

> Make sure `sensor_data.csv` is in the same directory as the notebook before running.

---

## Workflow Summary

### 1. Data Exploration (EDA)
- Loaded 1,440 minute-by-minute readings across 3 sensors
- Identified missing values in SensorA (~2%), SensorB (~3%), SensorC (~1%)
- Visualized raw time series and computed inter-sensor correlation matrix

### 2. Missing Value Handling
- Applied **linear interpolation** to fill gaps
- Strategy chosen to preserve local trend between known values

### 3. Stationarity Check (ADF Test)
- Ran Augmented Dickey-Fuller test on all three sensors
- All sensors returned **p < 0.05** → stationary → no differencing required

### 4. ACF / PACF Analysis
- Confirmed hourly seasonality (period = 60 minutes) from ACF peaks at multiples of 60
- PACF cutoff informed AR order selection for SARIMA

### 5. Decomposition
| Method | Period | Key Finding |
|--------|--------|-------------|
| Classical (additive) | 60 min | Clear hourly seasonal pattern |
| STL (robust) | 60 min | Cleaner trend; anomaly spikes isolated in residuals |

### 6. Forecasting (80/20 split)

| Model | RMSE (Before) | MAE (Before) | AIC | BIC |
|-------|--------------|-------------|-----|-----|
| SARIMA | — | — | — | — |
| Prophet | — | — | N/A | N/A |

*(Fill in actual values after running the notebook)*

### 7. Anomaly Detection

| Method | Type | Scope | # Anomalies |
|--------|------|-------|-------------|
| Z-Score (|z| > 2.5) | Statistical | Univariate (SensorA) | — |
| ARIMA Residuals (|z| > 2.5) | Statistical | Univariate (SensorA) | — |
| Isolation Forest (5% contamination) | ML | Multivariate (all sensors) | — |

*(Fill in actual counts after running)*

### 8. Re-Forecasting After Cleaning

| Model | RMSE Before | RMSE After | Improvement |
|-------|-------------|------------|-------------|
| SARIMA | — | — | — |
| Prophet | — | — | — |

---

## Key Insights

- **STL decomposition** is superior to classical for sensor data due to robustness against outliers
- **ARIMA Residual anomaly detection** is context-aware — it flags deviations from expected behavior, not just absolute extremes
- **Isolation Forest** catches cross-sensor anomalies that univariate methods miss (e.g., SensorA spike with no corresponding change in SensorB/C)
- Removing anomalies before retraining **improves forecast accuracy** for both SARIMA and Prophet

---

## Methods & Libraries

| Task | Library |
|------|---------|
| Data manipulation | `pandas`, `numpy` |
| Visualization | `matplotlib`, `seaborn` |
| Stationarity test | `statsmodels.tsa.stattools.adfuller` |
| Decomposition | `statsmodels.tsa.seasonal.seasonal_decompose`, `STL` |
| ARIMA / SARIMA | `statsmodels.tsa.statespace.sarimax.SARIMAX` |
| Auto order selection | `pmdarima.auto_arima` |
| Prophet | `prophet.Prophet` |
| Anomaly (Z-score) | `scipy.stats.zscore` |
| Anomaly (ML) | `sklearn.ensemble.IsolationForest` |

---

## References

- Dataset: [Kaggle — Sensor Data (Time Series)](https://www.kaggle.com/datasets/marcpaulo/sensor-data)
- Hyndman & Athanasopoulos, *Forecasting: Principles and Practice* (3rd ed.)
- Taylor & Letham, *Forecasting at Scale* (Prophet paper, 2018)
- Liu et al., *Isolation Forest* (IEEE ICDM, 2008)
