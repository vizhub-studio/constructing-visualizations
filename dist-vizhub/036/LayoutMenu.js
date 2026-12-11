import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const layouts = [
    { value: 'cartesian', label: 'Cartesian' },
    { value: 'radial', label: 'Radial' },
];
export function LayoutMenu({ layout, onChange, }) {
    return (_jsxs("fieldset", { className: "flex gap-2", children: [_jsx("legend", { className: "sr-only", children: "Tree layout" }), layouts.map(({ value, label }) => (_jsxs("label", { className: "flex items-center gap-1", children: [_jsx("input", { type: "radio", name: "tree-layout", checked: layout === value, onChange: () => onChange(value) }), ' ', label] }, value)))] }));
}
