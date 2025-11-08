import Konva from "konva";
import { Line } from "react-konva";

type FreePenProps = {
  objectId: string;
  points: number[];
  stroke: string;
  strokeWidth: number;
  globalCompositeOperation: GlobalCompositeOperation;
  isSelected: boolean;
  onPointMove: (points: { x: number; y: number }[]) => void;
  onSelect?: (objectId: string) => void;
  transformerRef: React.RefObject<Konva.Transformer | null>;
  onChange: (newProps: FreePenProps) => void;
  onMouseOver?: (e: Konva.KonvaEventObject<MouseEvent>) => void;
};

const FreePen = (props: FreePenProps) => {
  return (
    <Line
      objectid={props.objectId}
      points={props.points}
      stroke={props.stroke}
      strokeWidth={props.strokeWidth}
      tension={0.5}
      lineCap="round"
      lineJoin="round"
      globalCompositeOperation={props.globalCompositeOperation}
      draggable={props.isSelected}
    />
  );
};

export default FreePen;
