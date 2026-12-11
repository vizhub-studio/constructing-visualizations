import { Marks, type MarksProps } from './Marks';
import { Axes } from './Axes';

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
