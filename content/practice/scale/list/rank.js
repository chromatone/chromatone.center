function stabilityRank(chroma) {
  const notes = [];
  for (let i = 0; i < 12; i++) {
    if (chroma[i] === '1') notes.push(i);
  }
  const n = notes.length;
  if (n === 0) return 0;

  const tier = n <= 2 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : n <= 7 ? 4 : 5;

  // Harmonic partials by generator distance (abs)
  // P1=1, P5/P4=3, M2/m7=9, m3/M6=5, M3/m6=5, m2/M7=15, TT=7
  const partialForGen = [1, 3, 9, 5, 5, 15, 7];

  // Weight as integer: LCM of all partials = 315
  // 315 / partial gives integer weights: 315, 105, 35, 63, 63, 21, 45
  const LCM = 315;
  const weight = s => {
    const g = Math.abs(((s * 7) % 12) > 6 ? ((s * 7) % 12) - 12 : (s * 7) % 12);
    const partial = partialForGen[g] || 15;
    return LCM / partial; // always integer
  };

  let totalW = 0, pairs = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      totalW += weight((notes[j] - notes[i] + 12) % 12);
      pairs++;
    }
  }

  // Average consonance as integer: multiply by pairs to avoid division
  // Then scale so it fits cleanly in the rank without floats
  const avgCScaled = pairs > 0 ? Math.round((totalW * 100) / pairs) : LCM * 100;

  const noteSum = notes.reduce((a, b) => a + b, 0);

  // Final rank: pure integer, same sort order as before
  return tier * 100000 + (LCM * 100 - avgCScaled) + noteSum;
}