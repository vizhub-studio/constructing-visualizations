import { Marks, type MarksProps } from './Marks.tsx';
import { Axes } from './Axes.tsx';

export function GroupedLanguageMarks({
  height,
  ...props
}: MarksProps & { height: number }) {
  return (
    <>
      <Marks {...props} />
      <Axes scales={props.scales} measure={props.measure} height={height} />
    </>
  );
}
