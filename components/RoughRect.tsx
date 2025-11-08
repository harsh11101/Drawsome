import { Shape, Transformer } from "react-konva";
import roughCanvas from "@/lib/roughCanvas";
import React, { useEffect, useRef } from "react";
import Konva from "konva";
import { Context } from "konva/lib/Context";

type RoughRectProps = {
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
  onChange: (newProps: RoughRectProps) => void;
  transformerRef: React.RefObject<Konva.Transformer | null>;
  onMouseOver?: (e: Konva.KonvaEventObject<MouseEvent>) => void;
};
const RoughRect = (props: RoughRectProps) => {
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
    <>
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
        name={"roughrectangle"}
        x={props.x}
        y={props.y}
        width={props.width}
        height={props.height}
        rotation={props.rotation}
        stroke={"transparent"}
        strokeWidth={0}
        objectId={props.objectId}
        draggable={props.isSelected}
        rotationEnabled={props.isSelected}
        onMouseOver={props.onMouseOver}
        sceneFunc={(context, shape) => {
          roughCanvas._rect({
            context,
            shape,
            key: "roughRect",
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
          if (!isFillTransparent(props.fill)) {
            context.beginPath();
            context.rect(0, 0, props.width, props.height);
            context.fillStrokeShape(shape);
          } else {
            const strokeAdjustment = props.strokeWidth;
            context.beginPath();
            context.rect(
              -strokeAdjustment / 2,
              -strokeAdjustment / 2,
              props.width,
              props.height
            );
            context.strokeShape(shape);
          }
        }}
        onDragMove={(e: Konva.KonvaEventObject<DragEvent>) => {
          props.onChange({
            ...props,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransform={(_event: Konva.KonvaEventObject<Event>) => {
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
    </>
  );
};

export default RoughRect;
