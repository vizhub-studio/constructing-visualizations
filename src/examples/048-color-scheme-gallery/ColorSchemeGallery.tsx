import { families } from './palettes';
import { PaletteRow } from './PaletteRow';

export function ColorSchemeGallery() {
  return (
    <main className="h-full overflow-auto p-3">
      <div className="grid sm:grid-cols-3 gap-4">
        {families.map((family) => (
          <section key={family.name}>
            <h1 className="font-semibold">{family.name}</h1>
            {family.palettes.map((palette) => (
              <PaletteRow key={palette.name} {...palette} />
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
