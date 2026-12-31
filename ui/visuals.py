"""Interactive charts for real scan records."""

import altair as alt

from src.analytics import freshness_counts, fruit_counts, weekly_counts

FRESH_COLORS = ["#20a577", "#e4a43b", "#df6058"]


def styled(chart, dark=False):
    """Apply a consistent chart palette to both interface themes."""
    text = "#dce9e3" if dark else "#33483f"
    return (chart.properties(background="transparent")
            .configure_view(stroke=None)
            .configure_axis(labelColor=text, titleColor=text, gridColor="#8ca99b35", domain=False)
            .configure_legend(labelColor=text, titleColor=text))


def freshness_chart(frame, dark=False):
    """Build a donut chart with hover details for freshness categories."""
    data = freshness_counts(frame)
    chart = alt.Chart(data).mark_arc(innerRadius=55, cornerRadius=4, padAngle=0.025).encode(
        theta=alt.Theta("count:Q"),
        color=alt.Color("freshness:N", title="Freshness", scale=alt.Scale(
            domain=["fresh", "slightly_spoiled", "spoiled"], range=FRESH_COLORS)),
        tooltip=["freshness:N", "count:Q"]).properties(height=230)
    return styled(chart, dark)


def fruit_chart(frame, dark=False):
    """Build an interactive bar chart of predicted fruit types."""
    chart = alt.Chart(fruit_counts(frame)).mark_bar(color="#25a77a", cornerRadiusEnd=5).encode(
        x=alt.X("count:Q", title="Scans"), y=alt.Y("fruit:N", title=None, sort="-x"),
        tooltip=["fruit:N", "count:Q"]).properties(height=200)
    return styled(chart, dark)


def trend_chart(frame, dark=False):
    """Plot scan volume by week."""
    chart = alt.Chart(weekly_counts(frame)).mark_line(point=True, color="#20a577", strokeWidth=3).encode(
        x=alt.X("week:T", title="Week"), y=alt.Y("count:Q", title="Scans", scale=alt.Scale(zero=True)),
        tooltip=[alt.Tooltip("week:T", title="Week", format="%b %d"), "count:Q"]).properties(height=240)
    return styled(chart, dark)


def confidence_chart(frame, dark=False):
    """Show the distribution of model confidence scores."""
    assessed = frame[frame["freshness"] != "unassessed"]
    chart = alt.Chart(assessed).mark_bar(color="#438dce", cornerRadiusTopLeft=4, cornerRadiusTopRight=4).encode(
        x=alt.X("confidence:Q", bin=alt.Bin(step=0.1, extent=[0, 1]), title="Confidence" , axis=alt.Axis(format=".0%")),
        y=alt.Y("count():Q", title="Scans"), tooltip=[alt.Tooltip("count():Q", title="Scans")]).properties(height=220)
    return styled(chart, dark)


def prediction_chart(predictions, dark=False):
    """Display the actual softmax scores from a freshness prediction."""
    import pandas as pd
    data = pd.DataFrame(predictions)
    chart = alt.Chart(data).mark_bar(cornerRadiusEnd=5).encode(
        x=alt.X("probability:Q", title="Probability", scale=alt.Scale(domain=[0, 1]), axis=alt.Axis(format=".0%")),
        y=alt.Y("label:N", title=None, sort="-x"),
        color=alt.Color("label:N", legend=None, scale=alt.Scale(domain=["fresh", "slightly_spoiled", "spoiled"], range=FRESH_COLORS)),
        tooltip=["label:N", alt.Tooltip("probability:Q", format=".1%")]).properties(height=150)
    return styled(chart, dark)
