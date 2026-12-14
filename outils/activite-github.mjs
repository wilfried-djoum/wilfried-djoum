// Récupère la grille publique des contributions GitHub et l'écrit dans data/activite-github.json.
// Lancé chaque jour par .github/workflows/activite-github.yml (ou à la main : node outils/activite-github.mjs).
import { writeFile } from 'node:fs/promises';

const UTILISATEUR = 'wilfried-djoum';
const res = await fetch(`https://github.com/users/${UTILISATEUR}/contributions`, {
    headers: { 'User-Agent': 'portfolio-activite' },
});
if (!res.ok) throw new Error(`GitHub a répondu ${res.status}`);
const html = await res.text();

// chaque case : data-date="2026-01-04" id="contribution-day-component-<jour>-<semaine>" data-level="0..4"
const cases = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"\s+id="contribution-day-component-(\d)-(\d+)"\s+data-level="(\d)"/g)]
    .map(([, date, jour, semaine, niveau]) => ({ date, jour: +jour, semaine: +semaine, niveau: +niveau }));
if (cases.length < 300) throw new Error(`Seulement ${cases.length} cases trouvées, la page GitHub a peut-être changé`);

const nbSemaines = Math.max(...cases.map(c => c.semaine)) + 1;
const semaines = Array.from({ length: nbSemaines }, () => Array(7).fill(null));
for (const c of cases) semaines[c.semaine][c.jour] = c.niveau;

const dates = cases.map(c => c.date).sort();
const donnees = { du: dates[0], au: dates.at(-1), semaines };
await writeFile(new URL('../data/activite-github.json', import.meta.url), JSON.stringify(donnees) + '\n');
console.log(`${cases.length} jours, du ${donnees.du} au ${donnees.au}`);
