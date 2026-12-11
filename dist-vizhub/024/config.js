export const attributes = [
    {
        key: 'body_mass_g',
        label: 'Body mass (g)',
        value: (r) => r.body_mass_g,
    },
    {
        key: 'bill_length_mm',
        label: 'Bill length (mm)',
        value: (r) => r.bill_length_mm,
    },
    {
        key: 'bill_depth_mm',
        label: 'Bill depth (mm)',
        value: (r) => r.bill_depth_mm,
    },
    {
        key: 'flipper_length_mm',
        label: 'Flipper length (mm)',
        value: (r) => r.flipper_length_mm,
    },
];
export function matches(row, filters) {
    return attributes.every(({ key, value }) => {
        const range = filters[key];
        if (!range)
            return true;
        const n = value(row);
        return Number.isFinite(n) && n >= range[0] && n <= range[1];
    });
}
