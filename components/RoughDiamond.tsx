import { Shape } from "react-konva";
import roughCanvas from "@/lib/roughCanvas";
import Konva from "konva";
import { useEffect, useRef } from "react";

type RoughDiamondProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  fillWeight: number;
  hachureGap: number;
  hachureAngle: number;
  seed: number;
  objectId: string;
  isSelected: boolean;
  isEraseToolOn?: boolean;
  onSelect?: (objectId: string) => void;
  onChange: (newProps: RoughDiamondProps) => void;
  onMouseOver?: (e: Konva.KonvaEventObject<MouseEvent>) => void;
  transformerRef: React.RefObject<Konva.Transformer | null>;
};

const RoughDiamond = (props: RoughDiamondProps) => {
  const shapeRef = useRef<Konva.Shape | null>(null);
  useEffect(() => {
    if (props.isSelected && props.transformerRef.current && shapeRef.current) {
      props.transformerRef.current?.nodes([shapeRef.current]);
      props.transformerRef.current?.getLayer()?.batchDraw();
    }
  }, [props.isSelected, props.transformerRef]);

  const isFillTransparent = (fill: string) => {
    return !fill || fill === "transparent" || fill === "";
  };

  return (
    <Shape
      onClick={(_e) => {
        if (props.onSelect) {
          props.onSelect(props.objectId);
        }
      }}
      onTap={(_e) => {
        if (props.onSelect) {
          props.onSelect(props.objectId);
        }
      }}
      ref={shapeRef}
      name={"roughdiamond"}
      x={props.x}
      y={props.y}
      width={props.width}
      height={props.height}
      stroke={"transparent"}
      strokeWidth={0}
      fill={"transparent"}
      objectId={props.objectId}
      draggable={props.isSelected}
      rotationEnabled={props.isSelected}
      onMouseOver={props.onMouseOver}
      sceneFunc={(context, shape) => {
        roughCanvas._diamond({
          context,
          shape,
          key: "roughDiamond",
          config: {
            width: shape.width(),
            height: shape.height(),
            fill: props.fill,
            stroke: props.stroke,
            hachureAngle: props.hachureAngle,
            hachureGap: props.hachureGap,
            fillWeight: props.fillWeight,
            strokeWidth: props.strokeWidth,
            roughness: 1.5,
            seed: props.seed,
          },
        });
      }}
      hitStrokeWidth={10}
      hitFunc={(context, shape) => {
        // Calculate the center and half dimensions
        const halfWidth = props.width / 2;
        const halfHeight = props.height / 2;
        const strokeAdjustment = props.strokeWidth / 2;

        if (isFillTransparent(props.fill)) {
          // For stroke-only, approximate the boundary using an outer and inner diamond
          context.beginPath();

          const outerHalfWidth = halfWidth + strokeAdjustment;
          const outerHalfHeight = halfHeight + strokeAdjustment;

          // Outer diamond
          context.moveTo(0, outerHalfHeight);
          context.lineTo(outerHalfWidth, 0);
          context.lineTo(props.width, outerHalfHeight);
          context.lineTo(outerHalfWidth, props.height);
          context.closePath();

          // Inner diamond approximation to reduce the hit area inside the stroke
          // Adjust the dimensions for the inner diamond
          const innerHalfWidth = halfWidth - strokeAdjustment;
          const innerHalfHeight = halfHeight - strokeAdjustment;

          // context.moveTo(0, innerHalfHeight);
          // context.lineTo(innerHalfWidth, 0);
          // context.lineTo(props.width, innerHalfHeight);
          // context.lineTo(innerHalfWidth, props.height);
          context.closePath();
          context.strokeShape(shape);
        } else {
          // For filled diamonds, use a standard diamond hit region
          context.beginPath();
          context.moveTo(0, halfHeight);
          context.lineTo(halfWidth, 0);
          context.lineTo(props.width, halfHeight);
          context.lineTo(halfWidth, props.height);
          context.closePath();
          context.fillStrokeShape(shape);
        }
      }}
      onDragMove={(e: Konva.KonvaEventObject<DragEvent>) => {
        props.onChange({
          ...props,
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onTransform={(_e: Konva.KonvaEventObject<Event>) => {
        const node = shapeRef.current;
        const scaleX = node?.scaleX() || 1;
        const scaleY = node?.scaleY() || 1;
        node?.scaleX(1);
        node?.scaleY(1);
        props.onChange({
          ...props,
          x: node?.x() || props.x,
          y: node?.y() || props.y,
          width: (node?.width() || props.width) * scaleX,
          height: (node?.height() || props.height) * scaleY,
          rotation: node?.rotation() || props.rotation,
        });
      }}
    />
  );
};

export default RoughDiamond;
