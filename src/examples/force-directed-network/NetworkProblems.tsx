export function NetworkProblems({ problems }: { problems: string[] }) {
  if (problems.length === 0) return null;
  return (
    <p role="alert" className="px-2 text-xs">
      {problems.join('; ')}
    </p>
  );
}
