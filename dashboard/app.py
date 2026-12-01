
import streamlit as st
import pandas as pd
import plotly.express as px

from src.database import fetch_sensor_readings
from src.comfort_score import calculate_comfort_score

# Page configuration
st.set_page_config(
    page_title="Smart Classroom Dashboard",
    page_icon="🏫",
    layout="wide"
)

st.title("🏫 Smart Classroom Comfort & Energy Optimization")
st.caption("AI-based classroom monitoring and analysis system")

# Fetch database readings
readings = fetch_sensor_readings(limit=10000)

if not readings:
    st.warning("No sensor readings available.")
    st.stop()

df = pd.DataFrame(readings)
latest = df.iloc[0]

# Calculate comfort score
comfort = calculate_comfort_score(
    latest["temperature"],
    latest["humidity"],
    latest["light_intensity"],
    latest["noise_level"]
)

# Sidebar
st.sidebar.header("Dashboard Controls")
st.sidebar.write("Data source: MySQL")
st.sidebar.write("Showing latest sensor readings")

# Latest readings
st.subheader("Current Classroom Conditions")

col1, col2, col3, col4 = st.columns(4)

col1.metric("Temperature", f'{latest["temperature"]} °C')
col2.metric("Humidity", f'{latest["humidity"]} %')
col3.metric("Light Intensity", f'{latest["light_intensity"]}')
col4.metric("Occupancy", "Occupied" if latest["occupancy"] else "Empty")

# Comfort score
st.divider()
st.subheader("Classroom Comfort Analysis")

col1, col2 = st.columns(2)

with col1:
    st.metric("Overall Comfort Score", f'{comfort["overall_score"]}/100')
    st.success(f'Status: {comfort["status"]}')

with col2:
    score_data = pd.DataFrame({
        "Parameter": ["Temperature", "Humidity", "Light", "Noise"],
        "Score": [
            comfort["temperature_score"],
            comfort["humidity_score"],
            comfort["light_score"],
            comfort["noise_score"]
        ]
    })

    fig = px.bar(
        score_data,
        x="Parameter",
        y="Score",
        title="Comfort Parameter Scores",
        range_y=[0, 100]
    )
    st.plotly_chart(fig, use_container_width=True)

# Energy monitoring
st.divider()
st.subheader("Energy Consumption Monitoring")

energy_fig = px.line(
    df.sort_values("id"),
    x="timestamp",
    y="energy_consumption",
    title="Energy Consumption Over Time",
    markers=True
)
st.plotly_chart(energy_fig, use_container_width=True)

# Anomaly overview
st.divider()
st.subheader("Sensor Reading Overview")

st.dataframe(
    df[[
        "id", "timestamp", "temperature",
        "humidity", "light_intensity",
        "occupancy", "noise_level",
        "energy_consumption", "data_source"
    ]],
    use_container_width=True
)

st.caption("Prototype dashboard | Simulated sensor data")
