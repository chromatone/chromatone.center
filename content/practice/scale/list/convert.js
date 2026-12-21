import fs from 'fs'

const scales = JSON.parse(fs.readFileSync('./scales.json', 'utf-8'))

const doc = []

doc.push(`[cc] <https://chromatone.center/>
[ch] <cc:chroma/>

# Chroma Sets {=ch:Sets .sh:NodeShape label}

We collect [scales] {+ch:Set ?sh:targetClass} with a [decimal] {+#num ?sh:property sh:name}, [title] {+#label ?sh:property sh:name}, [chroma] {+#chroma ?sh:property sh:name}, [western] {+#western ?sh:property sh:name}, [dozenal] {+#dozenal ?sh:property sh:name}, [southeast_asia] {+#southeastAsia ?sh:property sh:name}, [zeitler] {+#zeitler ?sh:property sh:name}, [carnatic] {+#carnatic ?sh:property sh:name}, [chords] {+#chords ?sh:property sh:name}, [exoticism] {+#exoticism ?sh:property sh:name}, [african] {+#african ?sh:property sh:name}, [bedwell] {+#bedwell ?sh:property sh:name}, [messiaen] {+#messiaen ?sh:property sh:name}, [greek] {+#greek ?sh:property sh:name}, [chinese] {+#chinese ?sh:property sh:name}, [korean] {+#korean ?sh:property sh:name}, [japanese] {+#japanese ?sh:property sh:name}, [vietnamese] {+#vietnamese ?sh:property sh:name}, [myanmar] {+#myanmar ?sh:property sh:name}, [composer] {+#composer ?sh:property sh:name}, [thailand] {+#thailand ?sh:property sh:name}, [arabic] {+#arabic ?sh:property sh:name}, [hindustani] {+#hindustani ?sh:property sh:name}, [melakarta] {+#melakarta ?sh:property sh:name}, [ethiopian] {+#ethiopian ?sh:property sh:name}

**Number** {=#num .sh:PropertyShape label} comes from [num] {+ch:decimal ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} [integer] {+xsd:integer ?sh:datatype} value. **Label** {=#label .sh:PropertyShape label} comes from [label] {+label ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} value. **Chroma** {=#chroma .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chroma] {+ch:value ?sh:path}.

**Western Label** {=#western .sh:PropertyShape label} comes from [western label] {+ch:label#western ?sh:path}, **Dozenal Label** {=#dozenal .sh:PropertyShape label} comes from [dozenal label] {+ch:label#dozenal ?sh:path}, **Southeast Asia Label** {=#southeastAsia .sh:PropertyShape label} comes from [southeast asia label] {+ch:label#southeast_asia ?sh:path}, **Zeitler Label** {=#zeitler .sh:PropertyShape label} comes from [zeitler label] {+ch:label#zeitler ?sh:path}, **Carnatic Label** {=#carnatic .sh:PropertyShape label} comes from [carnatic label] {+ch:label#carnatic ?sh:path}, **Chords** {=#chords .sh:PropertyShape label} comes from [chords] {+ch:label#chords ?sh:path}, **Exoticism** {=#exoticism .sh:PropertyShape label} comes from [exoticism] {+ch:label#exoticism ?sh:path}, **African** {=#african .sh:PropertyShape label} comes from [african] {+ch:label#african ?sh:path}, **Bedwell** {=#bedwell .sh:PropertyShape label} comes from [bedwell] {+ch:label#bedwell ?sh:path}, **Messiaen** {=#messiaen .sh:PropertyShape label} comes from [messiaen] {+ch:label#messiaen ?sh:path}, **Greek** {=#greek .sh:PropertyShape label} comes from [greek] {+ch:label#greek ?sh:path}, **Chinese** {=#chinese .sh:PropertyShape label} comes from [chinese] {+ch:label#chinese ?sh:path}, **Korean** {=#korean .sh:PropertyShape label} comes from [korean] {+ch:label#korean ?sh:path}, **Japanese** {=#japanese .sh:PropertyShape label} comes from [japanese] {+ch:label#japanese ?sh:path}, **Vietnamese** {=#vietnamese .sh:PropertyShape label} comes from [vietnamese] {+ch:label#vietnamese ?sh:path}, **Myanmar** {=#myanmar .sh:PropertyShape label} comes from [myanmar] {+ch:label#myanmar ?sh:path}, **Composer** {=#composer .sh:PropertyShape label} comes from [composer] {+ch:label#composer ?sh:path}, **Thailand** {=#thailand .sh:PropertyShape label} comes from [thailand] {+ch:label#thailand ?sh:path}, **Arabic** {=#arabic .sh:PropertyShape label} comes from [arabic] {+ch:label#arabic ?sh:path}, **Hindustani** {=#hindustani .sh:PropertyShape label} comes from [hindustani] {+ch:label#hindustani ?sh:path}, **Melakarta** {=#melakarta .sh:PropertyShape label} comes from [melakarta] {+ch:label#melakarta ?sh:path}, **Ethiopian** {=#ethiopian .sh:PropertyShape label} comes from [ethiopian] {+ch:label#ethiopian ?sh:path}
 
## Set Class Cardinality {=ch:SetClassCardinalityShape .sh:NodeShape label}
Targets [Set] {+ch:Set ?sh:targetNode} for [inverse type count] {=#inverseTypeProp .sh:PropertyShape ?sh:property label}
Has [type] {sh:name} with exactly [2048] {sh:minCount sh:maxCount ^^xsd:integer} [inverseTypePath] {=cc:hasInstance ?sh:path} values as an inverse of [rdf:type] {+rdf:type ?sh:inversePath}.

We have [${Object.keys(scales).length}] pitch class collections in our list.`)

Object.entries(scales).map(([key, value]) => {
    let line = `\`${value.chroma}\` {=ch:${value.chroma} .ch:Set ch:value}=\`${chromaToDecimal(value.chroma)}\` {ch:decimal ^^xsd:integer} -  **${value.title}** {label}.`

    if (Object.keys(value.names).length) {
        const map = []
        Object.entries(value.names).forEach(([lang, names]) => {
            names.forEach(n => {
                if (value.title != n && !map.some(m => Object.values(m)[0] === n)) {
                    map.push({ [lang.replace(' ', '_').toLowerCase()]: n })
                }
            })
        })
        if (map.length) {
            line += ` Also known as `
            map.forEach(m => {
                line += `*${Object.values(m)[0]}* {ch:label#${Object.keys(m)[0]}} `
            })
        }

    }
    doc.push(line)
})

fs.writeFileSync('./chroma.md', doc.join('\n\n'))



function chromaToDecimal(binaryString) {
    return parseInt(binaryString, 2);
}

function decimalToChroma(decimalId) {
    let binary = decimalId.toString(2);
    while (binary.length < 12) {
        binary = "0" + binary;
    }
    return binary;
}