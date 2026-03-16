import LineChart from "./LineChart.js";

class AdvancedLineChart extends LineChart {
  constructor(canvasId, datasets, options = {}) {
    super(canvasId, []);

    this.datasets = datasets || [];

    this.labels = options.labels ?? null;
    this.gridColor = "#e6e6e6";
    this.showGrid = true;
    this.showYLabels = true;
    this.showXLabels = true;
    this.padding = 30;

    const allValues = this.datasets.flatMap((ds) => ds.data);
    this.max = Math.max(...allValues);
    this.min = Math.min(...allValues);
    this.maxDataLength = Math.max(...this.datasets.map((ds) => ds.data.length));

    this.width = this.canvas.width - this.padding * 2;
    this.height = this.canvas.height - this.padding * 2;
    this.stepX =
      this.maxDataLength > 1 ? this.width / (this.maxDataLength - 1) : 0;

    this.draw();
  }

  drawGrid() {
    if (!this.showGrid) return;
    const ctx = this.ctx;
    const steps = 5;
    ctx.strokeStyle = this.gridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i <= steps; i++) {
      const y = this.padding + (this.height / steps) * i;
      ctx.beginPath();
      ctx.moveTo(this.padding, y);
      ctx.lineTo(this.padding + this.width, y);
      ctx.stroke();
    }
  }

  drawYLabels() {
    if (!this.showYLabels) return;
    const ctx = this.ctx;
    const steps = 5;
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#2a2a2a";

    for (let i = 0; i <= steps; i++) {
      const proportion = i / steps;
      const y = this.padding + proportion * this.height;
      const value = this.max - (this.max - this.min) * proportion;
      const displayValue =
        value >= 1000 ? (value / 1000).toFixed(0) + "K" : Math.round(value);
      ctx.fillText(displayValue, 5, y + 4);
    }
  }

  drawXLabels() {
    if (!this.showXLabels || !this.labels) return;
    const ctx = this.ctx;
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#2a2a2a";

    const step = Math.ceil(this.labels.length / 6);
    const stepWidth = this.width / (this.maxDataLength - 1);

    for (let i = 0; i < this.labels.length; i += step) {
      const x = this.padding + stepWidth * i;
      ctx.fillText(this.labels[i], x - 10, this.padding + this.height + 20);
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawGrid();
    this.drawYLabels();

    this.datasets.forEach((ds) => {
      this.data = ds.data;
      this.color = ds.color;
      super.drawLine();
    });

    this.drawXLabels();
  }
}

export default AdvancedLineChart;
