import React, { useRef, useEffect } from "react";
import { Circle, Shape, Line } from "react-konva";
import roughCanvas from "@/lib/roughCanvas";
import Konva from "konva";
import { KonvaEventObject } from "konva/lib/Node";

type RoughArrowProps = {
  points: { x: number; y: number }[];
  stroke: string;
  strokeWidth: number;
  seed: number;
  objectId: string;
  isSelected: boolean;
  isEraseToolOn?: boolean;
  onPointMove: (points: { x: number; y: number }[]) => void;
  onSelect?: (objectId: string) => void;
  transformerRef: React.RefObject<Konva.Transformer | null>;
  onChange: (newProps: RoughArrowProps) => void;
  onMouseOver?: (e: Konva.KonvaEventObject<MouseEvent>) => void;
};

const RoughArrow = (props: RoughArrowProps) => {
  const shapeRef = useRef<Konva.Shape | null>(null);

  const handleSegmentDragMove = (event: KonvaEventObject<DragEvent>) => {
    // Use dx and dy from the event for the delta
    const deltaX = event.evt.movementX;
    const deltaY = event.evt.movementY;
    console.log("event", event);
    event.evt.preventDefault();
    event.evt.stopPropagation();

    // Update all points based on delta
    const newPoints = props.points.map((point) => ({
      x: point.x + deltaX,
      y: point.y + deltaY,
    }));

    // Invoke callback with new points
    props.onPointMove(newPoints);
  };

  const handleSegmentDragEnd = (event: KonvaEventObject<DragEvent>) => {
    console.log(event);
    const shape = event.target;
    if (shapeRef.current) {
      shape.x(shapeRef.current.x() - shape.offsetX());
      shape.y(shapeRef.current.y() - shape.offsetY());
    }
  };

  const handlePointMove = (
    index: number,
    event: KonvaEventObject<DragEvent>
  ) => {
    const newPoints = [...props.points];
    newPoints[index] = { x: event.target.x(), y: event.target.y() };
    props.onPointMove(newPoints);
  };

  const handleDragMove = (event: KonvaEventObject<DragEvent>) => {
    const deltaX = event.evt.movementX;
    const deltaY = event.evt.movementY;
    const newPoints = props.points.map((point) => ({
      x: point.x + deltaX,
      y: point.y + deltaY,
    }));
    props.onPointMove(newPoints);
  };
  // Generate hit areas for line segments
  const lineSegments = props.points.slice(0, -1).map((point, index) => {
    const nextPoint = props.points[index + 1];
    return {
      points: [point.x, point.y, nextPoint.x, nextPoint.y],
      stroke: "transparent", // Make the line invisible
      strokeWidth: 15, // Adjust the width for a bigger hit area
    };
  });

  return (
    <>
      <Shape
        ref={shapeRef}
        stroke="black"
        strokeWidth={2}
        onClick={(_e) => {
          console.log("clicked", props.objectId);
          if (props.onSelect) {
            props.onSelect(props.objectId);
          }
        }}
        onTap={(_e) => {
          if (props.onSelect) {
            props.onSelect(props.objectId);
          }
        }}
        onMouseEnter={(e)=>{
          console.log("mouse enter", e);
        }}
        onDragMove={handleDragMove}
        draggable={false}
        onMouseOver={props.onMouseOver}
        sceneFunc={(context, shape) => {
          roughCanvas._arrow({
            context,
            shape,
            config: {
              points: props.points.map(({ x, y }) => [x, y]),
              stroke: props.stroke,
              strokeWidth: props.strokeWidth,
              roughness: 1.5,
              seed: props.seed,
            },
          });
          context.fillStrokeShape(shape);
        }}
      />
      {lineSegments.map((segment, index) => (
        <Line
          key={index}
          {...segment}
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
          onDragMove={handleSegmentDragMove}
          onDragEnd={(e) => {
            handleSegmentDragEnd(e);
          }}
          draggable={props.isSelected}
        />
      ))}
      {props.points.map((point, index) => (
        <Circle
          key={index}
          x={point.x}
          y={point.y}
          radius={5}
          fill={
            index === 0 || index === props.points.length - 1
              ? "#E2C1FF"
              : "#8800FF"
          }
          stroke={
            index === 0 || index === props.points.length - 1
              ? "black"
              : "transparent"
          }
          strokeWidth={1}
          visible={props.isSelected}
          draggable={true}
          onDragMove={(e) => handlePointMove(index, e)}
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
        />
      ))}
    </>
  );
};

export default RoughArrow;
