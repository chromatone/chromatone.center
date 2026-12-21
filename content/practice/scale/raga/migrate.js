import { evaluate } from 'mdld-parse'
import fs from 'fs'

const ml = JSON.parse(fs.readFileSync('./melakarta.json', 'utf-8'))

const rg = ml.map(r => `${r.num % 6 == 1 ? '\n### ' + r.group + '\n' : ""}
**${r.num}** {=mk:${r.num} .mk:Raga mk:num ^^xsd:integer}. **${r.title}** {label @sa-Latn} ([${r.sanskrit}] {mk:sanskrit @sa}) has chroma \`${r.chroma}\` {mk:chroma} ([see also] {+cc:chroma/${r.chroma} ?seeAlso}) and is read as ascending \`${r.asc}\` {mk:ascending} and descending \`${r.dec}\` {mk:descending} notes. It belongs to the *${r.category}* {+mk:${r.category.split(' ')[0].toLowerCase()} ?mk:madhyama} category and is a part of the *${r.group}* {+mk:${r.group.split(' ')[0].toLowerCase()} ?mk:chakra}.  `).join('\n')

const text = `[cc] <https://chromatone.center/>
[mk] <cc:practice/scale/raga/>

# Melakarta Raga System {=mk:Melakarta .prov:Entity label}

At the root ragas are divided in two parts we call a [Category] {+mk:Category .Class !isDefinedBy label} by the choice of the 4th degree of the scale - the Madhyama. Inside each category we have 6 chakras of 6 instances of **Raga** {=mk:Raga .Class label}.

**Categories** {=mk:Categories .sh:NodeShape label} list every [category] {+mk:Category ?sh:targetClass} with a \`label\` {=#categoryLabel .sh:PropertyShape  ?sh:property sh:name} - exactly [1] {sh:minCount ^^xsd:integer} [label] {+label ?sh:path} value [and] {=mk:Categories} a **member** {=#categoryMember .sh:PropertyShape ?sh:property sh:name} at [member] {+member ?path} that satisfies the **Chakra Shape** {+mk:Chakras ?sh:node}.

**Chakras** {=mk:Chakras .sh:NodeShape label} list every [chakra] {+mk:Chakra ?sh:targetClass} with a **label** {+#chakraLabel .sh:PropertyShape ?sh:property sh:name} - at least [1] {sh:minCount ^^xsd:integer} [label] {+label ?sh:path} value.

The **Shuddha Madhyama** {=mk:shuddha .mk:Category label} uses regular P4 and includes *Indu* {+mk:indu .mk:Chakra ?member label}, *Netra* {+mk:netra .mk:Chakra ?member label}, *Agni* {+mk:agni .mk:Chakra ?member label}, *Veda* {+mk:veda .mk:Chakra ?member label}, *Bana* {+mk:bana .mk:Chakra ?member label}, *Rutu* {+mk:rutu .mk:Chakra ?member label}.

The **Prati Madhyama** {=mk:prati .mk:Category label} uses the sharp madhyama - the TT tritone and includes *Rishi* {+mk:rishi .mk:Chakra ?member label}, *Vasu* {+mk:vasu .mk:Chakra ?member label}, *Brahma* {+mk:brahma .mk:Chakra ?member label}, *Disi* {+mk:disi .mk:Chakra ?member label}, *Rudra* {+mk:rudra .mk:Chakra ?member label}, *Aditya* {+mk:aditya .mk:Chakra ?member label}.

## Ragas {=mk:Ragas .sh:NodeShape label}

We collect [ragas] {+mk:Raga ?sh:targetClass} with a [num] {+#num ?sh:property sh:name}, [title] {+#label ?sh:property sh:name}, [chroma] {+#chroma ?sh:property sh:name}, [asc] {+#ascending ?sh:property sh:name}, [dec] {+#descending ?sh:property sh:name} sequences along with the [category] {+#category ?sh:property sh:name} and [group] {+#chakra ?sh:property sh:name} they belong to.

**Number** {=#num .sh:PropertyShape label} comes from [num] {+mk:num ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} [integer] {+xsd:integer ?sh:datatype} value. **Label** {=#label .sh:PropertyShape label} comes from [label] {+label ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} value. **Chroma** {=#chroma .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chroma] {+mk:chroma ?sh:path}. **Category** {=#category .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [category] {+mk:madhyama ?sh:path}. **Chakra** {=#chakra .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chakra] {+mk:chakra ?sh:path}. **Ascending** {=#ascending .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [ascending] {+mk:ascending ?sh:path}. **Descending** {=#descending .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [descending] {+mk:descending ?sh:path}.

Now the complete list of all 72 ragas:
${rg}`

fs.writeFileSync('./raga.md', text)






