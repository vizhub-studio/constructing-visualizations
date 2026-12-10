import { margin } from './config';
import {
  useGroupedLanguageMarks,
  type MarksProps,
} from './useGroupedLanguageMarks';

export function GroupedLanguageMarks({
  height,
  ...props
}: MarksProps & { height: number }) {
  const { marks, xAxis, yAxis } = useGroupedLanguageMarks(props);
  return (
    <>
      <g ref={marks} className="marks" />
      <g
        ref={xAxis}
        className="x-axis"
        transform={`translate(0,${height - margin.bottom})`}
      />
      <g
        ref={yAxis}
        className="y-axis"
        transform={`translate(${margin.left},0)`}
      />
    </>
  );
}
