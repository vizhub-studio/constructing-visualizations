interface Props {
  data: unknown[] | null;
  error: string | null;
  loadingMessage: string;
  emptyMessage: string;
}

export function DataStatus({
  data,
  error,
  loadingMessage,
  emptyMessage,
}: Props) {
  const message =
    error || (!data ? loadingMessage : !data.length ? emptyMessage : '');
  if (!message) return null;
  return (
    <div
      className="absolute inset-0 z-10 flex items-center
      justify-center pointer-events-none p-4"
    >
      <p
        role={error ? 'alert' : 'status'}
        className="bg-white text-gray-900 rounded p-2 text-center break-words"
      >
        {message}
      </p>
    </div>
  );
}
