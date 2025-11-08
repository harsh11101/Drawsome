import rough from "roughjs";

class RoughCanvas {
  private roughCanvas: any;
  private generator: any;
  constructor() {}
  _rect(options: any) {
    const { context, shape, key, config } = options;
    context.fillStyle = "transparent";
    context.rect(0, 0, shape.width(), shape.height());
    context.fillStrokeShape(shape);

    this.roughCanvas = rough.canvas(context.canvas);
    this.generator = this.roughCanvas.generator;
    const rect = this.generator.rectangle(0, 0, config.width, config.height, {
      fill: config.fill,
      stroke: config.stroke,
      hachureAngle: config.hachureAngle,
      hachureGap: config.hachureGap,
      fillWeight: config.fillWeight,
      strokeWidth: config.strokeWidth,
      roughness: config.roughness,
      seed: config.seed,
    });
    this.roughCanvas.draw(rect);
  }
  _ellipse(options: any) {
    const { context, shape, config } = options;
    context.fillStyle = "transparent";
    context.fillStrokeShape(shape);

    const width = config.width;
    const height = config.height;
    this.roughCanvas = rough.canvas(context.canvas);
    this.generator = this.roughCanvas.generator;
    const ellipse = this.generator.ellipse(
      width / 2,
      height / 2,
      config.width,
      config.height,
      {
        fill: config.fill,
        stroke: config.stroke,
        hachureAngle: config.hachureAngle,
        hachureGap: config.hachureGap,
        fillWeight: config.fillWeight,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      }
    );
    this.roughCanvas.draw(ellipse);
  }
  _diamond(options: any) {
    const { context, shape, key, config } = options;
    context.fillStyle = "transparent";
    context.beginPath();
    context.moveTo(0, shape.height() / 2);
    context.lineTo(shape.width() / 2, 0);
    context.lineTo(shape.width(), shape.height() / 2);
    context.lineTo(shape.width() / 2, shape.height());
    context.closePath();
    context.fillStrokeShape(shape);

    this.roughCanvas = rough.canvas(context.canvas);
    this.generator = this.roughCanvas.generator;
    const diamond = this.generator.polygon(
      [
        [0, shape.height() / 2],
        [shape.width() / 2, 0],
        [shape.width(), shape.height() / 2],
        [shape.width() / 2, shape.height()],
      ],
      {
        fill: config.fill,
        stroke: config.stroke,
        hachureAngle: config.hachureAngle,
        hachureGap: config.hachureGap,
        fillWeight: config.fillWeight,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      }
    );
    this.roughCanvas.draw(diamond);
  }

  _line(options: any) {
    const { context, shape, config } = options;
    if (!this.roughCanvas || !this.generator) {
      this.roughCanvas = rough.canvas(context.canvas);
      this.generator = this.roughCanvas.generator;
    }
    if (config.points.length > 1) {
      let pathString = `M ${config.points[0][0]} ${config.points[0][1]}`;
      if (
        config.points.length === 3 &&
        (config.points[1][1] - config.points[0][1]) /
          (config.points[1][0] - config.points[0][0]) ===
          (config.points[2][1] - config.points[1][1]) /
            (config.points[2][0] - config.points[1][0])
      ) {
        pathString += ` L ${config.points[2][0]} ${config.points[2][1]}`;
      } else {
        for (let i = 1; i < config.points.length; i++) {
          pathString += ` L ${config.points[i][0]} ${config.points[i][1]}`;
        }
      }
      const path = this.generator.path(pathString, {
        stroke: config.stroke,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      });
      this.roughCanvas.draw(path);
    } else {
    }
  }

  _arrow(options: any) {
    const { context, shape, config } = options;
    if (!this.roughCanvas || !this.generator) {
      this.roughCanvas = rough.canvas(context.canvas);
      this.generator = this.roughCanvas.generator;
    }
    if (config.points.length > 1) {
      let pathString = `M ${config.points[0][0]} ${config.points[0][1]}`;
      if (
        config.points.length === 3 &&
        (config.points[1][1] - config.points[0][1]) /
          (config.points[1][0] - config.points[0][0]) ===
          (config.points[2][1] - config.points[1][1]) /
            (config.points[2][0] - config.points[1][0])
      ) {
        pathString += ` L ${config.points[2][0]} ${config.points[2][1]}`;
      } else {
        for (let i = 1; i < config.points.length; i++) {
          pathString += ` L ${config.points[i][0]} ${config.points[i][1]}`;
        }
      }
      const path = this.generator.path(pathString, {
        stroke: config.stroke,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      });
      this.roughCanvas.draw(path);
      // Arrowhead calculations
      const startX = config.points[config.points.length - 2][0];
      const startY = config.points[config.points.length - 2][1];
      const endX = config.points[config.points.length - 1][0];
      const endY = config.points[config.points.length - 1][1];
      const angle = Math.atan2(endY - startY, endX - startX);
      const arrowLength = 30; // Length of the arrowhead lines
      const angleOffset = 30 * (Math.PI / 180); // 30 degrees in radians
      // Calculate points for the arrowhead
      const arrowPoint1 = [
        endX - arrowLength * Math.cos(angle - angleOffset),
        endY - arrowLength * Math.sin(angle - angleOffset),
      ];
      const arrowPoint2 = [
        endX - arrowLength * Math.cos(angle + angleOffset),
        endY - arrowLength * Math.sin(angle + angleOffset),
      ];
      const arrowPathString1 = `M ${endX} ${endY} L ${arrowPoint1[0]} ${arrowPoint1[1]}`;
      const arrowPath1 = this.generator.path(arrowPathString1, {
        fill: config.stroke,
        stroke: config.stroke,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      });
      const arrowPathString2 = `M ${endX} ${endY} L ${arrowPoint2[0]} ${arrowPoint2[1]}`;
      const arrowPath2 = this.generator.path(arrowPathString2, {
        fill: config.stroke,
        stroke: config.stroke,
        strokeWidth: config.strokeWidth,
        roughness: config.roughness,
        seed: config.seed,
      });
      this.roughCanvas.draw(arrowPath1);
      this.roughCanvas.draw(arrowPath2);
    } else {
    }
  }
}

export default new RoughCanvas();
