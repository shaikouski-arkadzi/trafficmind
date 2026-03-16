class LineChart {
  constructor(canvasId, data) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");

    this.data = data;
    this.padding = 5;
    this.color = "#6689ba";
    this.lineWidth = 2;

    this.width = this.canvas.width - this.padding * 2;
    this.height = this.canvas.height - this.padding * 2;

    this.max = Math.max(...data);
    this.min = Math.min(...data);

    this.stepX = this.width / (data.length - 1);
  }

  getY(value) {
    return (
      this.padding +
      this.height -
      ((value - this.min) / (this.max - this.min)) * this.height
    );
  }

  drawLine() {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.lineWidth = this.lineWidth;
    ctx.strokeStyle = this.color;

    this.data.forEach((value, index) => {
      const x = this.padding + index * this.stepX;
      const y = this.getY(value);

      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawLine();
  }
}

export default LineChart;
