import fs from 'fs';

const scales = JSON.parse(fs.readFileSync('./scales.json', 'utf-8'));
const chromaMD = fs.readFileSync('./chroma.md', 'utf-8');
const marker = '=== procedural content below ===';
const preamble = chromaMD.split(marker)[0];

// SYMMETRIZED Tenney height by interval CLASS
const TENNEY_IC = [0.00, 7.91, 6.17, 4.91, 4.32, 3.58, 5.13];
const toIC = (d) => Math.min(d, 12 - d);

function stabilityRank(chroma) {
    const notes = [];
    for (let i = 0; i < 12; i++) if (chroma[i] === '1') notes.push(i);
    const n = notes.length;
    if (n === 0) return [999, 999999, 999999];
    if (n === 1) return [0, 0, 0];

    const tier = n <= 2 ? 0 : n <= 4 ? 1 : n <= 7 ? 2 : 3;

    let total = 0, pairs = 0, worst = 0;
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
            const ic = toIC((notes[j] - notes[i] + 12) % 12);
            const h = TENNEY_IC[ic];
            total += h;
            if (h > worst) worst = h;
            pairs++;
        }
    const avg = total / pairs;

    const penalty = worst > 6.0 ? (worst - 6.0) * 2.0 : 0;
    const composite = avg + penalty;

    // Internal integer value for sorting and RDF storage
    let intVal = 0;
    for (let i = 0; i < 12; i++) intVal |= (chroma[i] === '1' ? 1 : 0) << (11 - i);

    return [tier, Math.round(composite * 1000), intVal];
}

function compare(a, b) {
    const ra = stabilityRank(a.chroma);
    const rb = stabilityRank(b.chroma);
    for (let i = 0; i < 3; i++) {
        if (ra[i] !== rb[i]) return ra[i] - rb[i];
    }
    return 0;
}

// Convert binary chroma string to integer
function chromaToInt(binaryString) {
    return parseInt(binaryString, 2);
}

// Format integer as zero-padded 4-digit octal with 0o prefix
function toOctal(intVal) {
    return '0o' + intVal.toString(8).padStart(4, '0');
}

const doc = [preamble + `\n${marker}\n`];

Object.values(scales)
    .sort(compare)
    .forEach((value, index) => {
        const stabilityIndex = index + 1;
        const intVal = chromaToInt(value.chroma);
        const octalStr = toOctal(intVal);

        // Display octal for humans; store integer for RDF
        let line = `\`${value.chroma}\` {=ch:${value.chroma} .ch:Set ch:binary}=\`${octalStr}\` {ch:octal} - [${stabilityIndex}] {ch:chroma/stabilityIndex ^^xsd:integer}. **${value.title}** {label}.`;

        if (Object.keys(value.names).length) {
            const map = [];
            Object.entries(value.names).forEach(([lang, names]) => {
                names.forEach(n => {
                    if (value.title !== n && !map.some(m => Object.values(m)[0] === n)) {
                        map.push({ [lang.replace(' ', '_').toLowerCase()]: n });
                    }
                });
            });
            if (map.length) {
                line += ` Also known as `;
                map.forEach(m => {
                    line += `*${Object.values(m)[0]}* {ch:label#${Object.keys(m)[0]}} `;
                });
            }
        }

        doc.push(line);
    });

fs.writeFileSync('./chroma.md', doc.join('\n\n'));