import fs from 'fs'
import { fileURLToPath } from 'url'
import { evaluate } from 'mdld-parse'

export default {
  load: async () => {
    const text = fs.readFileSync(fileURLToPath(new URL('./raga.md', import.meta.url)), 'utf-8')
    const { records } = evaluate({ text })
    const ragas = records['https://chromatone.center/practice/scale/raga/Ragas']
    for (const raga in ragas) {
      ragas[raga].category = records['https://chromatone.center/practice/scale/raga/Categories'][ragas[raga].category].label
      ragas[raga].group = records['https://chromatone.center/practice/scale/raga/Chakras'][ragas[raga].group].label + " Chakra"
    }
    return Object.values(ragas)
  }
}