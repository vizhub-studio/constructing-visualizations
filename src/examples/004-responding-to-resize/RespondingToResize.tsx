import { useDimensions } from './useDimensions';

export function RespondingToResize() {
  const { ref: divRef, dimensions } = useDimensions();
  const { width, height } = dimensions;

  return (
    <div ref={divRef} className="relative w-full h-full">
      <svg className="absolute inset-0 w-full h-full">
        <line
          x1={0}
          y1={height}
          x2={width}
          y2={0}
          stroke="black"
          strokeWidth={30}
          opacity={0.5}
        />
        <line
          x1={0}
          y1={0}
          x2={width}
          y2={height}
          stroke="black"
          strokeWidth={30}
          opacity={0.5}
        />
      </svg>
    </div>
  );
}
