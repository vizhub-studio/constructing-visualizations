import { jsx as _jsx } from "react/jsx-runtime";
export function DataStatus({ data, error }) {
    const message = error ??
        (!data ? 'Loading penguins…' : !data.length ? 'No penguin records.' : '');
    if (!message)
        return null;
    return (_jsx("div", { className: "absolute inset-0 z-10 flex items-center justify-center\n        pointer-events-none p-4", children: _jsx("p", { role: error !== null ? 'alert' : 'status', className: "bg-white text-gray-900 rounded p-2 text-center break-words", children: message }) }));
}
