[cc] <https://chromatone.center/>
[ch] <cc:chroma/>

# Chroma Set Catalog

This catalog enumerates all **2,048 rooted pitch-class sets** in 12-Tone Equal Temperament — every possible combination of pitches that includes the tonic. Each set is identified by its 12-bit chroma string (MSB-first, root at bit 11) and assigned a unique **Stability Index** from 1 to 2,048.

### Stability Ordering Methodology

Sets are ranked by a **parameter-free acoustic complexity metric** derived from Tenney harmonic distance `log2(n * d)` of the nearest just-intonation ratio for each interval class. The ranking uses:

1.  **Cardinality tier** (dyads → triads/tetrads → pentads/heptads → dense sets) as primary sort
2.  **Symmetrized pairwise Tenney height** (interval-class based, inversion-invariant) with soft worst-interval penalty as secondary sort
3.  **Decimal chroma ID** as deterministic tiebreaker

This produces an exploration order grounded in **ratio complexity**, not cultural convention or tunable weights. Consonant open sonorities (unison, P5, P4, sus triads) appear first; chromatic clusters and maximally dissonant aggregates appear last. Diatonic modes emerge mid-sequence (~#493 for Ionian) because they contain two minor seconds — an honest reflection of their acoustic complexity relative to anhemitonic pentatonics and stacked-fifth triads.

> **Note:** This index measures *static vertical consonance* — how stable a set sounds when sustained simultaneously. It does not model *melodic coherence*, tonal function, or cultural significance. A set's position here reflects acoustic simplicity, not musical importance. Pedagogical sequencing should use this as one dimension alongside modal, functional, and ethnomusicological frameworks.

### Cross-Cultural Nomenclature

Each set carries labels from **26 naming traditions**: Western functional theory, Dozenal solfège, Zeitler/Bedwell taxonomy, Carnatic Melakarta, Hindustani thaat, Greek harmoniai, Japanese gagaku, Chinese gongche, Korean pyeongjo, Vietnamese ngũ cung, Myanmar mahāgīta, Thai lai, Arabic maqam, Ethiopian kinit, Southeast Asian indigenous systems, Messiaen MOLT classification, and composer-specific coinages. Many sets have no name in most traditions; unnamed sets retain their algorithmic identifiers.

### Known Limitations

-   Tenney heights use nearest JI approximations; actual 12-TET intervals deviate ≤14¢
-   No spectral/timbre modeling (consonance is timbre-dependent)
-   No register or voicing information (chroma discards octave placement)
-   Root is fixed at bit 11; tonal centrality is assumed, not inferred
-   Cardinality tiers are pedagogical boundaries, not acoustic phase transitions

### References

-   Tenney, J. (1984). *Just Intonation Explained*. Xenharmonikon.
-   Keenan, D. (2016). *A Fokker Block Approximation of 12-TET*.
-   Sethares, W. (2005). *Tuning, Timbre, Spectrum, Scale*. Springer.
-   Ring, I. *The Exciting Universe of Music Theory*. ianring.com/musictheory/scales/
-   Kholopov, Y. (1988). *Harmony: Theoretical Course*. Muzyka.
-   Bershadskaya, T. (1978). *Lectures on Harmony*. Leningrad Conservatory.

# Chroma Sets {=ch:Sets .sh:NodeShape label}

We collect [scales] {+ch:Set ?sh:targetClass} with a [decimal] {+#num ?sh:property sh:name}, [title] {+#label ?sh:property sh:name}, [chroma] {+#chroma ?sh:property sh:name}, [western] {+#western ?sh:property sh:name}, [dozenal] {+#dozenal ?sh:property sh:name}, [southeast_asia] {+#southeastAsia ?sh:property sh:name}, [zeitler] {+#zeitler ?sh:property sh:name}, [carnatic] {+#carnatic ?sh:property sh:name}, [chords] {+#chords ?sh:property sh:name}, [exoticism] {+#exoticism ?sh:property sh:name}, [african] {+#african ?sh:property sh:name}, [bedwell] {+#bedwell ?sh:property sh:name}, [messiaen] {+#messiaen ?sh:property sh:name}, [greek] {+#greek ?sh:property sh:name}, [chinese] {+#chinese ?sh:property sh:name}, [korean] {+#korean ?sh:property sh:name}, [japanese] {+#japanese ?sh:property sh:name}, [vietnamese] {+#vietnamese ?sh:property sh:name}, [myanmar] {+#myanmar ?sh:property sh:name}, [composer] {+#composer ?sh:property sh:name}, [thailand] {+#thailand ?sh:property sh:name}, [arabic] {+#arabic ?sh:property sh:name}, [hindustani] {+#hindustani ?sh:property sh:name}, [melakarta] {+#melakarta ?sh:property sh:name}, [ethiopian] {+#ethiopian ?sh:property sh:name}

**Number** {=#num .sh:PropertyShape label} comes from [num] {+ch:decimal ?sh:path}ber - only [1] {sh:minCount sh:maxCount ^^xsd:integer} [integer] {+xsd:integer ?sh:datatype} value. **Label** {=#label .sh:PropertyShape label} comes from [label] {+label ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} value. **Chroma** {=#chroma .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chroma] {+ch:binary ?sh:path}.

**Western Label** {=#western .sh:PropertyShape label} comes from [western label] {+ch:label#western ?sh:path}, **Dozenal Label** {=#dozenal .sh:PropertyShape label} comes from [dozenal label] {+ch:label#dozenal ?sh:path}, **Southeast Asia Label** {=#southeastAsia .sh:PropertyShape label} comes from [southeast asia label] {+ch:label#southeast_asia ?sh:path}, **Zeitler Label** {=#zeitler .sh:PropertyShape label} comes from [zeitler label] {+ch:label#zeitler ?sh:path}, **Carnatic Label** {=#carnatic .sh:PropertyShape label} comes from [carnatic label] {+ch:label#carnatic ?sh:path}, **Chords** {=#chords .sh:PropertyShape label} comes from [chords] {+ch:label#chords ?sh:path}, **Exoticism** {=#exoticism .sh:PropertyShape label} comes from [exoticism] {+ch:label#exoticism ?sh:path}, **African** {=#african .sh:PropertyShape label} comes from [african] {+ch:label#african ?sh:path}, **Bedwell** {=#bedwell .sh:PropertyShape label} comes from [bedwell] {+ch:label#bedwell ?sh:path}, **Messiaen** {=#messiaen .sh:PropertyShape label} comes from [messiaen] {+ch:label#messiaen ?sh:path}, **Greek** {=#greek .sh:PropertyShape label} comes from [greek] {+ch:label#greek ?sh:path}, **Chinese** {=#chinese .sh:PropertyShape label} comes from [chinese] {+ch:label#chinese ?sh:path}, **Korean** {=#korean .sh:PropertyShape label} comes from [korean] {+ch:label#korean ?sh:path}, **Japanese** {=#japanese .sh:PropertyShape label} comes from [japanese] {+ch:label#japanese ?sh:path}, **Vietnamese** {=#vietnamese .sh:PropertyShape label} comes from [vietnamese] {+ch:label#vietnamese ?sh:path}, **Myanmar** {=#myanmar .sh:PropertyShape label} comes from [myanmar] {+ch:label#myanmar ?sh:path}, **Composer** {=#composer .sh:PropertyShape label} comes from [composer] {+ch:label#composer ?sh:path}, **Thailand** {=#thailand .sh:PropertyShape label} comes from [thailand] {+ch:label#thailand ?sh:path}, **Arabic** {=#arabic .sh:PropertyShape label} comes from [arabic] {+ch:label#arabic ?sh:path}, **Hindustani** {=#hindustani .sh:PropertyShape label} comes from [hindustani] {+ch:label#hindustani ?sh:path}, **Melakarta** {=#melakarta .sh:PropertyShape label} comes from [melakarta] {+ch:label#melakarta ?sh:path}, **Ethiopian** {=#ethiopian .sh:PropertyShape label} comes from [ethiopian] {+ch:label#ethiopian ?sh:path}
 
## Set Class Cardinality {=ch:SetClassCardinalityShape .sh:NodeShape label}

Targets [Set] {+ch:Set ?sh:targetNode} for [inverse type count] {=#inverseTypeProp .sh:PropertyShape ?sh:property label}
Has [type] {sh:name} with exactly [2048] {sh:minCount sh:maxCount ^^xsd:integer} [inverseTypePath] {=cc:hasInstance ?sh:path} values as an inverse of [rdf:type] {+rdf:type ?sh:inversePath}.

We have [2048] pitch class collections in our list.





=== procedural content below ===


`100000000000` {=ch:100000000000 .ch:Set ch:binary}=`0o4000` {ch:octal} - [1] {ch:chroma/stabilityIndex ^^xsd:integer}. **Unison** {label}. Also known as *P1* {ch:label#intervals} *Octave* {ch:label#intervals} *Monotonic* {ch:label#western} *0ian* {ch:label#dozenal} 

`100000010000` {=ch:100000010000 .ch:Set ch:binary}=`0o4020` {ch:octal} - [2] {ch:chroma/stabilityIndex ^^xsd:integer}. **Perfect Fifth** {label}. Also known as *P5* {ch:label#intervals} *Niagari Ditonic* {ch:label#japanese} *Kmhmu 2 Tone Type 1* {ch:label#southeast_asia} *7ian* {ch:label#dozenal} 

`100001000000` {=ch:100001000000 .ch:Set ch:binary}=`0o4100` {ch:octal} - [3] {ch:chroma/stabilityIndex ^^xsd:integer}. **Perfect Fourth** {label}. Also known as *P4* {ch:label#intervals} *Fourth* {ch:label#western} *MiaoYao 2 Tone* {ch:label#southeast_asia} *5ian* {ch:label#dozenal} 

`100000001000` {=ch:100000001000 .ch:Set ch:binary}=`0o4010` {ch:octal} - [4] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Sixth Ditone** {label}. Also known as *8ian* {ch:label#dozenal} 

`100010000000` {=ch:100010000000 .ch:Set ch:binary}=`0o4200` {ch:octal} - [5] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Third** {label}. Also known as *M3* {ch:label#intervals} *4ian* {ch:label#dozenal} 

`100000000100` {=ch:100000000100 .ch:Set ch:binary}=`0o4004` {ch:octal} - [6] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Sixth Ditone** {label}. Also known as *9ian* {ch:label#dozenal} 

`100100000000` {=ch:100100000000 .ch:Set ch:binary}=`0o4400` {ch:octal} - [7] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Third** {label}. Also known as *3ian* {ch:label#dozenal} 

`100000100000` {=ch:100000100000 .ch:Set ch:binary}=`0o4040` {ch:octal} - [8] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tritone** {label}. Also known as *Diminished Fifth* {ch:label#western} *Augmented Fourth* {ch:label#western} *6ian* {ch:label#dozenal} 

`100000000010` {=ch:100000000010 .ch:Set ch:binary}=`0o4002` {ch:octal} - [9] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Seventh** {label}. Also known as *Warao Ditonic* {ch:label#exoticisms} *m7* {ch:label#intervals} *Tian* {ch:label#dozenal} 

`101000000000` {=ch:101000000000 .ch:Set ch:binary}=`0o5000` {ch:octal} - [10] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Second** {label}. Also known as *Vietnamese Ditonic* {ch:label#exoticisms} *Whole Tone* {ch:label#intervals} *Karen 2 Tone* {ch:label#southeast_asia} *Kmhmu 2 Tone Type 2* {ch:label#southeast_asia} *2ian* {ch:label#dozenal} 

`100000000001` {=ch:100000000001 .ch:Set ch:binary}=`0o4001` {ch:octal} - [11] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Seventh Ditone** {label}. Also known as *Duotonic Chromatic Descending* {ch:label#western} *Eian* {ch:label#dozenal} 

`110000000000` {=ch:110000000000 .ch:Set ch:binary}=`0o6000` {ch:octal} - [12] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Second** {label}. Also known as *m2* {ch:label#intervals} *Semitone* {ch:label#western} *Hemitone Prime* {ch:label#western} *Duotonic Chromatic* {ch:label#western} *1ian* {ch:label#dozenal} 

`100001000100` {=ch:100001000100 .ch:Set ch:binary}=`0o4104` {ch:octal} - [13] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 3 Tone Type 4** {label}. Also known as *DEWian* {ch:label#dozenal} 

`100001001000` {=ch:100001001000 .ch:Set ch:binary}=`0o4110` {ch:octal} - [14] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 3 Tone Type 3** {label}. Also known as *Karen 5 Tone Type 3* {ch:label#southeast_asia} *VALian* {ch:label#dozenal} 

`100010000100` {=ch:100010000100 .ch:Set ch:binary}=`0o4204` {ch:octal} - [15] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bilwadala** {label}. Also known as *REMian* {ch:label#dozenal} 

`100010010000` {=ch:100010010000 .ch:Set ch:binary}=`0o4220` {ch:octal} - [16] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Triad** {label}. Also known as *Raga Malasri* {ch:label#carnatic} *Peruvian Tritonic 1* {ch:label#exoticisms} *Kmhmu 3 Tone Type 2* {ch:label#southeast_asia} *MAJian* {ch:label#dozenal} 

`100100001000` {=ch:100100001000 .ch:Set ch:binary}=`0o4410` {ch:octal} - [17] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOXian** {label}.

`100100010000` {=ch:100100010000 .ch:Set ch:binary}=`0o4420` {ch:octal} - [18] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Triad** {label}. Also known as *Peruvian Tritonic 2* {ch:label#exoticisms} *MINian* {ch:label#dozenal} 

`100010001000` {=ch:100010001000 .ch:Set ch:binary}=`0o4210` {ch:octal} - [19] {ch:chroma/stabilityIndex ^^xsd:integer}. **Augmented Triad** {label}. Also known as *Minoric* {ch:label#zeitler} *AUGian* {ch:label#dozenal} 

`100001000010` {=ch:100001000010 .ch:Set ch:binary}=`0o4102` {ch:octal} - [20] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sansagari** {label}. Also known as *Karen 3 Tone Type 5* {ch:label#southeast_asia} *BOWian* {ch:label#dozenal} 

`100001010000` {=ch:100001010000 .ch:Set ch:binary}=`0o4120` {ch:octal} - [21] {ch:chroma/stabilityIndex ^^xsd:integer}. **Suspended Fourth Triad** {label}. Also known as *Raga Sarvasri* {ch:label#carnatic} *Warao Tritonic* {ch:label#exoticisms} *SUSian* {ch:label#dozenal} 

`101000010000` {=ch:101000010000 .ch:Set ch:binary}=`0o5020` {ch:octal} - [22] {ch:chroma/stabilityIndex ^^xsd:integer}. **Suspended Second Triad** {label}. Also known as *Kmhmu 3 Tone Type 1* {ch:label#southeast_asia} *REPian* {ch:label#dozenal} 

`100010010100` {=ch:100010010100 .ch:Set ch:binary}=`0o4224` {ch:octal} - [23] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 4 Tone Type 3** {label}. Also known as *MiaoYao 4 Tone Type 2* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 4* {ch:label#southeast_asia} *Epathic* {ch:label#zeitler} *EBOian* {ch:label#dozenal} 

`100100010010` {=ch:100100010010 .ch:Set ch:binary}=`0o4422` {ch:octal} - [24] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bi Yu** {label}. Also known as *Minor Seventh* {ch:label#chords} *Kmhmu 4 Tone Type 1* {ch:label#southeast_asia} *Eporic* {ch:label#zeitler} *RADian* {ch:label#dozenal} 

`100101001000` {=ch:100101001000 .ch:Set ch:binary}=`0o4510` {ch:octal} - [25] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 4 Tone Type 3** {label}. Also known as *Mynic* {ch:label#zeitler} *ARTian* {ch:label#dozenal} 

`101001000100` {=ch:101001000100 .ch:Set ch:binary}=`0o5104` {ch:octal} - [26] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 4 Tone Type 4** {label}. Also known as *Rothic* {ch:label#zeitler} *DIRian* {ch:label#dozenal} 

`100000100100` {=ch:100000100100 .ch:Set ch:binary}=`0o4044` {ch:octal} - [27] {ch:chroma/stabilityIndex ^^xsd:integer}. **ILLian** {label}.

`100100000100` {=ch:100100000100 .ch:Set ch:binary}=`0o4404` {ch:octal} - [28] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASTian** {label}.

`100100100000` {=ch:100100100000 .ch:Set ch:binary}=`0o4440` {ch:octal} - [29] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminished Triad** {label}. Also known as *DIMian* {ch:label#dozenal} 

`100100100100` {=ch:100100100100 .ch:Set ch:binary}=`0o4444` {ch:octal} - [30] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminished Seventh** {label}. Also known as *Phrynic* {ch:label#zeitler} *FULian* {ch:label#dozenal} 

`100001010010` {=ch:100001010010 .ch:Set ch:binary}=`0o4122` {ch:octal} - [31] {ch:chroma/stabilityIndex ^^xsd:integer}. **Genus Primum Inverse** {label}. Also known as *Kmhmu 4 Tone Type 3* {ch:label#southeast_asia} *HEJian* {ch:label#dozenal} 

`100101000010` {=ch:100101000010 .ch:Set ch:binary}=`0o4502` {ch:octal} - [32] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 4 Tone Type 1** {label}. Also known as *GONian* {ch:label#dozenal} 

`101000010100` {=ch:101000010100 .ch:Set ch:binary}=`0o5024` {ch:octal} - [33] {ch:chroma/stabilityIndex ^^xsd:integer}. **DUYian** {label}.

`101001010000` {=ch:101001010000 .ch:Set ch:binary}=`0o5120` {ch:octal} - [34] {ch:chroma/stabilityIndex ^^xsd:integer}. **Genus Primum** {label}. Also known as *Karen 4 Tone Type 2* {ch:label#southeast_asia} *MiaoYao 4 Tone Type 1* {ch:label#southeast_asia} *BAQian* {ch:label#dozenal} 

`100001001010` {=ch:100001001010 .ch:Set ch:binary}=`0o4112` {ch:octal} - [35] {ch:chroma/stabilityIndex ^^xsd:integer}. **Akha 4 Tone Type 2** {label}. Also known as *Lahuzu 4 Tone Type 5* {ch:label#southeast_asia} *Genus Primum Inverse* {ch:label#western} *IPLian* {ch:label#dozenal} 

`100001010100` {=ch:100001010100 .ch:Set ch:binary}=`0o4124` {ch:octal} - [36] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 4 Tone Type 1** {label}. Also known as *MiaoYao 4 Tone Type 3* {ch:label#southeast_asia} *ESTian* {ch:label#dozenal} 

`100100001010` {=ch:100100001010 .ch:Set ch:binary}=`0o4412` {ch:octal} - [37] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUVian** {label}.

`100101010000` {=ch:100101010000 .ch:Set ch:binary}=`0o4520` {ch:octal} - [38] {ch:chroma/stabilityIndex ^^xsd:integer}. **Vietnamese Tetratonic** {label}. Also known as *Akha 4 Tone Type 1* {ch:label#southeast_asia} *Lahuzu 4 Tone Type 6* {ch:label#southeast_asia} *BASian* {ch:label#dozenal} 

`101000010010` {=ch:101000010010 .ch:Set ch:binary}=`0o5022` {ch:octal} - [39] {ch:chroma/stabilityIndex ^^xsd:integer}. **ALKian** {label}.

`101001000010` {=ch:101001000010 .ch:Set ch:binary}=`0o5102` {ch:octal} - [40] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 4 Tone Type 4** {label}. Also known as *GILian* {ch:label#dozenal} 

`101010000100` {=ch:101010000100 .ch:Set ch:binary}=`0o5204` {ch:octal} - [41] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEHian** {label}.

`101010010000` {=ch:101010010000 .ch:Set ch:binary}=`0o5220` {ch:octal} - [42] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eskimo Tetratonic** {label}. Also known as *Lahuzu 4 Tone Type 2* {ch:label#southeast_asia} *BEJian* {ch:label#dozenal} 

`100010010010` {=ch:100010010010 .ch:Set ch:binary}=`0o4222` {ch:octal} - [43] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mahathi** {label}. Also known as *Antara Kaishiaki* {ch:label#carnatic} *Dominant Seventh* {ch:label#chords} *Daric* {ch:label#zeitler} *DOMian* {ch:label#dozenal} 

`100010100100` {=ch:100010100100 .ch:Set ch:binary}=`0o4244` {ch:octal} - [44] {ch:chroma/stabilityIndex ^^xsd:integer}. **Saric** {label}. Also known as *DOSian* {ch:label#dozenal} 

`100100010100` {=ch:100100010100 .ch:Set ch:binary}=`0o4424` {ch:octal} - [45] {ch:chroma/stabilityIndex ^^xsd:integer}. **Byptic** {label}. Also known as *DUBian* {ch:label#dozenal} 

`100100100010` {=ch:100100100010 .ch:Set ch:binary}=`0o4442` {ch:octal} - [46] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeraphic** {label}. Also known as *HAFian* {ch:label#dozenal} 

`100100101000` {=ch:100100101000 .ch:Set ch:binary}=`0o4450` {ch:octal} - [47] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lonic** {label}. Also known as *CAMian* {ch:label#dozenal} 

`100101000100` {=ch:100101000100 .ch:Set ch:binary}=`0o4504` {ch:octal} - [48] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phradic** {label}. Also known as *DITian* {ch:label#dozenal} 

`101000100100` {=ch:101000100100 .ch:Set ch:binary}=`0o5044` {ch:octal} - [49] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bolic** {label}. Also known as *DILian* {ch:label#dozenal} 

`101001001000` {=ch:101001001000 .ch:Set ch:binary}=`0o5110` {ch:octal} - [50] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Haripriya** {label}. Also known as *Zoptic* {ch:label#zeitler} *BURian* {ch:label#dozenal} 

`100000010010` {=ch:100000010010 .ch:Set ch:binary}=`0o4022` {ch:octal} - [51] {ch:chroma/stabilityIndex ^^xsd:integer}. **CHOian** {label}.

`100000010100` {=ch:100000010100 .ch:Set ch:binary}=`0o4024` {ch:octal} - [52] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 3 Tone Type 1** {label}. Also known as *Lahuzu 5 Tone Type 6* {ch:label#southeast_asia} *DUWian* {ch:label#dozenal} 

`100100000010` {=ch:100100000010 .ch:Set ch:binary}=`0o4402` {ch:octal} - [53] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ute Tritonic** {label}. Also known as *ALLian* {ch:label#dozenal} 

`100101000000` {=ch:100101000000 .ch:Set ch:binary}=`0o4500` {ch:octal} - [54] {ch:chroma/stabilityIndex ^^xsd:integer}. **Vietnamese Tritonic** {label}. Also known as *Karen 3 Tone Type 2* {ch:label#southeast_asia} *ACHian* {ch:label#dozenal} 

`101000000100` {=ch:101000000100 .ch:Set ch:binary}=`0o5004` {ch:octal} - [55] {ch:chroma/stabilityIndex ^^xsd:integer}. **ALUian** {label}.

`101001000000` {=ch:101001000000 .ch:Set ch:binary}=`0o5100` {ch:octal} - [56] {ch:chroma/stabilityIndex ^^xsd:integer}. **Akha 3 Tone** {label}. Also known as *Karen 3 Tone Type 1* {ch:label#southeast_asia} *Lahuzu 3 Tone Type 2* {ch:label#southeast_asia} *AFOian* {ch:label#dozenal} *Minor Seventh Trichord* {ch:label#western} 

`100010001010` {=ch:100010001010 .ch:Set ch:binary}=`0o4212` {ch:octal} - [57] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolic** {label}. Also known as *BOGian* {ch:label#dozenal} 

`100010101000` {=ch:100010101000 .ch:Set ch:binary}=`0o4250` {ch:octal} - [58] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kmhmu 4 Tone Type 2** {label}. Also known as *Than you Chaukpauk Hninloun* {ch:label#myanmar} *Koptic* {ch:label#zeitler} *CAKian* {ch:label#dozenal} 

`101000100010` {=ch:101000100010 .ch:Set ch:binary}=`0o5042` {ch:octal} - [59] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydic** {label}. Also known as *GOFian* {ch:label#dozenal} 

`101010001000` {=ch:101010001000 .ch:Set ch:binary}=`0o5210` {ch:octal} - [60] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolyric** {label}. Also known as *BUHian* {ch:label#dozenal} 

`100000100010` {=ch:100000100010 .ch:Set ch:binary}=`0o4042` {ch:octal} - [61] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOCian** {label}.

`100000101000` {=ch:100000101000 .ch:Set ch:binary}=`0o4050` {ch:octal} - [62] {ch:chroma/stabilityIndex ^^xsd:integer}. **CAHian** {label}.

`100010000010` {=ch:100010000010 .ch:Set ch:binary}=`0o4202` {ch:octal} - [63] {ch:chroma/stabilityIndex ^^xsd:integer}. **HITian** {label}.

`100010100000` {=ch:100010100000 .ch:Set ch:binary}=`0o4240` {ch:octal} - [64] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 3 Tone Type 6** {label}. Also known as *DISian* {ch:label#dozenal} 

`100010100010` {=ch:100010100010 .ch:Set ch:binary}=`0o4242` {ch:octal} - [65] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Truncated Mode 6 Inverse** {label}. Also known as *T6 First Rotation* {ch:label#messiaen} *Messiaen 6th Mode Truncated Inversed* {ch:label#messiaen} *Stathic* {ch:label#zeitler} *OPHian* {ch:label#dozenal} 

`101000001000` {=ch:101000001000 .ch:Set ch:binary}=`0o5010` {ch:octal} - [66] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOZian** {label}.

`101000100000` {=ch:101000100000 .ch:Set ch:binary}=`0o5040` {ch:octal} - [67] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEZian** {label}.

`101000101000` {=ch:101000101000 .ch:Set ch:binary}=`0o5050` {ch:octal} - [68] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Truncated Mode 6** {label}. Also known as *T6 Prime Mode* {ch:label#messiaen} *Messiaen 6th Mode Truncated* {ch:label#messiaen} *Dadic* {ch:label#zeitler} *CARian* {ch:label#dozenal} 

`100000101010` {=ch:100000101010 .ch:Set ch:binary}=`0o4052` {ch:octal} - [69] {ch:chroma/stabilityIndex ^^xsd:integer}. **ISKian** {label}.

`101000001010` {=ch:101000001010 .ch:Set ch:binary}=`0o5012` {ch:octal} - [70] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUSian** {label}.

`101010000010` {=ch:101010000010 .ch:Set ch:binary}=`0o5202` {ch:octal} - [71] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIBian** {label}.

`101010100000` {=ch:101010100000 .ch:Set ch:binary}=`0o5240` {ch:octal} - [72] {ch:chroma/stabilityIndex ^^xsd:integer}. **SEGian** {label}.

`100000001010` {=ch:100000001010 .ch:Set ch:binary}=`0o4012` {ch:octal} - [73] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUQian** {label}.

`101000000010` {=ch:101000000010 .ch:Set ch:binary}=`0o5002` {ch:octal} - [74] {ch:chroma/stabilityIndex ^^xsd:integer}. **AMPian** {label}.

`101010000000` {=ch:101010000000 .ch:Set ch:binary}=`0o5200` {ch:octal} - [75] {ch:chroma/stabilityIndex ^^xsd:integer}. **Wholetone Trichord** {label}. Also known as *ACLian* {ch:label#dozenal} 

`100010010001` {=ch:100010010001 .ch:Set ch:binary}=`0o4221` {ch:octal} - [76] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Seventh** {label}. Also known as *Karen 4 Tone Type 5* {ch:label#southeast_asia} *Thaptic* {ch:label#zeitler} *JEMian* {ch:label#dozenal} 

`100011000100` {=ch:100011000100 .ch:Set ch:binary}=`0o4304` {ch:octal} - [77] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phratic** {label}. Also known as *DIYian* {ch:label#dozenal} 

`100100011000` {=ch:100100011000 .ch:Set ch:binary}=`0o4430` {ch:octal} - [78] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lothic** {label}. Also known as *CIZian* {ch:label#dozenal} 

`110001001000` {=ch:110001001000 .ch:Set ch:binary}=`0o6110` {ch:octal} - [79] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Lavangi** {label}. Also known as *Gowleeswari* {ch:label#carnatic} *Aerathic* {ch:label#zeitler} *MUZian* {ch:label#dozenal} 

`100010001001` {=ch:100010001001 .ch:Set ch:binary}=`0o4211` {ch:octal} - [80] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyphic** {label}. Also known as *GUMian* {ch:label#dozenal} *Dygic* {ch:label#zeitler} 

`100010001100` {=ch:100010001100 .ch:Set ch:binary}=`0o4214` {ch:octal} - [81] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoloric** {label}. Also known as *NEPian* {ch:label#dozenal} 

`100010011000` {=ch:100010011000 .ch:Set ch:binary}=`0o4230` {ch:octal} - [82] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epogic** {label}. Also known as *CIFian* {ch:label#dozenal} 

`100011001000` {=ch:100011001000 .ch:Set ch:binary}=`0o4310` {ch:octal} - [83] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gonic** {label}. Also known as *BUYian* {ch:label#dozenal} 

`100100010001` {=ch:100100010001 .ch:Set ch:binary}=`0o4421` {ch:octal} - [84] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dygic** {label}. Also known as *ESSian* {ch:label#dozenal} *Zyphic* {ch:label#zeitler} 

`100110001000` {=ch:100110001000 .ch:Set ch:binary}=`0o4610` {ch:octal} - [85] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lanic** {label}. Also known as *BUKian* {ch:label#dozenal} 

`110001000100` {=ch:110001000100 .ch:Set ch:binary}=`0o6104` {ch:octal} - [86] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyrric** {label}. Also known as *KOPian* {ch:label#dozenal} 

`110010001000` {=ch:110010001000 .ch:Set ch:binary}=`0o6210` {ch:octal} - [87] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dalic** {label}. Also known as *HUZian* {ch:label#dozenal} 

`100001001100` {=ch:100001001100 .ch:Set ch:binary}=`0o4114` {ch:octal} - [88] {ch:chroma/stabilityIndex ^^xsd:integer}. **FAHian** {label}.

`100100001001` {=ch:100100001001 .ch:Set ch:binary}=`0o4411` {ch:octal} - [89] {ch:chroma/stabilityIndex ^^xsd:integer}. **OSRian** {label}.

`100110010000` {=ch:100110010000 .ch:Set ch:binary}=`0o4620` {ch:octal} - [90] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAJian** {label}.

`110010000100` {=ch:110010000100 .ch:Set ch:binary}=`0o6204` {ch:octal} - [91] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEGian** {label}.

`100001000110` {=ch:100001000110 .ch:Set ch:binary}=`0o4106` {ch:octal} - [92] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOCian** {label}.

`100001011000` {=ch:100001011000 .ch:Set ch:binary}=`0o4130` {ch:octal} - [93] {ch:chroma/stabilityIndex ^^xsd:integer}. **COPian** {label}.

`100010000101` {=ch:100010000101 .ch:Set ch:binary}=`0o4205` {ch:octal} - [94] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUNian** {label}.

`100011010000` {=ch:100011010000 .ch:Set ch:binary}=`0o4320` {ch:octal} - [95] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEXian** {label}.

`101000010001` {=ch:101000010001 .ch:Set ch:binary}=`0o5021` {ch:octal} - [96] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEMian** {label}.

`101100010000` {=ch:101100010000 .ch:Set ch:binary}=`0o5420` {ch:octal} - [97] {ch:chroma/stabilityIndex ^^xsd:integer}. **BABian** {label}.

`110001000010` {=ch:110001000010 .ch:Set ch:binary}=`0o6102` {ch:octal} - [98] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIKian** {label}.

`110100001000` {=ch:110100001000 .ch:Set ch:binary}=`0o6410` {ch:octal} - [99] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOBian** {label}.

`100001010001` {=ch:100001010001 .ch:Set ch:binary}=`0o4121` {ch:octal} - [100] {ch:chroma/stabilityIndex ^^xsd:integer}. **NIDian** {label}.

`100001100010` {=ch:100001100010 .ch:Set ch:binary}=`0o4142` {ch:octal} - [101] {ch:chroma/stabilityIndex ^^xsd:integer}. **GUWian** {label}.

`100010100001` {=ch:100010100001 .ch:Set ch:binary}=`0o4241` {ch:octal} - [102] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nigamagamini** {label}. Also known as *NAGian* {ch:label#dozenal} 

`100011000010` {=ch:100011000010 .ch:Set ch:binary}=`0o4302` {ch:octal} - [103] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOSian** {label}.

`101000011000` {=ch:101000011000 .ch:Set ch:binary}=`0o5030` {ch:octal} - [104] {ch:chroma/stabilityIndex ^^xsd:integer}. **CIXian** {label}.

`101000110000` {=ch:101000110000 .ch:Set ch:binary}=`0o5060` {ch:octal} - [105] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEKian** {label}.

`110000101000` {=ch:110000101000 .ch:Set ch:binary}=`0o6050` {ch:octal} - [106] {ch:chroma/stabilityIndex ^^xsd:integer}. **CAJian** {label}.

`110001010000` {=ch:110001010000 .ch:Set ch:binary}=`0o6120` {ch:octal} - [107] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAPian** {label}.

`100001001001` {=ch:100001001001 .ch:Set ch:binary}=`0o4111` {ch:octal} - [108] {ch:chroma/stabilityIndex ^^xsd:integer}. **OGOian** {label}.

`100001100100` {=ch:100001100100 .ch:Set ch:binary}=`0o4144` {ch:octal} - [109] {ch:chroma/stabilityIndex ^^xsd:integer}. **DOCian** {label}.

`100100001100` {=ch:100100001100 .ch:Set ch:binary}=`0o4414` {ch:octal} - [110] {ch:chroma/stabilityIndex ^^xsd:integer}. **EMPian** {label}.

`100100100001` {=ch:100100100001 .ch:Set ch:binary}=`0o4441` {ch:octal} - [111] {ch:chroma/stabilityIndex ^^xsd:integer}. **NABian** {label}.

`100100110000` {=ch:100100110000 .ch:Set ch:binary}=`0o4460` {ch:octal} - [112] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEMian** {label}.

`100110000100` {=ch:100110000100 .ch:Set ch:binary}=`0o4604` {ch:octal} - [113] {ch:chroma/stabilityIndex ^^xsd:integer}. **ATUian** {label}.

`110000100100` {=ch:110000100100 .ch:Set ch:binary}=`0o6044` {ch:octal} - [114] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIYian** {label}.

`110010010000` {=ch:110010010000 .ch:Set ch:binary}=`0o6220` {ch:octal} - [115] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAFian** {label}.

`100000010001` {=ch:100000010001 .ch:Set ch:binary}=`0o4021` {ch:octal} - [116] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Seventh Omit 3** {label}. Also known as *BANian* {ch:label#dozenal} 

`100000011000` {=ch:100000011000 .ch:Set ch:binary}=`0o4030` {ch:octal} - [117] {ch:chroma/stabilityIndex ^^xsd:integer}. **CIVian** {label}.

`100010000001` {=ch:100010000001 .ch:Set ch:binary}=`0o4201` {ch:octal} - [118] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOTian** {label}.

`100011000000` {=ch:100011000000 .ch:Set ch:binary}=`0o4300` {ch:octal} - [119] {ch:chroma/stabilityIndex ^^xsd:integer}. **AGUian** {label}.

`110000001000` {=ch:110000001000 .ch:Set ch:binary}=`0o6010` {ch:octal} - [120] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIJian** {label}.

`110001000000` {=ch:110001000000 .ch:Set ch:binary}=`0o6100` {ch:octal} - [121] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Seventh Trichord** {label}. Also known as *ABBian* {ch:label#dozenal} 

`100000101001` {=ch:100000101001 .ch:Set ch:binary}=`0o4051` {ch:octal} - [122] {ch:chroma/stabilityIndex ^^xsd:integer}. **OFFian** {label}.

`100000110010` {=ch:100000110010 .ch:Set ch:binary}=`0o4062` {ch:octal} - [123] {ch:chroma/stabilityIndex ^^xsd:integer}. **HICian** {label}.

`100001000101` {=ch:100001000101 .ch:Set ch:binary}=`0o4105` {ch:octal} - [124] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUXian** {label}.

`100001101000` {=ch:100001101000 .ch:Set ch:binary}=`0o4150` {ch:octal} - [125] {ch:chroma/stabilityIndex ^^xsd:integer}. **CEBian** {label}.

`100010000110` {=ch:100010000110 .ch:Set ch:binary}=`0o4206` {ch:octal} - [126] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOSian** {label}.

`100010110000` {=ch:100010110000 .ch:Set ch:binary}=`0o4260` {ch:octal} - [127] {ch:chroma/stabilityIndex ^^xsd:integer}. **All-Interval Tetrachord 4** {label}. Also known as *BIRian* {ch:label#dozenal} 

`100101000001` {=ch:100101000001 .ch:Set ch:binary}=`0o4501` {ch:octal} - [128] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUJian** {label}.

`100110000010` {=ch:100110000010 .ch:Set ch:binary}=`0o4602` {ch:octal} - [129] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIDian** {label}.

`101000001100` {=ch:101000001100 .ch:Set ch:binary}=`0o5014` {ch:octal} - [130] {ch:chroma/stabilityIndex ^^xsd:integer}. **ESUian** {label}.

`101000100001` {=ch:101000100001 .ch:Set ch:binary}=`0o5041` {ch:octal} - [131] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sumukam** {label}. Also known as *JAJian* {ch:label#dozenal} 

`101001100000` {=ch:101001100000 .ch:Set ch:binary}=`0o5140` {ch:octal} - [132] {ch:chroma/stabilityIndex ^^xsd:integer}. **All-Interval Tetrachord 3** {label}. Also known as *APOian* {ch:label#dozenal} 

`101100001000` {=ch:101100001000 .ch:Set ch:binary}=`0o5410` {ch:octal} - [133] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOCian** {label}.

`110000010100` {=ch:110000010100 .ch:Set ch:binary}=`0o6024` {ch:octal} - [134] {ch:chroma/stabilityIndex ^^xsd:integer}. **DUXian** {label}.

`110000100010` {=ch:110000100010 .ch:Set ch:binary}=`0o6042` {ch:octal} - [135] {ch:chroma/stabilityIndex ^^xsd:integer}. **PEDian** {label}.

`110010100000` {=ch:110010100000 .ch:Set ch:binary}=`0o6240` {ch:octal} - [136] {ch:chroma/stabilityIndex ^^xsd:integer}. **All-Interval Tetrachord 1** {label}. Also known as *AMUian* {ch:label#dozenal} 

`110100010000` {=ch:110100010000 .ch:Set ch:binary}=`0o6420` {ch:octal} - [137] {ch:chroma/stabilityIndex ^^xsd:integer}. **All-Interval Tetrachord 2** {label}. Also known as *AYOian* {ch:label#dozenal} 

`100000110001` {=ch:100000110001 .ch:Set ch:binary}=`0o4061` {ch:octal} - [138] {ch:chroma/stabilityIndex ^^xsd:integer}. **NOXian** {label}.

`100011000001` {=ch:100011000001 .ch:Set ch:binary}=`0o4301` {ch:octal} - [139] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUNian** {label}.

`110000011000` {=ch:110000011000 .ch:Set ch:binary}=`0o6030` {ch:octal} - [140] {ch:chroma/stabilityIndex ^^xsd:integer}. **CIWian** {label}.

`110001100000` {=ch:110001100000 .ch:Set ch:binary}=`0o6140` {ch:octal} - [141] {ch:chroma/stabilityIndex ^^xsd:integer}. **IPRian** {label}.

`100000100101` {=ch:100000100101 .ch:Set ch:binary}=`0o4045` {ch:octal} - [142] {ch:chroma/stabilityIndex ^^xsd:integer}. **ODWian** {label}.

`100000110100` {=ch:100000110100 .ch:Set ch:binary}=`0o4064` {ch:octal} - [143] {ch:chroma/stabilityIndex ^^xsd:integer}. **EDRian** {label}.

`100100000110` {=ch:100100000110 .ch:Set ch:binary}=`0o4406` {ch:octal} - [144] {ch:chroma/stabilityIndex ^^xsd:integer}. **JONian** {label}.

`100101100000` {=ch:100101100000 .ch:Set ch:binary}=`0o4540` {ch:octal} - [145] {ch:chroma/stabilityIndex ^^xsd:integer}. **EDWian** {label}.

`101001000001` {=ch:101001000001 .ch:Set ch:binary}=`0o5101` {ch:octal} - [146] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOGian** {label}.

`101100000100` {=ch:101100000100 .ch:Set ch:binary}=`0o5404` {ch:octal} - [147] {ch:chroma/stabilityIndex ^^xsd:integer}. **IDWian** {label}.

`110000010010` {=ch:110000010010 .ch:Set ch:binary}=`0o6022` {ch:octal} - [148] {ch:chroma/stabilityIndex ^^xsd:integer}. **ADWian** {label}.

`110100100000` {=ch:110100100000 .ch:Set ch:binary}=`0o6440` {ch:octal} - [149] {ch:chroma/stabilityIndex ^^xsd:integer}. **ILOian** {label}.

`100000011001` {=ch:100000011001 .ch:Set ch:binary}=`0o4031` {ch:octal} - [150] {ch:chroma/stabilityIndex ^^xsd:integer}. **PACian** {label}.

`100110000001` {=ch:100110000001 .ch:Set ch:binary}=`0o4601` {ch:octal} - [151] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOYian** {label}.

`110000001100` {=ch:110000001100 .ch:Set ch:binary}=`0o6014` {ch:octal} - [152] {ch:chroma/stabilityIndex ^^xsd:integer}. **ESOian** {label}.

`110011000000` {=ch:110011000000 .ch:Set ch:binary}=`0o6300` {ch:octal} - [153] {ch:chroma/stabilityIndex ^^xsd:integer}. **ARFian** {label}.

`100000010101` {=ch:100000010101 .ch:Set ch:binary}=`0o4025` {ch:octal} - [154] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 5tone Type 2** {label}. Also known as *RAGian* {ch:label#dozenal} 

`100000011010` {=ch:100000011010 .ch:Set ch:binary}=`0o4032` {ch:octal} - [155] {ch:chroma/stabilityIndex ^^xsd:integer}. **IMSian** {label}.

`101000000110` {=ch:101000000110 .ch:Set ch:binary}=`0o5006` {ch:octal} - [156] {ch:chroma/stabilityIndex ^^xsd:integer}. **JILian** {label}.

`101010000001` {=ch:101010000001 .ch:Set ch:binary}=`0o5201` {ch:octal} - [157] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOWian** {label}.

`101011000000` {=ch:101011000000 .ch:Set ch:binary}=`0o5300` {ch:octal} - [158] {ch:chroma/stabilityIndex ^^xsd:integer}. **ABSian** {label}.

`101100000010` {=ch:101100000010 .ch:Set ch:binary}=`0o5402` {ch:octal} - [159] {ch:chroma/stabilityIndex ^^xsd:integer}. **Warao Tetratonic** {label}. Also known as *GIWian* {ch:label#dozenal} 

`110000001010` {=ch:110000001010 .ch:Set ch:binary}=`0o6012` {ch:octal} - [160] {ch:chroma/stabilityIndex ^^xsd:integer}. **HURian** {label}.

`110101000000` {=ch:110101000000 .ch:Set ch:binary}=`0o6500` {ch:octal} - [161] {ch:chroma/stabilityIndex ^^xsd:integer}. **ALFian** {label}.

`100000100001` {=ch:100000100001 .ch:Set ch:binary}=`0o4041` {ch:octal} - [162] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUXian** {label}.

`100000110000` {=ch:100000110000 .ch:Set ch:binary}=`0o4060` {ch:octal} - [163] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Ongkari** {label}. Also known as *BEHian* {ch:label#dozenal} 

`100001000001` {=ch:100001000001 .ch:Set ch:binary}=`0o4101` {ch:octal} - [164] {ch:chroma/stabilityIndex ^^xsd:integer}. **MODian** {label}.

`100001100000` {=ch:100001100000 .ch:Set ch:binary}=`0o4140` {ch:octal} - [165] {ch:chroma/stabilityIndex ^^xsd:integer}. **ATHian** {label}.

`100001100001` {=ch:100001100001 .ch:Set ch:binary}=`0o4141` {ch:octal} - [166] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 5 Truncation 2** {label}. Also known as *Messiaen 5th Mode Truncated Inversed* {ch:label#messiaen} *HOTian* {ch:label#dozenal} 

`110000010000` {=ch:110000010000 .ch:Set ch:binary}=`0o6020` {ch:octal} - [167] {ch:chroma/stabilityIndex ^^xsd:integer}. **ATOian** {label}.

`110000100000` {=ch:110000100000 .ch:Set ch:binary}=`0o6040` {ch:octal} - [168] {ch:chroma/stabilityIndex ^^xsd:integer}. **Viennese Trichord** {label}. Also known as *ABRian* {ch:label#dozenal} 

`110000110000` {=ch:110000110000 .ch:Set ch:binary}=`0o6060` {ch:octal} - [169] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 5 Truncation 1** {label}. Also known as *Messiaen 5th Mode Truncated* {ch:label#messiaen} *BAGian* {ch:label#dozenal} *Z-cell* {ch:label#composer} 

`100000100110` {=ch:100000100110 .ch:Set ch:binary}=`0o4046` {ch:octal} - [170] {ch:chroma/stabilityIndex ^^xsd:integer}. **JUWian** {label}.

`100000101100` {=ch:100000101100 .ch:Set ch:binary}=`0o4054` {ch:octal} - [171] {ch:chroma/stabilityIndex ^^xsd:integer}. **FEBian** {label}.

`100100000101` {=ch:100100000101 .ch:Set ch:binary}=`0o4405` {ch:octal} - [172] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUJian** {label}.

`100110100000` {=ch:100110100000 .ch:Set ch:binary}=`0o4640` {ch:octal} - [173] {ch:chroma/stabilityIndex ^^xsd:integer}. **AGGian** {label}.

`101000001001` {=ch:101000001001 .ch:Set ch:binary}=`0o5011` {ch:octal} - [174] {ch:chroma/stabilityIndex ^^xsd:integer}. **OCUian** {label}.

`101100100000` {=ch:101100100000 .ch:Set ch:binary}=`0o5440` {ch:octal} - [175] {ch:chroma/stabilityIndex ^^xsd:integer}. **ALVian** {label}.

`110010000010` {=ch:110010000010 .ch:Set ch:binary}=`0o6202` {ch:octal} - [176] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIZian** {label}.

`110100000100` {=ch:110100000100 .ch:Set ch:binary}=`0o6404` {ch:octal} - [177] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEBian** {label}.

`100000010110` {=ch:100000010110 .ch:Set ch:binary}=`0o4026` {ch:octal} - [178] {ch:chroma/stabilityIndex ^^xsd:integer}. **KEJian** {label}.

`101000000101` {=ch:101000000101 .ch:Set ch:binary}=`0o5005` {ch:octal} - [179] {ch:chroma/stabilityIndex ^^xsd:integer}. **POGian** {label}.

`101101000000` {=ch:101101000000 .ch:Set ch:binary}=`0o5500` {ch:octal} - [180] {ch:chroma/stabilityIndex ^^xsd:integer}. **APRian** {label}.

`110100000010` {=ch:110100000010 .ch:Set ch:binary}=`0o6402` {ch:octal} - [181] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIVian** {label}.

`100000001001` {=ch:100000001001 .ch:Set ch:binary}=`0o4011` {ch:octal} - [182] {ch:chroma/stabilityIndex ^^xsd:integer}. **OLLian** {label}.

`100000001100` {=ch:100000001100 .ch:Set ch:binary}=`0o4014` {ch:octal} - [183] {ch:chroma/stabilityIndex ^^xsd:integer}. **ENBian** {label}.

`100001000011` {=ch:100001000011 .ch:Set ch:binary}=`0o4103` {ch:octal} - [184] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIBian** {label}.

`100001110000` {=ch:100001110000 .ch:Set ch:binary}=`0o4160` {ch:octal} - [185] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIBian** {label}.

`100100000001` {=ch:100100000001 .ch:Set ch:binary}=`0o4401` {ch:octal} - [186] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOPian** {label}.

`100110000000` {=ch:100110000000 .ch:Set ch:binary}=`0o4600` {ch:octal} - [187] {ch:chroma/stabilityIndex ^^xsd:integer}. **ACKian** {label}.

`110000000100` {=ch:110000000100 .ch:Set ch:binary}=`0o6004` {ch:octal} - [188] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEPian** {label}.

`110000100001` {=ch:110000100001 .ch:Set ch:binary}=`0o6041` {ch:octal} - [189] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUYian** {label}.

`110010000000` {=ch:110010000000 .ch:Set ch:binary}=`0o6200` {ch:octal} - [190] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Trichord** {label}. Also known as *ACUian* {ch:label#dozenal} 

`111000010000` {=ch:111000010000 .ch:Set ch:binary}=`0o7020` {ch:octal} - [191] {ch:chroma/stabilityIndex ^^xsd:integer}. **ATTian** {label}.

`100000010011` {=ch:100000010011 .ch:Set ch:binary}=`0o4023` {ch:octal} - [192] {ch:chroma/stabilityIndex ^^xsd:integer}. **URTian** {label}.

`100000011100` {=ch:100000011100 .ch:Set ch:binary}=`0o4034` {ch:octal} - [193] {ch:chroma/stabilityIndex ^^xsd:integer}. **FOPian** {label}.

`100100000011` {=ch:100100000011 .ch:Set ch:binary}=`0o4403` {ch:octal} - [194] {ch:chroma/stabilityIndex ^^xsd:integer}. **TEMian** {label}.

`100111000000` {=ch:100111000000 .ch:Set ch:binary}=`0o4700` {ch:octal} - [195] {ch:chroma/stabilityIndex ^^xsd:integer}. **AHOian** {label}.

`110000001001` {=ch:110000001001 .ch:Set ch:binary}=`0o6011` {ch:octal} - [196] {ch:chroma/stabilityIndex ^^xsd:integer}. **OCOian** {label}.

`110010000001` {=ch:110010000001 .ch:Set ch:binary}=`0o6201` {ch:octal} - [197] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOVian** {label}.

`111000000100` {=ch:111000000100 .ch:Set ch:binary}=`0o7004` {ch:octal} - [198] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEYian** {label}.

`111001000000` {=ch:111001000000 .ch:Set ch:binary}=`0o7100` {ch:octal} - [199] {ch:chroma/stabilityIndex ^^xsd:integer}. **AFUian** {label}.

`100000100011` {=ch:100000100011 .ch:Set ch:binary}=`0o4043` {ch:octal} - [200] {ch:chroma/stabilityIndex ^^xsd:integer}. **TOVian** {label}.

`100000111000` {=ch:100000111000 .ch:Set ch:binary}=`0o4070` {ch:octal} - [201] {ch:chroma/stabilityIndex ^^xsd:integer}. **CUJian** {label}.

`100010000011` {=ch:100010000011 .ch:Set ch:binary}=`0o4203` {ch:octal} - [202] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIRian** {label}.

`100011100000` {=ch:100011100000 .ch:Set ch:binary}=`0o4340` {ch:octal} - [203] {ch:chroma/stabilityIndex ^^xsd:integer}. **ARUian** {label}.

`110000010001` {=ch:110000010001 .ch:Set ch:binary}=`0o6021` {ch:octal} - [204] {ch:chroma/stabilityIndex ^^xsd:integer}. **NELian** {label}.

`110001000001` {=ch:110001000001 .ch:Set ch:binary}=`0o6101` {ch:octal} - [205] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOFian** {label}.

`111000001000` {=ch:111000001000 .ch:Set ch:binary}=`0o7010` {ch:octal} - [206] {ch:chroma/stabilityIndex ^^xsd:integer}. **UDWian** {label}.

`111000100000` {=ch:111000100000 .ch:Set ch:binary}=`0o7040` {ch:octal} - [207] {ch:chroma/stabilityIndex ^^xsd:integer}. **ALOian** {label}.

`100000001101` {=ch:100000001101 .ch:Set ch:binary}=`0o4015` {ch:octal} - [208] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUHian** {label}.

`101100000001` {=ch:101100000001 .ch:Set ch:binary}=`0o5401` {ch:octal} - [209] {ch:chroma/stabilityIndex ^^xsd:integer}. **MORian** {label}.

`110000000110` {=ch:110000000110 .ch:Set ch:binary}=`0o6006` {ch:octal} - [210] {ch:chroma/stabilityIndex ^^xsd:integer}. **JIKian** {label}.

`110110000000` {=ch:110110000000 .ch:Set ch:binary}=`0o6600` {ch:octal} - [211] {ch:chroma/stabilityIndex ^^xsd:integer}. **ADOian** {label}.

`100000001011` {=ch:100000001011 .ch:Set ch:binary}=`0o4013` {ch:octal} - [212] {ch:chroma/stabilityIndex ^^xsd:integer}. **UYOian** {label}.

`100000001110` {=ch:100000001110 .ch:Set ch:binary}=`0o4016` {ch:octal} - [213] {ch:chroma/stabilityIndex ^^xsd:integer}. **LAJian** {label}.

`101000000011` {=ch:101000000011 .ch:Set ch:binary}=`0o5003` {ch:octal} - [214] {ch:chroma/stabilityIndex ^^xsd:integer}. **TEKian** {label}.

`101110000000` {=ch:101110000000 .ch:Set ch:binary}=`0o5600` {ch:octal} - [215] {ch:chroma/stabilityIndex ^^xsd:integer}. **ADUian** {label}.

`110000000101` {=ch:110000000101 .ch:Set ch:binary}=`0o6005` {ch:octal} - [216] {ch:chroma/stabilityIndex ^^xsd:integer}. **POFian** {label}.

`110100000001` {=ch:110100000001 .ch:Set ch:binary}=`0o6401` {ch:octal} - [217] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOQian** {label}.

`111000000010` {=ch:111000000010 .ch:Set ch:binary}=`0o7002` {ch:octal} - [218] {ch:chroma/stabilityIndex ^^xsd:integer}. **GISian** {label}.

`111010000000` {=ch:111010000000 .ch:Set ch:binary}=`0o7200` {ch:octal} - [219] {ch:chroma/stabilityIndex ^^xsd:integer}. **APHian** {label}.

`100000000101` {=ch:100000000101 .ch:Set ch:binary}=`0o4005` {ch:octal} - [220] {ch:chroma/stabilityIndex ^^xsd:integer}. **PODian** {label}.

`100000000110` {=ch:100000000110 .ch:Set ch:binary}=`0o4006` {ch:octal} - [221] {ch:chroma/stabilityIndex ^^xsd:integer}. **JIJian** {label}.

`101000000001` {=ch:101000000001 .ch:Set ch:binary}=`0o5001` {ch:octal} - [222] {ch:chroma/stabilityIndex ^^xsd:integer}. **POWian** {label}.

`101100000000` {=ch:101100000000 .ch:Set ch:binary}=`0o5400` {ch:octal} - [223] {ch:chroma/stabilityIndex ^^xsd:integer}. **DIJian** {label}.

`110000000010` {=ch:110000000010 .ch:Set ch:binary}=`0o6002` {ch:octal} - [224] {ch:chroma/stabilityIndex ^^xsd:integer}. **GEQian** {label}.

`110100000000` {=ch:110100000000 .ch:Set ch:binary}=`0o6400` {ch:octal} - [225] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Trichord** {label}. Also known as *ANKian* {ch:label#dozenal} 

`100000000111` {=ch:100000000111 .ch:Set ch:binary}=`0o4007` {ch:octal} - [226] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tetratonic Chromatic Descending** {label}. Also known as *WIBian* {ch:label#dozenal} 

`110000000011` {=ch:110000000011 .ch:Set ch:binary}=`0o6003` {ch:octal} - [227] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tetratonic Chromatic 3** {label}. Also known as *ATRian* {ch:label#dozenal} 

`111000000001` {=ch:111000000001 .ch:Set ch:binary}=`0o7001` {ch:octal} - [228] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tetratonic Chromatic 2** {label}. Also known as *MONian* {ch:label#dozenal} 

`111100000000` {=ch:111100000000 .ch:Set ch:binary}=`0o7400` {ch:octal} - [229] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tetratonic Chromatic** {label}. Also known as *TEJian* {ch:label#dozenal} 

`100000000011` {=ch:100000000011 .ch:Set ch:binary}=`0o4003` {ch:octal} - [230] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tritonic Chromatic Descending** {label}. Also known as *TEHian* {ch:label#dozenal} 

`110000000001` {=ch:110000000001 .ch:Set ch:binary}=`0o6001` {ch:octal} - [231] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tritonic Chromatic 2** {label}. Also known as *MILian* {ch:label#dozenal} 

`111000000000` {=ch:111000000000 .ch:Set ch:binary}=`0o7000` {ch:octal} - [232] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tritonic Chromatic** {label}. Also known as *Chromatic Trichord* {ch:label#western} *ABOian* {ch:label#dozenal} 

`100101001010` {=ch:100101001010 .ch:Set ch:binary}=`0o4512` {ch:octal} - [233] {ch:chroma/stabilityIndex ^^xsd:integer}. **Blues Minor** {label}. Also known as *Jue* {ch:label#chinese} *Màn Gong* {ch:label#chinese} *Juédiào* {ch:label#chinese} *Quan Ming* {ch:label#unknown} *Yi Ze* {ch:label#unknown} *Jiao* {ch:label#unknown} *Shegaye* {ch:label#ethiopian} *Phrygian Pentatonic* {ch:label#western} *Khmer Pentatonic 3* {ch:label#southeast_asia} *Akha 5 Tone Type 3* {ch:label#southeast_asia} *Raga Malkauns* {ch:label#carnatic} *Raga Malakosh* {ch:label#carnatic} *Raga Hindola* {ch:label#carnatic} *Epathitonic* {ch:label#zeitler} *BENian* {ch:label#dozenal} 

`100101010010` {=ch:100101010010 .ch:Set ch:binary}=`0o4522` {ch:octal} - [234] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Pentatonic** {label}. Also known as *Minor Pentatonic Type 1* {ch:label#western} *Bati* {ch:label#ethiopian} *Batti Minor* {ch:label#ethiopian} *Blues Pentatonic* {ch:label#jazz} *Raga Dhani* {ch:label#carnatic} *Abheri* {ch:label#carnatic} *Udhayaravi Chandrika* {ch:label#unknown} *Nam* {ch:label#unknown} *Northern Sa mac* {ch:label#unknown} *Qing Shang* {ch:label#chinese} *Gu Xian* {ch:label#chinese} *Jia Zhong* {ch:label#chinese} *Yu* {ch:label#chinese} *Yùdiào* {ch:label#chinese} *P'yongjo-kyemyonjo* {ch:label#korean} *Min'yō* {ch:label#japanese} *Lai Yai* {ch:label#vietnamese} *Lai Noi* {ch:label#vietnamese} *Peruvian Pentatonic 2* {ch:label#exoticisms} *Karen 5 Tone Type 1* {ch:label#southeast_asia} *Akha 5 Tone Type 2* {ch:label#southeast_asia} *Khmer Pentatonic 5* {ch:label#southeast_asia} *Shan Lumjou 5 Tone Type 2* {ch:label#southeast_asia} *Yao* {ch:label#thailand} *Rocritonic* {ch:label#zeitler} *WARian* {ch:label#dozenal} 

`101001010010` {=ch:101001010010 .ch:Set ch:binary}=`0o5122` {ch:octal} - [235] {ch:chroma/stabilityIndex ^^xsd:integer}. **Suspended Pentatonic** {label}. Also known as *Minor Pentatonic Type 2* {ch:label#western} *Meh* {ch:label#egyptian} *Raga Madhyamavati* {ch:label#carnatic} *Madhumad Sarang* {ch:label#carnatic} *Madhmad Sarang* {ch:label#carnatic} *Megh* {ch:label#carnatic} *Egyptian* {ch:label#exoticisms} *Shang* {ch:label#chinese} *Shāngdiào* {ch:label#chinese} *Rui Bin* {ch:label#chinese} *Jin Yu* {ch:label#chinese} *Qing Yu* {ch:label#chinese} *Yo* {ch:label#japanese} *Ngu Cung Dao* {ch:label#vietnamese} *Yematebela Wofe* {ch:label#ethiopian} *Khmer Pentatonic 2* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 1* {ch:label#southeast_asia} *Thaptitonic* {ch:label#zeitler} *HELian* {ch:label#dozenal} 

`101001010100` {=ch:101001010100 .ch:Set ch:binary}=`0o5124` {ch:octal} - [236] {ch:chroma/stabilityIndex ^^xsd:integer}. **Scottish Pentatonic** {label}. Also known as *Major Complement* {ch:label#western} *Zhîdiào* {ch:label#chinese} *Zhi* {ch:label#chinese} *Gagaku Ritsu* {ch:label#japanese} *Ritusen* {ch:label#japanese} *Ritsu* {ch:label#japanese} *Gagaku* {ch:label#japanese} *Blues Major* {ch:label#jazz} *Ujo* {ch:label#korean} *Pyeongjo* {ch:label#korean} *Bac* {ch:label#unknown} *Lai Soutsanaen* {ch:label#vietnamese} *Lai Po Sai* {ch:label#vietnamese} *Lai Soi* {ch:label#vietnamese} *Raga Devakriya* {ch:label#carnatic} *Durga* {ch:label#carnatic} *Suddha Saveri* {ch:label#carnatic} *Arabhi* {ch:label#carnatic} *Ambassel Type 2* {ch:label#ethiopian} *San* {ch:label#thailand} *Khmer Pentatonic 4* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 2* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 1* {ch:label#southeast_asia} *MiaoYao 5 Tone Type 2* {ch:label#southeast_asia} *Shan Lumjou 5 Tone Type 1* {ch:label#southeast_asia} *Mynitonic* {ch:label#zeitler} *HENian* {ch:label#dozenal} 

`101010010100` {=ch:101010010100 .ch:Set ch:binary}=`0o5224` {ch:octal} - [237] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Pentatonic** {label}. Also known as *Pentatonic Major* {ch:label#western} *Major Pentatonic Type 1* {ch:label#western} *Kyemyonjo* {ch:label#korean} *Yo Yonanuki sempû* {ch:label#japanese} *Ryosen* {ch:label#japanese} *Yona Nuki Major* {ch:label#unknown} *Tezeta Major* {ch:label#ethiopian} *Tizita Major* {ch:label#ethiopian} *Man Jue* {ch:label#chinese} *Gong* {ch:label#chinese} *Gōngdiào* {ch:label#chinese} *Raga Bhopali* {ch:label#carnatic} *Raga Bhupali* {ch:label#carnatic} *Raga Bhup* {ch:label#carnatic} *Bhoop* {ch:label#carnatic} *Mohanam* {ch:label#carnatic} *Raag Deskar* {ch:label#carnatic} *Bilahari* {ch:label#carnatic} *Kokila* {ch:label#carnatic} *Jait Kalyan* {ch:label#carnatic} *Peruvian Pentatonic 1* {ch:label#exoticisms} *Ghana Pentatonic 2* {ch:label#african} *Paksabou Palé* {ch:label#myanmar} *Leibauk auk Pyan* {ch:label#myanmar} *Ngabauk Myinsain* {ch:label#myanmar} *Akha Khmer Pentatonic 1* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 3* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 5* {ch:label#southeast_asia} *MiaoYao 5 Tone Type 1* {ch:label#southeast_asia} *Pentatonic* {ch:label#zeitler} *ULTian* {ch:label#dozenal} 

`100100101010` {=ch:100100101010 .ch:Set ch:binary}=`0o4452` {ch:octal} - [238] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Harikauns** {label}. Also known as *Chin* {ch:label#unknown} *Kataritonic* {ch:label#zeitler} *ISTian* {ch:label#dozenal} 

`100101010100` {=ch:100101010100 .ch:Set ch:binary}=`0o4524` {ch:octal} - [239] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Added Sixth Pentatonic** {label}. Also known as *Sylitonic* {ch:label#zeitler} *EPHian* {ch:label#dozenal} 

`101001001010` {=ch:101001001010 .ch:Set ch:binary}=`0o5112` {ch:octal} - [240] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chaio** {label}. Also known as *Staditonic* {ch:label#zeitler} *ICOian* {ch:label#dozenal} 

`101010010010` {=ch:101010010010 .ch:Set ch:binary}=`0o5222` {ch:octal} - [241] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant Pentatonic** {label}. Also known as *Phropitonic* {ch:label#zeitler} *HEBian* {ch:label#dozenal} 

`101010100100` {=ch:101010100100 .ch:Set ch:binary}=`0o5244` {ch:octal} - [242] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kung** {label}. Also known as *Thonitonic* {ch:label#zeitler} *DOVian* {ch:label#dozenal} 

`100010101010` {=ch:100010101010 .ch:Set ch:binary}=`0o4252` {ch:octal} - [243] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ngapauk auk Pyan** {label}. Also known as *Tahcan Pou* {ch:label#myanmar} *Bolitonic* {ch:label#zeitler} *IJUian* {ch:label#dozenal} 

`101000101010` {=ch:101000101010 .ch:Set ch:binary}=`0o5052` {ch:octal} - [244] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tholitonic** {label}. Also known as *IGUian* {ch:label#dozenal} 

`101010001010` {=ch:101010001010 .ch:Set ch:binary}=`0o5212` {ch:octal} - [245] {ch:chroma/stabilityIndex ^^xsd:integer}. **Koditonic** {label}. Also known as *ITWian* {ch:label#dozenal} 

`101010100010` {=ch:101010100010 .ch:Set ch:binary}=`0o5242` {ch:octal} - [246] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kataditonic** {label}. Also known as *GUPian* {ch:label#dozenal} 

`101010101000` {=ch:101010101000 .ch:Set ch:binary}=`0o5250` {ch:octal} - [247] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bothitonic** {label}. Also known as *FROian* {ch:label#dozenal} 

`101010101010` {=ch:101010101010 .ch:Set ch:binary}=`0o5252` {ch:octal} - [248] {ch:chroma/stabilityIndex ^^xsd:integer}. **Whole Tone** {label}. Also known as *Anhemitonic Hexatonic* {ch:label#western} *Anhemic Hexatonic* {ch:label#western} *Auxiliary Augmented* {ch:label#western} *Messiaen Mode 1* {ch:label#messiaen} *Messiaen 1st Mode* {ch:label#messiaen} *First Mode Of Limited Transposition* {ch:label#messiaen} *Raga Gopriya* {ch:label#carnatic} *HOLian* {ch:label#dozenal} 

`100101011010` {=ch:100101011010 .ch:Set ch:binary}=`0o4532` {ch:octal} - [249] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Gopikavasantam** {label}. Also known as *Desya Todi* {ch:label#unknown} *Jayantasri* {ch:label#unknown} *Phrygian Hexatonic* {ch:label#western} *Epathimic* {ch:label#zeitler} *JAGian* {ch:label#dozenal} 

`101001010110` {=ch:101001010110 .ch:Set ch:binary}=`0o5126` {ch:octal} - [250] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydian Hexatonic** {label}. Also known as *P'yongjo* {ch:label#korean} *Yosen* {ch:label#unknown} *Narayani* {ch:label#unknown} *Suposhini* {ch:label#unknown} *Andolika* {ch:label#unknown} *Raga Darbar* {ch:label#carnatic} *Gorakh Kalyan* {ch:label#hindustani} *Lothimic* {ch:label#zeitler} *KIFian* {ch:label#dozenal} 

`101010010101` {=ch:101010010101 .ch:Set ch:binary}=`0o5225` {ch:octal} - [251] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kumud** {label}. Also known as *Sankara* {ch:label#unknown} *Shankara* {ch:label#unknown} *Prabhati* {ch:label#unknown} *Lydian Hexatonic* {ch:label#western} *Shan Lumjou 6 Tone Type 2* {ch:label#southeast_asia} *Thaptimic* {ch:label#zeitler} *RASian* {ch:label#dozenal} 

`101011010100` {=ch:101011010100 .ch:Set ch:binary}=`0o5324` {ch:octal} - [252] {ch:chroma/stabilityIndex ^^xsd:integer}. **Arezzo Major Diatonic Hexachord** {label}. Also known as *Raga Kambhoji* {ch:label#carnatic} *Devarangini* {ch:label#carnatic} *Sama* {ch:label#carnatic} *Syama* {ch:label#carnatic} *Scottish Hexatonic* {ch:label#exoticisms} *Khmer Hexatonic 1* {ch:label#southeast_asia} *Mynimic* {ch:label#zeitler} *ESHian* {ch:label#dozenal} 

`101101010010` {=ch:101101010010 .ch:Set ch:binary}=`0o5522` {ch:octal} - [253] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Hexatonic** {label}. Also known as *Raga Manirangu* {ch:label#carnatic} *Nayaki* {ch:label#carnatic} *Pushpalithika* {ch:label#carnatic} *Puspalatika* {ch:label#carnatic} *Suha Sughrai* {ch:label#carnatic} *Palasi* {ch:label#hindustani} *Eskimo Hexatonic 1* {ch:label#exoticisms} *Khmer Hexatonic 2* {ch:label#southeast_asia} *Rocrimic* {ch:label#zeitler} *STUian* {ch:label#dozenal} 

`110101001010` {=ch:110101001010 .ch:Set ch:binary}=`0o6512` {ch:octal} - [254] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ritsu** {label}. Also known as *Ritsu Onkai* {ch:label#japanese} *Raga Suddha Todi* {ch:label#carnatic} *Eporimic* {ch:label#zeitler} *IRMian* {ch:label#dozenal} 

`100010010101` {=ch:100010010101 .ch:Set ch:binary}=`0o4225` {ch:octal} - [255] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mamata** {label}. Also known as *Magitonic* {ch:label#zeitler} *RAQian* {ch:label#dozenal} *Aerathitonic* {ch:label#zeitler} 

`100011010100` {=ch:100011010100 .ch:Set ch:binary}=`0o4324` {ch:octal} - [256] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nagasvaravali** {label}. Also known as *Raga Mand* {ch:label#carnatic} *Lothitonic* {ch:label#zeitler} *EFUian* {ch:label#dozenal} 

`100100011010` {=ch:100100011010 .ch:Set ch:binary}=`0o4432` {ch:octal} - [257] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Shailaja** {label}. Also known as *Varini* {ch:label#unknown} *Zoptitonic* {ch:label#zeitler} *IRKian* {ch:label#dozenal} 

`100101011000` {=ch:100101011000 .ch:Set ch:binary}=`0o4530` {ch:octal} - [258] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kokil Pancham** {label}. Also known as *Daditonic* {ch:label#zeitler} *COTian* {ch:label#dozenal} 

`101001000110` {=ch:101001000110 .ch:Set ch:binary}=`0o5106` {ch:octal} - [259] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Guhamanohari** {label}. Also known as *Saritonic* {ch:label#zeitler} *JOFian* {ch:label#dozenal} 

`101010010001` {=ch:101010010001 .ch:Set ch:binary}=`0o5221` {ch:octal} - [260] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hamsadhvani** {label}. Also known as *Raga Hansdhwani* {ch:label#carnatic} *Raga Haunsadhwani* {ch:label#carnatic} *Aerathitonic* {ch:label#zeitler} *NIWian* {ch:label#dozenal} *Magitonic* {ch:label#zeitler} 

`101011000100` {=ch:101011000100 .ch:Set ch:binary}=`0o5304` {ch:octal} - [261] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolyphritonic** {label}. Also known as *DIBian* {ch:label#dozenal} 

`101100010010` {=ch:101100010010 .ch:Set ch:binary}=`0o5422` {ch:octal} - [262] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gycritonic** {label}. Also known as *HEWian* {ch:label#dozenal} 

`110001001010` {=ch:110001001010 .ch:Set ch:binary}=`0o6112` {ch:octal} - [263] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyritonic** {label}. Also known as *IBSian* {ch:label#dozenal} 

`110101001000` {=ch:110101001000 .ch:Set ch:binary}=`0o6510` {ch:octal} - [264] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Chitthakarshini** {label}. Also known as *Phratonic* {ch:label#zeitler} *BUVian* {ch:label#dozenal} 

`100100101001` {=ch:100100101001 .ch:Set ch:binary}=`0o4451` {ch:octal} - [265] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bartók Gamma Chord** {label}. Also known as *Thoditonic* {ch:label#zeitler} *OSKian* {ch:label#dozenal} *Gothitonic* {ch:label#zeitler} 

`100100110010` {=ch:100100110010 .ch:Set ch:binary}=`0o4462` {ch:octal} - [266] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Samudhra Priya** {label}. Also known as *Madhukauns* {ch:label#carnatic} *Lyditonic* {ch:label#zeitler} *HIHian* {ch:label#dozenal} 

`100101001001` {=ch:100101001001 .ch:Set ch:binary}=`0o4511` {ch:octal} - [267] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gothitonic** {label}. Also known as *OMSian* {ch:label#dozenal} *Thoditonic* {ch:label#zeitler} 

`100101001100` {=ch:100101001100 .ch:Set ch:binary}=`0o4514` {ch:octal} - [268] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dogitonic** {label}. Also known as *FAMian* {ch:label#dozenal} 

`100110010010` {=ch:100110010010 .ch:Set ch:binary}=`0o4622` {ch:octal} - [269] {ch:chroma/stabilityIndex ^^xsd:integer}. **Garitonic** {label}. Also known as *HEDian* {ch:label#dozenal} 

`100110010100` {=ch:100110010100 .ch:Set ch:binary}=`0o4624` {ch:octal} - [270] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mohanangi** {label}. Also known as *Mythitonic* {ch:label#zeitler} *ENSian* {ch:label#dozenal} 

`101001001100` {=ch:101001001100 .ch:Set ch:binary}=`0o5114` {ch:octal} - [271] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rothitonic** {label}. Also known as *FAKian* {ch:label#dozenal} 

`101001100100` {=ch:101001100100 .ch:Set ch:binary}=`0o5144` {ch:octal} - [272] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phralitonic** {label}. Also known as *DOFian* {ch:label#dozenal} 

`110010010100` {=ch:110010010100 .ch:Set ch:binary}=`0o6224` {ch:octal} - [273] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rasika Ranjani** {label}. Also known as *Vibhas (Marva)* {ch:label#unknown} *Scriabin* {ch:label#composer} *Soptitonic* {ch:label#zeitler} *EBUian* {ch:label#dozenal} 

`110010100100` {=ch:110010100100 .ch:Set ch:binary}=`0o6244` {ch:octal} - [274] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sogitonic** {label}. Also known as *DOTian* {ch:label#dozenal} 

`100010011001` {=ch:100010011001 .ch:Set ch:binary}=`0o4231` {ch:octal} - [275] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zacritonic** {label}. Also known as *PAMian* {ch:label#dozenal} *Ionagitonic* {ch:label#zeitler} 

`100011001100` {=ch:100011001100 .ch:Set ch:binary}=`0o4314` {ch:octal} - [276] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zothitonic** {label}. Also known as *FARian* {ch:label#dozenal} 

`100100011001` {=ch:100100011001 .ch:Set ch:binary}=`0o4431` {ch:octal} - [277] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kyritonic** {label}. Also known as *PAHian* {ch:label#dozenal} *Styditonic* {ch:label#zeitler} 

`100110001001` {=ch:100110001001 .ch:Set ch:binary}=`0o4611` {ch:octal} - [278] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styditonic** {label}. Also known as *OFUian* {ch:label#dozenal} *Kyritonic* {ch:label#zeitler} 

`100110010001` {=ch:100110010001 .ch:Set ch:binary}=`0o4621` {ch:octal} - [279] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionagitonic** {label}. Also known as *NIYian* {ch:label#dozenal} *Zacritonic* {ch:label#zeitler} 

`100110011000` {=ch:100110011000 .ch:Set ch:binary}=`0o4630` {ch:octal} - [280] {ch:chroma/stabilityIndex ^^xsd:integer}. **Laritonic** {label}. Also known as *CIKian* {ch:label#dozenal} 

`100110011001` {=ch:100110011001 .ch:Set ch:binary}=`0o4631` {ch:octal} - [281] {ch:chroma/stabilityIndex ^^xsd:integer}. **Augmented** {label}. Also known as *Messiaen Mode 3 Truncated Inverse* {ch:label#messiaen} *T2 First Rotation* {ch:label#messiaen} *Messiaen Mode 3 Truncated Rotation 1* {ch:label#messiaen} *Genus Tertium* {ch:label#greek} *Raga Devamani* {ch:label#carnatic} *Ionythimic* {ch:label#zeitler} *PARian* {ch:label#dozenal} 

`110001001100` {=ch:110001001100 .ch:Set ch:binary}=`0o6114` {ch:octal} - [282] {ch:chroma/stabilityIndex ^^xsd:integer}. **Loritonic** {label}. Also known as *FAJian* {ch:label#dozenal} 

`110010001100` {=ch:110010001100 .ch:Set ch:binary}=`0o6214` {ch:octal} - [283] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolapritonic** {label}. Also known as *ERRian* {ch:label#dozenal} 

`110011000100` {=ch:110011000100 .ch:Set ch:binary}=`0o6304` {ch:octal} - [284] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thacritonic** {label}. Also known as *DIZian* {ch:label#dozenal} 

`110011001000` {=ch:110011001000 .ch:Set ch:binary}=`0o6310` {ch:octal} - [285] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Megharanjani** {label}. Also known as *Syrian Pentatonic* {ch:label#exoticisms} *Phrolitonic* {ch:label#zeitler} *BUZian* {ch:label#dozenal} 

`110011001100` {=ch:110011001100 .ch:Set ch:binary}=`0o6314` {ch:octal} - [286] {ch:chroma/stabilityIndex ^^xsd:integer}. **Augmented Inverse** {label}. Also known as *Six Tone Symmetrical* {ch:label#western} *Messiaen 3rd Mode Truncated* {ch:label#messiaen} *T2 Prime Mode* {ch:label#messiaen} *Messiaen Mode 3 Truncated* {ch:label#messiaen} *Ode To Napoleon Hexachord* {ch:label#composer} *Liszt's Prometheus* {ch:label#composer} *Aerythimic* {ch:label#zeitler} *FASian* {ch:label#dozenal} 

`100010100101` {=ch:100010100101 .ch:Set ch:binary}=`0o4245` {ch:octal} - [287] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hindol** {label}. Also known as *Sunada Vinodini* {ch:label#unknown} *Sanjh ka Hindol* {ch:label#unknown} *Gathitonic* {ch:label#zeitler} *QIZian* {ch:label#dozenal} *Daritonic* {ch:label#zeitler} 

`100011010010` {=ch:100011010010 .ch:Set ch:binary}=`0o4322` {ch:octal} - [288] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydian Pentatonic** {label}. Also known as *Nam ai* {ch:label#vietnamese} *Oan* {ch:label#vietnamese} *Raga Savethri* {ch:label#carnatic} *Hkunithanji* {ch:label#myanmar} *Aeracritonic* {ch:label#zeitler} *HISian* {ch:label#dozenal} 

`100101000110` {=ch:100101000110 .ch:Set ch:binary}=`0o4506` {ch:octal} - [289] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Chandrakauns** {label}. Also known as *Surya* {ch:label#unknown} *Varamu* {ch:label#unknown} *Lonitonic* {ch:label#zeitler} *JUHian* {ch:label#dozenal} 

`100101100010` {=ch:100101100010 .ch:Set ch:binary}=`0o4542` {ch:octal} - [290] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Jayakauns** {label}. Also known as *Locrian Pentatonic* {ch:label#western} *Phrynitonic* {ch:label#zeitler} *GUBian* {ch:label#dozenal} 

`101000110100` {=ch:101000110100 .ch:Set ch:binary}=`0o5064` {ch:octal} - [291] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Shri Kalyan** {label}. Also known as *Ionycritonic* {ch:label#zeitler} *EHUian* {ch:label#dozenal} 

`101001010001` {=ch:101001010001 .ch:Set ch:binary}=`0o5121` {ch:octal} - [292] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Desh** {label}. Also known as *Tcherepnin Major Pentatonic* {ch:label#composer} *Nam xuan* {ch:label#unknown} *Daritonic* {ch:label#zeitler} *NIGian* {ch:label#dozenal} *Gathitonic* {ch:label#zeitler} 

`101001011000` {=ch:101001011000 .ch:Set ch:binary}=`0o5130` {ch:octal} - [293] {ch:chroma/stabilityIndex ^^xsd:integer}. **Han-kumoi** {label}. Also known as *Han Kumoijôshi* {ch:label#japanese} *Raga Shobhavari* {ch:label#carnatic} *Sutradhari* {ch:label#carnatic} *Japanese (b)* {ch:label#exoticisms} *Ionitonic* {ch:label#zeitler} *CORian* {ch:label#dozenal} 

`101100010100` {=ch:101100010100 .ch:Set ch:binary}=`0o5424` {ch:octal} - [294] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian Pentatonic** {label}. Also known as *Raga Sivaranjini* {ch:label#carnatic} *Raga Shivranjani* {ch:label#carnatic} *Akebono I* {ch:label#japanese} *Kumoi* {ch:label#japanese} *Akikazechéshi* {ch:label#japanese} *Akebono 1* {ch:label#japanese} *Stathitonic* {ch:label#zeitler} *ESKian* {ch:label#dozenal} 

`110001010010` {=ch:110001010010 .ch:Set ch:binary}=`0o6122` {ch:octal} - [295] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kokin-joshi** {label}. Also known as *Miyakobushi* {ch:label#japanese} *Han-Iwato* {ch:label#japanese} *In Sen* {ch:label#japanese} *Insen* {ch:label#japanese} *Raga Vibhavari* {ch:label#carnatic} *Bairagi* {ch:label#carnatic} *Lasaki* {ch:label#carnatic} *Thalitonic* {ch:label#zeitler} *TROian* {ch:label#dozenal} 

`110100101000` {=ch:110100101000 .ch:Set ch:binary}=`0o6450` {ch:octal} - [296] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Chhaya Todi** {label}. Also known as *Locrian Pentatonic 1* {ch:label#western} *Hsikci* {ch:label#myanmar} *Byptitonic* {ch:label#zeitler} *CANian* {ch:label#dozenal} 

`100101010110` {=ch:100101010110 .ch:Set ch:binary}=`0o4526` {ch:octal} - [297] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Manohari** {label}. Also known as *Hoi Vong Co Day Dao* {ch:label#southeast_asia} *Malavasri* {ch:label#unknown} *Darmic* {ch:label#zeitler} *KIHian* {ch:label#dozenal} 

`100101101010` {=ch:100101101010 .ch:Set ch:binary}=`0o4552` {ch:octal} - [298] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phracrimic** {label}. Also known as *ITRian* {ch:label#dozenal} 

`101001010101` {=ch:101001010101 .ch:Set ch:binary}=`0o5125` {ch:octal} - [299] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nagagandhari** {label}. Also known as *Gonimic* {ch:label#zeitler} *RECian* {ch:label#dozenal} *Zoptimic* {ch:label#zeitler} 

`101001011010` {=ch:101001011010 .ch:Set ch:binary}=`0o5132` {ch:octal} - [300] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Navamanohari** {label}. Also known as *Khmer Hexatonic 3* {ch:label#southeast_asia} *Byptimic* {ch:label#zeitler} *JADian* {ch:label#dozenal} 

`101010010110` {=ch:101010010110 .ch:Set ch:binary}=`0o5226` {ch:octal} - [301] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zeracrimic** {label}. Also known as *KIVian* {ch:label#dozenal} 

`101010100101` {=ch:101010100101 .ch:Set ch:binary}=`0o5245` {ch:octal} - [302] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mruganandana** {label}. Also known as *Zoptimic* {ch:label#zeitler} *QICian* {ch:label#dozenal} *Gonimic* {ch:label#zeitler} 

`101010110100` {=ch:101010110100 .ch:Set ch:binary}=`0o5264` {ch:octal} - [303] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Yamuna Kalyani** {label}. Also known as *Kalyani Keseri* {ch:label#carnatic} *Airavati* {ch:label#hindustani} *Ancient Chinese* {ch:label#exoticisms} *Lonimic* {ch:label#zeitler} *EBBian* {ch:label#dozenal} 

`101011010010` {=ch:101011010010 .ch:Set ch:binary}=`0o5322` {ch:octal} - [304] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Siva Kambhoji** {label}. Also known as *Vivardhini* {ch:label#carnatic} *Andhali* {ch:label#hindustani} *Ionycrimic* {ch:label#zeitler} *HIVian* {ch:label#dozenal} 

`101101001010` {=ch:101101001010 .ch:Set ch:binary}=`0o5512` {ch:octal} - [305] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phradimic** {label}. Also known as *IBRian* {ch:label#dozenal} 

`101101010100` {=ch:101101010100 .ch:Set ch:binary}=`0o5524` {ch:octal} - [306] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Suddha Bangala** {label}. Also known as *Gauri Velavali* {ch:label#carnatic} *Aerathimic* {ch:label#zeitler} *ERTian* {ch:label#dozenal} 

`110100101010` {=ch:110100101010 .ch:Set ch:binary}=`0o6452` {ch:octal} - [307] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolorimic** {label}. Also known as *IPPian* {ch:label#dozenal} 

`110101010010` {=ch:110101010010 .ch:Set ch:binary}=`0o6522` {ch:octal} - [308] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Gandharavam** {label}. Also known as *Sabai Silt* {ch:label#ethiopian} *Khmer Hexatonic 4* {ch:label#southeast_asia} *Sarimic* {ch:label#zeitler} *OPSian* {ch:label#dozenal} 

`100010101001` {=ch:100010101001 .ch:Set ch:binary}=`0o4251` {ch:octal} - [309] {ch:chroma/stabilityIndex ^^xsd:integer}. **Karen 5 tone Type 2** {label}. Also known as *Aeolanitonic* {ch:label#zeitler} *OTRian* {ch:label#dozenal} *Kagitonic* {ch:label#zeitler} 

`100011001010` {=ch:100011001010 .ch:Set ch:binary}=`0o4312` {ch:octal} - [310] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epygitonic** {label}. Also known as *IDUian* {ch:label#dozenal} 

`100101010001` {=ch:100101010001 .ch:Set ch:binary}=`0o4521` {ch:octal} - [311] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kagitonic** {label}. Also known as *NIJian* {ch:label#dozenal} *Aeolanitonic* {ch:label#zeitler} 

`100110001010` {=ch:100110001010 .ch:Set ch:binary}=`0o4612` {ch:octal} - [312] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dynitonic** {label}. Also known as *IPHian* {ch:label#dozenal} 

`101000110010` {=ch:101000110010 .ch:Set ch:binary}=`0o5062` {ch:octal} - [313] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epyritonic** {label}. Also known as *HIFian* {ch:label#dozenal} 

`101001100010` {=ch:101001100010 .ch:Set ch:binary}=`0o5142` {ch:octal} - [314] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionaritonic** {label}. Also known as *GUYian* {ch:label#dozenal} 

`101010001100` {=ch:101010001100 .ch:Set ch:binary}=`0o5214` {ch:octal} - [315] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zogitonic** {label}. Also known as *EYOian* {ch:label#dozenal} 

`101010011000` {=ch:101010011000 .ch:Set ch:binary}=`0o5230` {ch:octal} - [316] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bhupeshwari** {label}. Also known as *Janasammodini* {ch:label#carnatic} *Danitonic* {ch:label#zeitler} *CIHian* {ch:label#dozenal} 

`110001010100` {=ch:110001010100 .ch:Set ch:binary}=`0o6124` {ch:octal} - [317] {ch:chroma/stabilityIndex ^^xsd:integer}. **Altered Pentatonic** {label}. Also known as *Raga Manaranjani II* {ch:label#carnatic} *Kokinjôshi* {ch:label#japanese} *Than you hnapauk* {ch:label#myanmar} *Zyditonic* {ch:label#zeitler} *EMSian* {ch:label#dozenal} 

`110010101000` {=ch:110010101000 .ch:Set ch:binary}=`0o6250` {ch:octal} - [318] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zaptitonic** {label}. Also known as *CASian* {ch:label#dozenal} 

`101010110101` {=ch:101010110101 .ch:Set ch:binary}=`0o5265` {ch:octal} - [319] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian** {label}. Also known as *Modern Lydian* {ch:label#western} *Kalyan That* {ch:label#hindustani} *Kalyan Theta* {ch:label#hindustani} *That Kalyan* {ch:label#hindustani} *Mela Mecakalyani* {ch:label#carnatic} *Raga Shuddh Kalyan* {ch:label#carnatic} *Ping* {ch:label#unknown} *Gu* {ch:label#unknown} *Rut biscale ascending* {ch:label#unknown} *Kung* {ch:label#japanese} *Thang Chawa* {ch:label#thailand} *Greek Hypolydian* {ch:label#greek} *Greek Medieval Hypolocrian* {ch:label#greek} *Medieval Lydian* {ch:label#medieval} *LYDian* {ch:label#dozenal} *Mechakalyani* {ch:label#melakarta} *65th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionian* {ch:label#zeitler} 

`101011010101` {=ch:101011010101 .ch:Set ch:binary}=`0o5325` {ch:octal} - [320] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major** {label}. Also known as *Ionian* {ch:label#western} *Modern Ionian* {ch:label#western} *Khmer Hepatatonic 4* {ch:label#southeast_asia} *Thang Phiang Aw Bon* {ch:label#thailand} *'Ajam 'Ushayran* {ch:label#arabic} *Ajam Ashiran* {ch:label#arabic} *Greek Lydian* {ch:label#greek} *Medieval Ionian* {ch:label#medieval} *Medieval Hypolydian* {ch:label#medieval} *Bilaval That* {ch:label#hindustani} *Bilaval Theta* {ch:label#hindustani} *That Bilaval* {ch:label#hindustani} *Mela Shankarabharanam* {ch:label#carnatic} *Mela Dhirasankarabharana* {ch:label#carnatic} *Raga Atana* {ch:label#carnatic} *Dhirashankarabharanam* {ch:label#carnatic} *Ghana Heptatonic* {ch:label#unknown} *Peruvian Major* {ch:label#unknown} *Matzore* {ch:label#unknown} *Rast Ascending* {ch:label#unknown} *4th Plagal Byzantine* {ch:label#unknown} *Ararai* {ch:label#unknown} *Xin* {ch:label#unknown} *DS2* {ch:label#unknown} *Zè* {ch:label#chinese} *Dastgah-e Rast Panjgah* {ch:label#iranian} *IONian* {ch:label#dozenal} *Dheerasankarabaranam* {ch:label#melakarta} *29th Melakarta Raga* {ch:label#numbered_melakarta} *Lydian* {ch:label#zeitler} 

`101011010110` {=ch:101011010110 .ch:Set ch:binary}=`0o5326` {ch:octal} - [321] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydian** {label}. Also known as *Modern Mixolydian* {ch:label#western} *Melodic Minor Descending* {ch:label#western} *Hypermixolydian* {ch:label#western} *Khmer Hepatatonic 1* {ch:label#southeast_asia} *Thang Phiang Aw Lang* {ch:label#thailand} *Mugham Rast* {ch:label#azerbaijan} *Greek Hyperlydian* {ch:label#greek} *Greek Hypophrygian* {ch:label#greek} *Greek Ionian* {ch:label#greek} *Greek Iastian* {ch:label#greek} *Greek Hypoerlydian* {ch:label#greek} *Greek Medieval Hypoionian* {ch:label#greek} *Drómos Kioúrdi desc* {ch:label#greek} *That Khammaj* {ch:label#hindustani} *Khamaj That* {ch:label#hindustani} *Khamaj Theta* {ch:label#hindustani} *Harikambhodji* {ch:label#carnatic} *Mela Harikambhoji* {ch:label#carnatic} *Raga Harini* {ch:label#carnatic} *Medieval Mixolydian* {ch:label#medieval} *Janjhuti* {ch:label#unknown} *Khambhavati* {ch:label#unknown} *Surati* {ch:label#unknown} *Balahamsa* {ch:label#unknown} *Devamanohari* {ch:label#unknown} *Enharmonic Byzantine Liturgical* {ch:label#unknown} *Rast Descending* {ch:label#unknown} *Mischung 3* {ch:label#schenkerian} *Gregorian Number 7* {ch:label#gregorian_numbered} *Ching* {ch:label#chinese} *MIXian* {ch:label#dozenal} *Harikambhoji* {ch:label#melakarta} *28th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101010110` {=ch:101101010110 .ch:Set ch:binary}=`0o5526` {ch:octal} - [322] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian** {label}. Also known as *Thang Kruat* {ch:label#western} *Modern Dorian* {ch:label#western} *Gregorian Nr.8* {ch:label#western} *Khmer Hepatatonic 5* {ch:label#southeast_asia} *Thang Nawk* {ch:label#thailand} *Greek Phrygian* {ch:label#greek} *Medieval Dorian* {ch:label#medieval} *Medieval Hypomixolydian* {ch:label#medieval} *Kafi That* {ch:label#hindustani} *Kafi Theta* {ch:label#hindustani} *That Kafi* {ch:label#hindustani} *Mela Kharaharapriya* {ch:label#carnatic} *Raga Bageshri* {ch:label#carnatic} *Karakarapriya* {ch:label#carnatic} *Bhimpalasi* {ch:label#unknown} *Nayaki Kanada* {ch:label#unknown} *Sriraga* {ch:label#unknown} *Ritigaula* {ch:label#unknown} *Huseni* {ch:label#unknown} *Kanara* {ch:label#unknown} *Yu* {ch:label#unknown} *Nam* {ch:label#unknown} *Banshikichô [from Bb]* {ch:label#japanese} *Hyojo* {ch:label#japanese} *Oshikicho* {ch:label#japanese} *Banshikicho* {ch:label#japanese} *Mischung 5* {ch:label#schenkerian} *Gregorian Number 8* {ch:label#gregorian_numbered} *Eskimo Heptatonic* {ch:label#exoticisms} *DORian* {ch:label#dozenal} *Kharaharapriya* {ch:label#melakarta} *22nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101011010` {=ch:101101011010 .ch:Set ch:binary}=`0o5532` {ch:octal} - [323] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian** {label}. Also known as *Gregorian Nr.2* {ch:label#western} *Minor* {ch:label#western} *Natural Minor* {ch:label#western} *Melodic Minor Descending* {ch:label#western} *Khmer Hepatatonic 2* {ch:label#southeast_asia} *Thang Nai* {ch:label#thailand} *Mugham Shur* {ch:label#azerbaijan} *Greek Medieval Hypodorian* {ch:label#greek} *Greek Hypodorian* {ch:label#greek} *Greek Medieval Aeolian* {ch:label#greek} *Greek Hyperphrygian* {ch:label#greek} *Kiourdi Descending* {ch:label#greek} *Geez* {ch:label#ethiopian} *Ezel* {ch:label#ethiopian} *Pure Minor* {ch:label#unknown} *Se* {ch:label#unknown} *Chiao* {ch:label#unknown} *Cushak* {ch:label#unknown} *That Yavanapuri* {ch:label#hindustani} *Asavari That* {ch:label#hindustani} *Asavari Theta* {ch:label#hindustani} *Mela Natabhairavi* {ch:label#carnatic} *Raga Jaunpuri* {ch:label#carnatic} *Adana* {ch:label#carnatic} *Darbari* {ch:label#carnatic} *Dhanyasi* {ch:label#carnatic} *Jingla* {ch:label#carnatic} *Gregorian Number 2* {ch:label#gregorian_numbered} *Nihavend* {ch:label#arabic} *Peruvian Minor* {ch:label#exoticisms} *AOLian* {ch:label#dozenal} *Natabhairavi* {ch:label#melakarta} *20th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110101011010` {=ch:110101011010 .ch:Set ch:binary}=`0o6532` {ch:octal} - [324] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian** {label}. Also known as *Modern Phrygian* {ch:label#western} *Gregorian Nr.3* {ch:label#western} *Major Inverse* {ch:label#western} *Khmer Hepatatonic 6* {ch:label#southeast_asia} *Thang Klang Haep* {ch:label#thailand} *That Bhairavi* {ch:label#hindustani} *Bhairavi That* {ch:label#hindustani} *Bhairavi Theta* {ch:label#hindustani} *Hanumathodi* {ch:label#carnatic} *Mela Hanumatodi* {ch:label#carnatic} *Raga Asavari* {ch:label#carnatic} *Raga Asaveri* {ch:label#carnatic} *Greek Dorian* {ch:label#greek} *Greek Medieval Hypoaeolian* {ch:label#greek} *Drómos Usák* {ch:label#greek} *Ousak* {ch:label#greek} *Medieval Phrygian* {ch:label#medieval} *Bilashkhani Todi* {ch:label#unknown} *Ghanta* {ch:label#unknown} *In* {ch:label#unknown} *Gregorian Number 3* {ch:label#gregorian_numbered} *Zokuso* {ch:label#japanese} *FIJian* {ch:label#dozenal} *Hanumatodi* {ch:label#melakarta} *8th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110101101010` {=ch:110101101010 .ch:Set ch:binary}=`0o6552` {ch:octal} - [325] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian** {label}. Also known as *Thang Klang* {ch:label#western} *Khmer Hepatatonic 3* {ch:label#southeast_asia} *Thang luk* {ch:label#thailand} *Greek Mixolydian* {ch:label#greek} *Greek Hyperdorian* {ch:label#greek} *Greek Medieval Hyperaeolian* {ch:label#greek} *Medieval Hypophrygian* {ch:label#medieval} *Medieval Locrian* {ch:label#medieval} *Rut Biscale Descending* {ch:label#unknown} *Pien chih* {ch:label#unknown} *Yishtabach* {ch:label#jewish} *LORian* {ch:label#dozenal} 

`100101011001` {=ch:100101011001 .ch:Set ch:binary}=`0o4531` {ch:octal} - [326] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Takka** {label}. Also known as *Mothimic* {ch:label#zeitler} *PEBian* {ch:label#dozenal} *Zathimic* {ch:label#zeitler} 

`100110010101` {=ch:100110010101 .ch:Set ch:binary}=`0o4625` {ch:octal} - [327] {ch:chroma/stabilityIndex ^^xsd:integer}. **Porimic** {label}. Also known as *RAVian* {ch:label#dozenal} *Stonimic* {ch:label#zeitler} 

`100110011010` {=ch:100110011010 .ch:Set ch:binary}=`0o4632` {ch:octal} - [328] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dynimic** {label}. Also known as *ITUian* {ch:label#dozenal} 

`100110101001` {=ch:100110101001 .ch:Set ch:binary}=`0o4651` {ch:octal} - [329] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zathimic** {label}. Also known as *OPUian* {ch:label#dozenal} *Mothimic* {ch:label#zeitler} 

`101001100110` {=ch:101001100110 .ch:Set ch:binary}=`0o5146` {ch:octal} - [330] {ch:chroma/stabilityIndex ^^xsd:integer}. **Syptimic** {label}. Also known as *KARian* {ch:label#dozenal} 

`101010011001` {=ch:101010011001 .ch:Set ch:binary}=`0o5231` {ch:octal} - [331] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Latika** {label}. Also known as *Stonimic* {ch:label#zeitler} *PAPian* {ch:label#dozenal} *Porimic* {ch:label#zeitler} 

`101011001100` {=ch:101011001100 .ch:Set ch:binary}=`0o5314` {ch:octal} - [332] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeranimic** {label}. Also known as *FATian* {ch:label#dozenal} 

`101100110010` {=ch:101100110010 .ch:Set ch:binary}=`0o5462` {ch:octal} - [333] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Simharava** {label}. Also known as *Raga Sinharavam* {ch:label#carnatic} *Gopikatilaka* {ch:label#carnatic} *Ragimic* {ch:label#zeitler} *HIKian* {ch:label#dozenal} 

`110010101100` {=ch:110010101100 .ch:Set ch:binary}=`0o6254` {ch:octal} - [334] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hejjajji** {label}. Also known as *Aerylimic* {ch:label#zeitler} *FEMian* {ch:label#dozenal} 

`110011001010` {=ch:110011001010 .ch:Set ch:binary}=`0o6312` {ch:octal} - [335] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vasantabhairavi** {label}. Also known as *Dolimic* {ch:label#zeitler} *IRFian* {ch:label#dozenal} 

`110011010100` {=ch:110011010100 .ch:Set ch:binary}=`0o6324` {ch:octal} - [336] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kalavati** {label}. Also known as *Ragamalini* {ch:label#carnatic} *Zydimic* {ch:label#zeitler} *ETTian* {ch:label#dozenal} 

`110101001100` {=ch:110101001100 .ch:Set ch:binary}=`0o6514` {ch:octal} - [337] {ch:chroma/stabilityIndex ^^xsd:integer}. **Radimic** {label}. Also known as *FANian* {ch:label#dozenal} 

`100011001001` {=ch:100011001001 .ch:Set ch:binary}=`0o4311` {ch:octal} - [338] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Girija** {label}. Also known as *Bacovia Pentatonic* {ch:label#east_european} *Batti Major 5* {ch:label#ethiopian} *Lycritonic* {ch:label#zeitler} *ORTian* {ch:label#dozenal} *Kygitonic* {ch:label#zeitler} 

`100100110001` {=ch:100100110001 .ch:Set ch:binary}=`0o4461` {ch:octal} - [339] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Multani** {label}. Also known as *Batti Mineur* {ch:label#ethiopian} *Kygitonic* {ch:label#zeitler} *NOCian* {ch:label#dozenal} *Lycritonic* {ch:label#zeitler} 

`100110001100` {=ch:100110001100 .ch:Set ch:binary}=`0o4614` {ch:octal} - [340] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mocritonic** {label}. Also known as *FACian* {ch:label#dozenal} 

`110001100100` {=ch:110001100100 .ch:Set ch:binary}=`0o6144` {ch:octal} - [341] {ch:chroma/stabilityIndex ^^xsd:integer}. **Anchihoye** {label}. Also known as *Zynitonic* {ch:label#zeitler} *DODian* {ch:label#dozenal} 

`110010011000` {=ch:110010011000 .ch:Set ch:binary}=`0o6230` {ch:octal} - [342] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Reva** {label}. Also known as *Revagupti* {ch:label#carnatic} *Vibhas (Bhairava)* {ch:label#carnatic} *Ramkali* {ch:label#hindustani} *Daptitonic* {ch:label#zeitler} *CIGian* {ch:label#dozenal} 

`100011010101` {=ch:100011010101 .ch:Set ch:binary}=`0o4325` {ch:octal} - [343] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hari Nata** {label}. Also known as *Shan Lumjou 6 Tone Type 1* {ch:label#southeast_asia} *Genus Secundum* {ch:label#greek} *Bylimic* {ch:label#zeitler} *REKian* {ch:label#dozenal} *Phrolimic* {ch:label#zeitler} 

`100101010011` {=ch:100101010011 .ch:Set ch:binary}=`0o4523` {ch:octal} - [344] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dalimic** {label}. Also known as *UPSian* {ch:label#dozenal} *Paptimic* {ch:label#zeitler} 

`100111001010` {=ch:100111001010 .ch:Set ch:binary}=`0o4712` {ch:octal} - [345] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epogimic** {label}. Also known as *IFOian* {ch:label#dozenal} 

`101001110010` {=ch:101001110010 .ch:Set ch:binary}=`0o5162` {ch:octal} - [346] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zolimic** {label}. Also known as *HOYian* {ch:label#dozenal} 

`101010011100` {=ch:101010011100 .ch:Set ch:binary}=`0o5234` {ch:octal} - [347] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dygimic** {label}. Also known as *FOBian* {ch:label#dozenal} 

`101010110001` {=ch:101010110001 .ch:Set ch:binary}=`0o5261` {ch:octal} - [348] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Caturangini** {label}. Also known as *Ratnakanthi* {ch:label#unknown} *Phrolimic* {ch:label#zeitler} *NUKian* {ch:label#dozenal} *Bylimic* {ch:label#zeitler} 

`101011000110` {=ch:101011000110 .ch:Set ch:binary}=`0o5306` {ch:octal} - [349] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rageshri** {label}. Also known as *Raga Rageshwari* {ch:label#carnatic} *Nattaikurinji* {ch:label#unknown} *Natakuranji* {ch:label#unknown} *Ionagimic* {ch:label#zeitler} *JUPian* {ch:label#dozenal} 

`101100011010` {=ch:101100011010 .ch:Set ch:binary}=`0o5432` {ch:octal} - [350] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Trimurti** {label}. Also known as *Aeolaphimic* {ch:label#zeitler} *ISOian* {ch:label#dozenal} 

`110001101010` {=ch:110001101010 .ch:Set ch:binary}=`0o6152` {ch:octal} - [351] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kycrimic** {label}. Also known as *ILVian* {ch:label#dozenal} 

`110010101001` {=ch:110010101001 .ch:Set ch:binary}=`0o6251` {ch:octal} - [352] {ch:chroma/stabilityIndex ^^xsd:integer}. **Paptimic** {label}. Also known as *OBRian* {ch:label#dozenal} *Dalimic* {ch:label#zeitler} 

`110101011000` {=ch:110101011000 .ch:Set ch:binary}=`0o6530` {ch:octal} - [353] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Suddha Simantini** {label}. Also known as *Zothimic* {ch:label#zeitler} *COVian* {ch:label#dozenal} 

`111001010100` {=ch:111001010100 .ch:Set ch:binary}=`0o7124` {ch:octal} - [354] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lanimic** {label}. Also known as *EDUian* {ch:label#dozenal} 

`100001010110` {=ch:100001010110 .ch:Set ch:binary}=`0o4126` {ch:octal} - [355] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kuntvarali** {label}. Also known as *Raga Kuntalavarali* {ch:label#carnatic} *KICian* {ch:label#dozenal} 

`100001011010` {=ch:100001011010 .ch:Set ch:binary}=`0o4132` {ch:octal} - [356] {ch:chroma/stabilityIndex ^^xsd:integer}. **JABian** {label}.

`101000010101` {=ch:101000010101 .ch:Set ch:binary}=`0o5025` {ch:octal} - [357] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lahuzu 5 Tone Type 3** {label}. Also known as *RAJian* {ch:label#dozenal} 

`101000010110` {=ch:101000010110 .ch:Set ch:binary}=`0o5026` {ch:octal} - [358] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Matha Kokila** {label}. Also known as *Raga Matkokil* {ch:label#carnatic} *KELian* {ch:label#dozenal} 

`101010000101` {=ch:101010000101 .ch:Set ch:binary}=`0o5205` {ch:octal} - [359] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Neroshta** {label}. Also known as *PUQian* {ch:label#dozenal} 

`101011010000` {=ch:101011010000 .ch:Set ch:binary}=`0o5320` {ch:octal} - [360] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Budhamanohari** {label}. Also known as *Khmer Pentatonic seldom* {ch:label#southeast_asia} *BEZian* {ch:label#dozenal} 

`101101000010` {=ch:101101000010 .ch:Set ch:binary}=`0o5502` {ch:octal} - [361] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOQian** {label}.

`101101010000` {=ch:101101010000 .ch:Set ch:binary}=`0o5520` {ch:octal} - [362] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Purnalalita** {label}. Also known as *Chad Gadyo* {ch:label#jewish} *Ghana Pentatonic 1* {ch:label#african} *Nando-kyemyonjo* {ch:label#korean} *BAVian* {ch:label#dozenal} 

`110100001010` {=ch:110100001010 .ch:Set ch:binary}=`0o6412` {ch:octal} - [363] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUWian** {label}.

`110101000010` {=ch:110101000010 .ch:Set ch:binary}=`0o6502` {ch:octal} - [364] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOPian** {label}.

`100010110001` {=ch:100010110001 .ch:Set ch:binary}=`0o4261` {ch:octal} - [365] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian Pentatonic** {label}. Also known as *Raga Amritavarshini* {ch:label#carnatic} *Malashri* {ch:label#unknown} *Shilangi* {ch:label#unknown} *Chinese* {ch:label#unknown} *Batti Lydian* {ch:label#ethiopian} *Hirajoshi* {ch:label#japanese} *Zolitonic* {ch:label#zeitler} *NUHian* {ch:label#dozenal} *Gonitonic* {ch:label#zeitler} 

`100011000101` {=ch:100011000101 .ch:Set ch:binary}=`0o4305` {ch:octal} - [366] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bhinna Shadja** {label}. Also known as *Kaushikdhvani* {ch:label#unknown} *Hindolita* {ch:label#unknown} *Paptitonic* {ch:label#zeitler} *QAGian* {ch:label#dozenal} *Dygitonic* {ch:label#zeitler} 

`100011000110` {=ch:100011000110 .ch:Set ch:binary}=`0o4306` {ch:octal} - [367] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Khamaji Durga** {label}. Also known as *Phraditonic* {ch:label#zeitler} *JUMian* {ch:label#dozenal} 

`100011010001` {=ch:100011010001 .ch:Set ch:binary}=`0o4321` {ch:octal} - [368] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian Pentatonic** {label}. Also known as *Raga Gambhiranata* {ch:label#carnatic} *Pelog Degung Modern* {ch:label#african} *Ryukyu* {ch:label#unknown} *Vong co* {ch:label#unknown} *Batti Major* {ch:label#ethiopian} *Gonitonic* {ch:label#zeitler} *KIKian* {ch:label#dozenal} *Zolitonic* {ch:label#zeitler} 

`100101010101` {=ch:100101010101 .ch:Set ch:binary}=`0o4525` {ch:octal} - [369] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeragimic** {label}. Also known as *REFian* {ch:label#dozenal} *Thynimic* {ch:label#zeitler} 

`100110101010` {=ch:100110101010 .ch:Set ch:binary}=`0o4652` {ch:octal} - [370] {ch:chroma/stabilityIndex ^^xsd:integer}. **Boptimic** {label}. Also known as *ITLian* {ch:label#dozenal} 

`101000110001` {=ch:101000110001 .ch:Set ch:binary}=`0o5061` {ch:octal} - [371] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vaijayanti** {label}. Also known as *Hamsanadam* {ch:label#carnatic} *African Pentatonic 2* {ch:label#western} *Dygitonic* {ch:label#zeitler} *NOZian* {ch:label#dozenal} *Paptitonic* {ch:label#zeitler} 

`101001101010` {=ch:101001101010 .ch:Set ch:binary}=`0o5152` {ch:octal} - [372] {ch:chroma/stabilityIndex ^^xsd:integer}. **Padimic** {label}. Also known as *IMOian* {ch:label#dozenal} 

`101010011010` {=ch:101010011010 .ch:Set ch:binary}=`0o5232` {ch:octal} - [373] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bythimic** {label}. Also known as *ITRian* {ch:label#dozenal} 

`101010100110` {=ch:101010100110 .ch:Set ch:binary}=`0o5246` {ch:octal} - [374] {ch:chroma/stabilityIndex ^^xsd:integer}. **Scriabin's Prometheus** {label}. Also known as *Mystic* {ch:label#composer} *Prometheus* {ch:label#western} *Raga Barbara* {ch:label#carnatic} *Aeolathimic* {ch:label#zeitler} *KAHian* {ch:label#dozenal} 

`101010101001` {=ch:101010101001 .ch:Set ch:binary}=`0o5251` {ch:octal} - [375] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eskimo Hexatonic 2** {label}. Also known as *Thynimic* {ch:label#zeitler} *ONKian* {ch:label#dozenal} *Aeragimic* {ch:label#zeitler} 

`101010101100` {=ch:101010101100 .ch:Set ch:binary}=`0o5254` {ch:octal} - [376] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epothimic** {label}. Also known as *FENian* {ch:label#dozenal} 

`101010110010` {=ch:101010110010 .ch:Set ch:binary}=`0o5262` {ch:octal} - [377] {ch:chroma/stabilityIndex ^^xsd:integer}. **Salimic** {label}. Also known as *HOPian* {ch:label#dozenal} 

`101011001010` {=ch:101011001010 .ch:Set ch:binary}=`0o5312` {ch:octal} - [378] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lyptimic** {label}. Also known as *ITTian* {ch:label#dozenal} 

`101100011000` {=ch:101100011000 .ch:Set ch:binary}=`0o5430` {ch:octal} - [379] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian Pentatonic** {label}. Also known as *Hirajōshi* {ch:label#japanese} *Kata-kumoi* {ch:label#japanese} *Yona Nuki Minor* {ch:label#japanese} *Katakumoi* {ch:label#japanese} *Tizita Minor* {ch:label#ethiopian} *Half Tizita* {ch:label#ethiopian} *Epogitonic* {ch:label#zeitler} *CICian* {ch:label#dozenal} 

`101100101010` {=ch:101100101010 .ch:Set ch:binary}=`0o5452` {ch:octal} - [380] {ch:chroma/stabilityIndex ^^xsd:integer}. **Takemitsu Linea Mode 2** {label}. Also known as *Takemitsu Tree Line Mode 2* {ch:label#composer} *Takemitsu Linea II* {ch:label#western} *Takemitsu Linea 2* {ch:label#western} *Katonimic* {ch:label#zeitler} *IHOian* {ch:label#dozenal} 

`110001011000` {=ch:110001011000 .ch:Set ch:binary}=`0o6130` {ch:octal} - [381] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hon-kumoi-joshi** {label}. Also known as *Sakura* {ch:label#japanese} *Akebono II* {ch:label#japanese} *Akebono 2* {ch:label#japanese} *Miyako-Bushi* {ch:label#japanese} *Olympos Enharmonic* {ch:label#greek} *Raga Salanganata* {ch:label#carnatic} *Saveri* {ch:label#carnatic} *Gunakri* {ch:label#carnatic} *Gunakali* {ch:label#carnatic} *Latantapriya* {ch:label#carnatic} *Ambassel* {ch:label#ethiopian} *Japanese (a)* {ch:label#exoticisms} *Ionacritonic* {ch:label#zeitler} *COQian* {ch:label#dozenal} 

`110001100010` {=ch:110001100010 .ch:Set ch:binary}=`0o6142` {ch:octal} - [382] {ch:chroma/stabilityIndex ^^xsd:integer}. **Iwato** {label}. Also known as *Lanitonic* {ch:label#zeitler} *GUXian* {ch:label#dozenal} 

`110001101000` {=ch:110001101000 .ch:Set ch:binary}=`0o6150` {ch:octal} - [383] {ch:chroma/stabilityIndex ^^xsd:integer}. **African Pentatonic 4** {label}. Also known as *Aeoloritonic* {ch:label#zeitler} *CECian* {ch:label#dozenal} 

`110010101010` {=ch:110010101010 .ch:Set ch:binary}=`0o6252` {ch:octal} - [384] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gygimic** {label}. Also known as *ISSian* {ch:label#dozenal} 

`110100011000` {=ch:110100011000 .ch:Set ch:binary}=`0o6430` {ch:octal} - [385] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian Pentatonic** {label}. Also known as *African Pentatonic 1* {ch:label#western} *South-East Asian* {ch:label#exoticisms} *Balinese* {ch:label#exoticisms} *Balinese Pelog* {ch:label#indonesian} *Madenda Modern* {ch:label#african} *Raga Bhupalam* {ch:label#carnatic} *Bibhas* {ch:label#carnatic} *Bhupala Todi* {ch:label#hindustani} *Tezeta Minor* {ch:label#ethiopian} *Dalitonic* {ch:label#zeitler} *CIBian* {ch:label#dozenal} 

`110101010100` {=ch:110101010100 .ch:Set ch:binary}=`0o6524` {ch:octal} - [386] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stogimic** {label}. Also known as *ELFian* {ch:label#dozenal} 

`100010110101` {=ch:100010110101 .ch:Set ch:binary}=`0o4265` {ch:octal} - [387] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyrimic** {label}. Also known as *RIDian* {ch:label#dozenal} *Ionyptimic* {ch:label#zeitler} 

`100011010110` {=ch:100011010110 .ch:Set ch:binary}=`0o4326` {ch:octal} - [388] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Khamas** {label}. Also known as *Desya Khamas* {ch:label#unknown} *Bahudari* {ch:label#unknown} *Garimic* {ch:label#zeitler} *KOMian* {ch:label#dozenal} 

`100101001011` {=ch:100101001011 .ch:Set ch:binary}=`0o4513` {ch:octal} - [389] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolimic** {label}. Also known as *VEYian* {ch:label#dozenal} *Stathimic* {ch:label#zeitler} 

`100101001110` {=ch:100101001110 .ch:Set ch:binary}=`0o4516` {ch:octal} - [390] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionacrimic** {label}. Also known as *LEHian* {ch:label#dozenal} 

`100101110010` {=ch:100101110010 .ch:Set ch:binary}=`0o4562` {ch:octal} - [391] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Blues** {label}. Also known as *Blues Scale* {ch:label#jazz} *Blues* {ch:label#jazz} *Hexatonic Blues* {ch:label#western} *Raga Nileshwari* {ch:label#carnatic} *Aeolyphimic* {ch:label#zeitler} *HOBian* {ch:label#dozenal} 

`100111010010` {=ch:100111010010 .ch:Set ch:binary}=`0o4722` {ch:octal} - [392] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bhanumanjari** {label}. Also known as *Jog* {ch:label#carnatic} *Ionynimic* {ch:label#zeitler} *HIXian* {ch:label#dozenal} 

`101000110101` {=ch:101000110101 .ch:Set ch:binary}=`0o5065` {ch:octal} - [393] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nishadi** {label}. Also known as *Stolimic* {ch:label#zeitler} *RIWian* {ch:label#dozenal} *Aeolanimic* {ch:label#zeitler} 

`101001010011` {=ch:101001010011 .ch:Set ch:binary}=`0o5123` {ch:octal} - [394] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Brindabani Sarang** {label}. Also known as *Megh* {ch:label#carnatic} *Megh Malhar* {ch:label#carnatic} *Thatimic* {ch:label#zeitler} *UGOian* {ch:label#dozenal} *Lydimic* {ch:label#zeitler} 

`101001011100` {=ch:101001011100 .ch:Set ch:binary}=`0o5134` {ch:octal} - [395] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dadimic** {label}. Also known as *AFRian* {ch:label#dozenal} 

`101001110100` {=ch:101001110100 .ch:Set ch:binary}=`0o5164` {ch:octal} - [396] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gathimic** {label}. Also known as *ENOian* {ch:label#dozenal} 

`101011000101` {=ch:101011000101 .ch:Set ch:binary}=`0o5305` {ch:octal} - [397] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hamsa Vinodini** {label}. Also known as *Aeolanimic* {ch:label#zeitler} *QAJian* {ch:label#dozenal} *Stolimic* {ch:label#zeitler} 

`101011010001` {=ch:101011010001 .ch:Set ch:binary}=`0o5321` {ch:octal} - [398] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nalinakanti** {label}. Also known as *Kedaram* {ch:label#unknown} *Vilasini* {ch:label#unknown} *Ionyptimic* {ch:label#zeitler} *NOQian* {ch:label#dozenal} *Dyrimic* {ch:label#zeitler} 

`101100010110` {=ch:101100010110 .ch:Set ch:binary}=`0o5426` {ch:octal} - [399] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Manavi** {label}. Also known as *Danimic* {ch:label#zeitler} *KEQian* {ch:label#dozenal} 

`101101000110` {=ch:101101000110 .ch:Set ch:binary}=`0o5506` {ch:octal} - [400] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bagesri** {label}. Also known as *Sriranjani* {ch:label#unknown} *Kapijingla* {ch:label#unknown} *Jayamanohari* {ch:label#unknown} *Gyrimic* {ch:label#zeitler} *JUKian* {ch:label#dozenal} 

`101101011000` {=ch:101101011000 .ch:Set ch:binary}=`0o5530` {ch:octal} - [401] {ch:chroma/stabilityIndex ^^xsd:integer}. **Koptimic** {label}. Also known as *SKOian* {ch:label#dozenal} 

`101110010100` {=ch:101110010100 .ch:Set ch:binary}=`0o5624` {ch:octal} - [402] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Blues** {label}. Also known as *Gycrimic* {ch:label#zeitler} *ECUian* {ch:label#dozenal} 

`110001011010` {=ch:110001011010 .ch:Set ch:binary}=`0o6132` {ch:octal} - [403] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Phenadyuti** {label}. Also known as *Honchôshi* {ch:label#japanese} *Niagari* {ch:label#japanese} *Ionarimic* {ch:label#zeitler} *JACian* {ch:label#dozenal} 

`110010100101` {=ch:110010100101 .ch:Set ch:binary}=`0o6245` {ch:octal} - [404] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Hamsanandi** {label}. Also known as *Marva* {ch:label#unknown} *Pancama* {ch:label#unknown} *Puriya* {ch:label#unknown} *Sohni* {ch:label#unknown} *Lydimic* {ch:label#zeitler} *QIBian* {ch:label#dozenal} *Thatimic* {ch:label#zeitler} 

`110100011010` {=ch:110100011010 .ch:Set ch:binary}=`0o6432` {ch:octal} - [405] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kashyapi** {label}. Also known as *Zalimic* {ch:label#zeitler} *ICKian* {ch:label#dozenal} 

`110100101001` {=ch:110100101001 .ch:Set ch:binary}=`0o6451` {ch:octal} - [406] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Gurjari Todi** {label}. Also known as *Stathimic* {ch:label#zeitler} *OLTian* {ch:label#dozenal} *Mixolimic* {ch:label#zeitler} 

`110101100010` {=ch:110101100010 .ch:Set ch:binary}=`0o6542` {ch:octal} - [407] {ch:chroma/stabilityIndex ^^xsd:integer}. **Honchoshi Plagal Form** {label}. Also known as *Iwatochôshi* {ch:label#japanese} *Plagal Honchôshi* {ch:label#japanese} *Thocrimic* {ch:label#zeitler} *HABian* {ch:label#dozenal} 

`110101101000` {=ch:110101101000 .ch:Set ch:binary}=`0o6550` {ch:octal} - [408] {ch:chroma/stabilityIndex ^^xsd:integer}. **Soptimic** {label}. Also known as *CEHian* {ch:label#dozenal} 

`111001010010` {=ch:111001010010 .ch:Set ch:binary}=`0o7122` {ch:octal} - [409] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyrimic** {label}. Also known as *HEMian* {ch:label#dozenal} 

`111010010100` {=ch:111010010100 .ch:Set ch:binary}=`0o7224` {ch:octal} - [410] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrynimic** {label}. Also known as *EBRian* {ch:label#dozenal} 

`101010101101` {=ch:101010101101 .ch:Set ch:binary}=`0o5255` {ch:octal} - [411] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian Augmented** {label}. Also known as *Lydian +* {ch:label#bedwell} *Lydian 5* {ch:label#western_altered} *Larian* {ch:label#zeitler} *HINian* {ch:label#dozenal} *Bocrian* {ch:label#zeitler} 

`101010110110` {=ch:101010110110 .ch:Set ch:binary}=`0o5266` {ch:octal} - [412] {ch:chroma/stabilityIndex ^^xsd:integer}. **Acoustic** {label}. Also known as *Lydian Dominant* {ch:label#western} *Overtone Scale* {ch:label#western} *Overtone* {ch:label#western} *Overtone Dominant* {ch:label#western} *Lydian 7* {ch:label#bedwell} *Mixolydian 4* {ch:label#western_altered} *Mela Vacaspati* {ch:label#carnatic} *Raga Bhusavati* {ch:label#carnatic} *Bhusavali* {ch:label#carnatic} *Vachaspathi* {ch:label#carnatic} *Lydian-Mixolydian* {ch:label#western_mixed} *Lydian-Mixolydian Combo* {ch:label#western_mixed} *Bartók* {ch:label#composer} *Lythian* {ch:label#zeitler} *OVTian* {ch:label#dozenal} *Vachaspati* {ch:label#melakarta} *64th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011011010` {=ch:101011011010 .ch:Set ch:binary}=`0o5332` {ch:octal} - [413] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major-Minor** {label}. Also known as *Mugham Bayati Shiraz* {ch:label#azerbaijan} *Charukeshi* {ch:label#carnatic} *Mela Carukesi* {ch:label#carnatic} *Raga Charukeshi* {ch:label#carnatic} *Tarangini* {ch:label#carnatic} *Aeolian Dominant* {ch:label#western} *Melodic Major* {ch:label#western} *Mischung 6* {ch:label#schenkerian} *Mixolydian 6* {ch:label#western_altered} *Mixolydian 13* {ch:label#western_altered} *Altered Mixolydian* {ch:label#western_altered} *Hindu* {ch:label#exoticisms} *Hindustani* {ch:label#exoticisms} *Stydian* {ch:label#zeitler} *JUSian* {ch:label#dozenal} *Charukesi* {ch:label#melakarta} *26th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101010101` {=ch:101101010101 .ch:Set ch:binary}=`0o5525` {ch:octal} - [414] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic Minor Ascending** {label}. Also known as *Melodic Minor* {ch:label#western} *Melodic* {ch:label#bedwell} *Heptatonia Seconda* {ch:label#unknown} *Velavali* {ch:label#unknown} *Deshi(2)* {ch:label#unknown} *Jazz Minor* {ch:label#jazz} *Minor-Major* {ch:label#western_mixed} *Mela Gaurimanohari* {ch:label#carnatic} *Raga Patdip* {ch:label#carnatic} *Gaurimanohari* {ch:label#carnatic} *Mischung 1* {ch:label#schenkerian} *Hawaiian* {ch:label#exoticisms} *Bocrian* {ch:label#zeitler} *MELian* {ch:label#dozenal} *Gourimanohari* {ch:label#melakarta} *23rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Larian* {ch:label#zeitler} 

`101101101010` {=ch:101101101010 .ch:Set ch:binary}=`0o5552` {ch:octal} - [415] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Locrian** {label}. Also known as *Half Diminished* {ch:label#western} *Aeolian 5* {ch:label#bedwell} *Locrian 2* {ch:label#western_altered} *Minor 5* {ch:label#western_altered} *Lorian* {ch:label#zeitler} *BADian* {ch:label#dozenal} 

`110101010110` {=ch:110101010110 .ch:Set ch:binary}=`0o6526` {ch:octal} - [416] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 2** {label}. Also known as *Phrygian 6* {ch:label#western_altered} *Mela Natakapriya* {ch:label#carnatic} *Raga Natabharanam* {ch:label#carnatic} *Jazz Minor Inverse* {ch:label#jazz} *Phrygian-Mixolydian* {ch:label#western_mixed} *Ahiri Todi* {ch:label#unknown} *Javanese Pelog* {ch:label#indonesian} *Pelog* {ch:label#indonesian} *Mixolythian* {ch:label#zeitler} *JANian* {ch:label#dozenal} *Natakapriya* {ch:label#melakarta} *10th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110110101010` {=ch:110110101010 .ch:Set ch:binary}=`0o6652` {ch:octal} - [417] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlocrian** {label}. Also known as *Diminished Whole-tone* {ch:label#western} *Altered* {ch:label#western} *Altered Scale* {ch:label#western_altered} *Altered Dominant* {ch:label#western_altered} *Locrian 4* {ch:label#western_altered} *Pomeroy* {ch:label#composer} *Ravel* {ch:label#composer} *Dominant Whole-tone Combo* {ch:label#western_mixed} *Ionadian* {ch:label#zeitler} *ALTian* {ch:label#dozenal} 

`100010010110` {=ch:100010010110 .ch:Set ch:binary}=`0o4226` {ch:octal} - [418] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Valaji** {label}. Also known as *Ionaditonic* {ch:label#zeitler} *KISian* {ch:label#dozenal} 

`100010110100` {=ch:100010110100 .ch:Set ch:binary}=`0o4264` {ch:octal} - [419] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Dhavalashri** {label}. Also known as *Aeolacritonic* {ch:label#zeitler} *ELOian* {ch:label#dozenal} 

`100100010110` {=ch:100100010110 .ch:Set ch:binary}=`0o4426` {ch:octal} - [420] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thocritonic** {label}. Also known as *KENian* {ch:label#dozenal} 

`100101101000` {=ch:100101101000 .ch:Set ch:binary}=`0o4550` {ch:octal} - [421] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bocritonic** {label}. Also known as *CEGian* {ch:label#dozenal} 

`101000100101` {=ch:101000100101 .ch:Set ch:binary}=`0o5045` {ch:octal} - [422] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Shubravarni** {label}. Also known as *Aeolythitonic* {ch:label#zeitler} *QESian* {ch:label#dozenal} *Koptitonic* {ch:label#zeitler} 

`101001000101` {=ch:101001000101 .ch:Set ch:binary}=`0o5105` {ch:octal} - [423] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rasranjani** {label}. Also known as *Koptitonic* {ch:label#zeitler} *PUZian* {ch:label#dozenal} *Aeolythitonic* {ch:label#zeitler} 

`101101000100` {=ch:101101000100 .ch:Set ch:binary}=`0o5504` {ch:octal} - [424] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Abhogi** {label}. Also known as *Gythitonic* {ch:label#zeitler} *DIWian* {ch:label#dozenal} 

`101101001000` {=ch:101101001000 .ch:Set ch:binary}=`0o5510` {ch:octal} - [425] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Audav Tukhari** {label}. Also known as *Zythitonic* {ch:label#zeitler} *BUWian* {ch:label#dozenal} 

`110100010010` {=ch:110100010010 .ch:Set ch:binary}=`0o6422` {ch:octal} - [426] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rukmangi** {label}. Also known as *Pagitonic* {ch:label#zeitler} *HAVian* {ch:label#dozenal} 

`110100100010` {=ch:110100100010 .ch:Set ch:binary}=`0o6442` {ch:octal} - [427] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyritonic** {label}. Also known as *GUJian* {ch:label#dozenal} 

`100101011011` {=ch:100101011011 .ch:Set ch:binary}=`0o4533` {ch:octal} - [428] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 4** {label}. Also known as *Phrolian* {ch:label#zeitler} *VUZian* {ch:label#dozenal} *Zoptian* {ch:label#zeitler} 

`100111011010` {=ch:100111011010 .ch:Set ch:binary}=`0o4732` {ch:octal} - [429] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 62** {label}. Also known as *Mela Ragavardhani* {ch:label#carnatic} *Ragavardhani* {ch:label#carnatic} *Raga Cudamani* {ch:label#carnatic} *Aerathian* {ch:label#zeitler} *JAQian* {ch:label#dozenal} *Ragavardhini* {ch:label#melakarta} *32nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101001110110` {=ch:101001110110 .ch:Set ch:binary}=`0o5166` {ch:octal} - [430] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 73** {label}. Also known as *Lonian* {ch:label#zeitler} *KUSian* {ch:label#dozenal} 

`101010011101` {=ch:101010011101 .ch:Set ch:binary}=`0o5235` {ch:octal} - [431] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +4** {label}. Also known as *Darian* {ch:label#zeitler} *SOTian* {ch:label#dozenal} *Epygian* {ch:label#zeitler} 

`101011011100` {=ch:101011011100 .ch:Set ch:binary}=`0o5334` {ch:octal} - [432] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Mararanjani** {label}. Also known as *Raga Keseri* {ch:label#carnatic} *Mararancani* {ch:label#carnatic} *Ionian 67* {ch:label#bedwell} *Major Bebop Heptatonic* {ch:label#jazz} *Ionagian* {ch:label#zeitler} *FUVian* {ch:label#dozenal} *Mararanjani* {ch:label#melakarta} *25th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101010011` {=ch:101101010011 .ch:Set ch:binary}=`0o5523` {ch:octal} - [433] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 6** {label}. Also known as *Mela Varunapriya* {ch:label#carnatic} *Viravasantham* {ch:label#carnatic} *Aeracrian* {ch:label#zeitler} *DEFian* {ch:label#dozenal} *Varunapriya* {ch:label#melakarta} *24th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kagian* {ch:label#zeitler} 

`101101110010` {=ch:101101110010 .ch:Set ch:binary}=`0o5562` {ch:octal} - [434] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian 56** {label}. Also known as *Modified Blues* {ch:label#jazz} *Aeodian* {ch:label#zeitler} *HODian* {ch:label#dozenal} 

`101110010101` {=ch:101110010101 .ch:Set ch:binary}=`0o5625` {ch:octal} - [435] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 4** {label}. Also known as *Epygian* {ch:label#zeitler} *REXian* {ch:label#dozenal} *Darian* {ch:label#zeitler} 

`110010101101` {=ch:110010101101 .ch:Set ch:binary}=`0o6255` {ch:octal} - [436] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +2** {label}. Also known as *Kagian* {ch:label#zeitler} *SEFian* {ch:label#dozenal} *Aeracrian* {ch:label#zeitler} 

`110101001110` {=ch:110101001110 .ch:Set ch:binary}=`0o6516` {ch:octal} - [437] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian +2** {label}. Also known as *Byptian* {ch:label#zeitler} *LEJian* {ch:label#dozenal} 

`110110101001` {=ch:110110101001 .ch:Set ch:binary}=`0o6651` {ch:octal} - [438] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7** {label}. Also known as *Zoptian* {ch:label#zeitler} *ORGian* {ch:label#dozenal} *Phrolian* {ch:label#zeitler} 

`110111001010` {=ch:110111001010 .ch:Set ch:binary}=`0o6712` {ch:octal} - [439] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 5** {label}. Also known as *Kycrian* {ch:label#zeitler} *IFUian* {ch:label#dozenal} 

`111001010110` {=ch:111001010110 .ch:Set ch:binary}=`0o7126` {ch:octal} - [440] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Vanaspati** {label}. Also known as *Vanaspathi* {ch:label#carnatic} *Dorian 23* {ch:label#bedwell} *Zaptian* {ch:label#zeitler} *KIGian* {ch:label#dozenal} *Vanaspati* {ch:label#melakarta} *4th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111011010100` {=ch:111011010100 .ch:Set ch:binary}=`0o7324` {ch:octal} - [441] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 3567** {label}. Also known as *Sarian* {ch:label#zeitler} *ERFian* {ch:label#dozenal} 

`100101100110` {=ch:100101100110 .ch:Set ch:binary}=`0o4546` {ch:octal} - [442] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bocrimic** {label}. Also known as *KATian* {ch:label#dozenal} 

`100101101001` {=ch:100101101001 .ch:Set ch:binary}=`0o4551` {ch:octal} - [443] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zacrimic** {label}. Also known as *OSSian* {ch:label#dozenal} 

`100110010110` {=ch:100110010110 .ch:Set ch:binary}=`0o4626` {ch:octal} - [444] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lorimic** {label}. Also known as *KIXian* {ch:label#dozenal} 

`100110100101` {=ch:100110100101 .ch:Set ch:binary}=`0o4645` {ch:octal} - [445] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolythimic** {label}. Also known as *QOFian* {ch:label#dozenal} *Staptimic* {ch:label#zeitler} 

`101001011001` {=ch:101001011001 .ch:Set ch:binary}=`0o5131` {ch:octal} - [446] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bhinna Pancama** {label}. Also known as *Staptimic* {ch:label#zeitler} *PEYian* {ch:label#dozenal} *Aeolythimic* {ch:label#zeitler} 

`101001100101` {=ch:101001100101 .ch:Set ch:binary}=`0o5145` {ch:octal} - [447] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stydimic** {label}. Also known as *QOMian* {ch:label#dozenal} 

`101100110100` {=ch:101100110100 .ch:Set ch:binary}=`0o5464` {ch:octal} - [448] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vijayanagari** {label}. Also known as *Gythimic* {ch:label#zeitler} *ENTian* {ch:label#dozenal} 

`101101001100` {=ch:101101001100 .ch:Set ch:binary}=`0o5514` {ch:octal} - [449] {ch:chroma/stabilityIndex ^^xsd:integer}. **Larimic** {label}. Also known as *FAPian* {ch:label#dozenal} 

`110010110100` {=ch:110010110100 .ch:Set ch:binary}=`0o6264` {ch:octal} - [450] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionadimic** {label}. Also known as *ELUian* {ch:label#dozenal} 

`110011010010` {=ch:110011010010 .ch:Set ch:binary}=`0o6322` {ch:octal} - [451] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pagimic** {label}. Also known as *SPOian* {ch:label#dozenal} 

`110100101100` {=ch:110100101100 .ch:Set ch:binary}=`0o6454` {ch:octal} - [452] {ch:chroma/stabilityIndex ^^xsd:integer}. **Molimic** {label}. Also known as *FEHian* {ch:label#dozenal} 

`110100110010` {=ch:110100110010 .ch:Set ch:binary}=`0o6462` {ch:octal} - [453] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thacrimic** {label}. Also known as *HIJian* {ch:label#dozenal} 

`100010011010` {=ch:100010011010 .ch:Set ch:binary}=`0o4232` {ch:octal} - [454] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ryphitonic** {label}. Also known as *IDRian* {ch:label#dozenal} 

`100010101100` {=ch:100010101100 .ch:Set ch:binary}=`0o4254` {ch:octal} - [455] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerynitonic** {label}. Also known as *FELian* {ch:label#dozenal} 

`100100010101` {=ch:100100010101 .ch:Set ch:binary}=`0o4425` {ch:octal} - [456] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katagitonic** {label}. Also known as *RALian* {ch:label#dozenal} *Pynitonic* {ch:label#zeitler} 

`100110101000` {=ch:100110101000 .ch:Set ch:binary}=`0o4650` {ch:octal} - [457] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gylitonic** {label}. Also known as *CEWian* {ch:label#dozenal} 

`100110101101` {=ch:100110101101 .ch:Set ch:binary}=`0o4655` {ch:octal} - [458] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian Augmented 2** {label}. Also known as *Aeolian 1* {ch:label#western_altered} *Aeolian Flat* {ch:label#western_altered} *Palian* {ch:label#zeitler} *SEJian* {ch:label#dozenal} *Mydian* {ch:label#zeitler} 

`100110110101` {=ch:100110110101 .ch:Set ch:binary}=`0o4665` {ch:octal} - [459] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian Harmonic** {label}. Also known as *Lydian 2* {ch:label#bedwell} *Mela Kosalam* {ch:label#carnatic} *Raga Kusumakaram* {ch:label#carnatic} *Bycrian* {ch:label#zeitler} *HAPian* {ch:label#dozenal} *Kosalam* {ch:label#melakarta} *71st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aerorian* {ch:label#zeitler} 

`101000100110` {=ch:101000100110 .ch:Set ch:binary}=`0o5046` {ch:octal} - [460] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zanitonic** {label}. Also known as *JUYian* {ch:label#dozenal} 

`101010001001` {=ch:101010001001 .ch:Set ch:binary}=`0o5211` {ch:octal} - [461] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pynitonic** {label}. Also known as *OMPian* {ch:label#dozenal} *Katagitonic* {ch:label#zeitler} 

`101011001000` {=ch:101011001000 .ch:Set ch:binary}=`0o5310` {ch:octal} - [462] {ch:chroma/stabilityIndex ^^xsd:integer}. **Palitonic** {label}. Also known as *BUBian* {ch:label#dozenal} 

`101011001101` {=ch:101011001101 .ch:Set ch:binary}=`0o5315` {ch:octal} - [463] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Augmented** {label}. Also known as *Ionian Augmented* {ch:label#western} *Ionian +* {ch:label#bedwell} *Ionian 5* {ch:label#western_altered} *Phrothian* {ch:label#zeitler} *SAMian* {ch:label#dozenal} *Banian* {ch:label#zeitler} 

`101011011001` {=ch:101011011001 .ch:Set ch:binary}=`0o5331` {ch:octal} - [464] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic Major** {label}. Also known as *Drómos Tabahaniotikó* {ch:label#greek} *Tabahaniotikos* {ch:label#greek} *Mugham Shahnaz* {ch:label#azerbaijan} *Mela Sarasangi* {ch:label#carnatic} *Raga Haripriya* {ch:label#carnatic} *Simhavahini* {ch:label#unknown} *Mischung 2* {ch:label#schenkerian} *Ethiopian* {ch:label#exoticisms} *Aerorian* {ch:label#zeitler} *PEJian* {ch:label#dozenal} *Sarasangi* {ch:label#melakarta} *27th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Bycrian* {ch:label#zeitler} 

`101100100010` {=ch:101100100010 .ch:Set ch:binary}=`0o5442` {ch:octal} - [465] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stothitonic** {label}. Also known as *AMOian* {ch:label#dozenal} 

`101100110101` {=ch:101100110101 .ch:Set ch:binary}=`0o5465` {ch:octal} - [466] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 3** {label}. Also known as *Melodic Minor 4* {ch:label#western_altered} *Dharmavati* {ch:label#melakarta} *59th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Lydian Diminished* {ch:label#western} *Mela Dharmavati* {ch:label#carnatic} *Raga Arunajualita* {ch:label#carnatic} *Dumyaraga* {ch:label#unknown} *Madhuvanti* {ch:label#unknown} *Ambika* {ch:label#unknown} *Banian* {ch:label#zeitler} *RIBian* {ch:label#dozenal} *Phrothian* {ch:label#zeitler} 

`101100110110` {=ch:101100110110 .ch:Set ch:binary}=`0o5466` {ch:octal} - [467] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 4** {label}. Also known as *Raga Desisimharavam* {ch:label#carnatic} *Mela Hemavati* {ch:label#carnatic} *Tunisian* {ch:label#unknown} *Souzinak Minor* {ch:label#unknown} *Peiraiotikos Minor* {ch:label#unknown} *Nigriz* {ch:label#unknown} *Pimenikos* {ch:label#unknown} *Kaffa* {ch:label#unknown} *Gnossiennes* {ch:label#unknown} *Ukranian Dorian* {ch:label#exoticisms} *Romanian Scale* {ch:label#exoticisms} *Rumanian Minor* {ch:label#exoticisms} *Ukrainian Minor* {ch:label#exoticisms} *Misheberekh* {ch:label#jewish} *Drómos Nikríz* {ch:label#greek} *Drómos Poimenikó* {ch:label#greek} *Altered Dorian* {ch:label#western} *Katycrian* {ch:label#zeitler} *PROian* {ch:label#dozenal} *Hemavati* {ch:label#melakarta} *58th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101011001` {=ch:101101011001 .ch:Set ch:binary}=`0o5531` {ch:octal} - [468] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic Minor** {label}. Also known as *Kiravani* {ch:label#carnatic} *Mela Kiravani* {ch:label#carnatic} *Raga Kiranavali* {ch:label#carnatic} *Mischung 4* {ch:label#schenkerian} *Pilu That* {ch:label#hindustani} *Kirvani* {ch:label#unknown} *Kalyana Vasantha* {ch:label#unknown} *Deshi(3)* {ch:label#unknown} *Sultani Yakah* {ch:label#unknown} *Zhalibny Minor* {ch:label#unknown} *Armoniko minore* {ch:label#unknown} *Mohammedan* {ch:label#unknown} *Mydian* {ch:label#zeitler} *HARian* {ch:label#dozenal} *Keeravani* {ch:label#melakarta} *21st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Palian* {ch:label#zeitler} 

`101101100110` {=ch:101101100110 .ch:Set ch:binary}=`0o5546` {ch:octal} - [469] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 5** {label}. Also known as *Locrian Natural 2 6* {ch:label#western_altered} *Blues Heptatonic* {ch:label#jazz} *Kiourdi Ascending* {ch:label#greek} *Drómos Kartzigár* {ch:label#greek} *Kartzihiar* {ch:label#unknown} *Katagian* {ch:label#zeitler} *KEWian* {ch:label#dozenal} 

`110010001010` {=ch:110010001010 .ch:Set ch:binary}=`0o6212` {ch:octal} - [470] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerophitonic** {label}. Also known as *HUBian* {ch:label#dozenal} 

`110011010110` {=ch:110011010110 .ch:Set ch:binary}=`0o6326` {ch:octal} - [471] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 2** {label}. Also known as *Harmonic Minor Inverse* {ch:label#western} *Mixolydian 2* {ch:label#western_altered} *Mela Cakravaka* {ch:label#carnatic} *Mela Chakravakam* {ch:label#carnatic} *Raga Ahir Bhairav* {ch:label#carnatic} *Bindumalini* {ch:label#unknown} *Vegavahini* {ch:label#unknown} *Zanjaran* {ch:label#arabic} *Mugham Humayun* {ch:label#azerbaijan} *Aeronian* {ch:label#zeitler} *KONian* {ch:label#dozenal} *Chakravakam* {ch:label#melakarta} *16th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110011011010` {=ch:110011011010 .ch:Set ch:binary}=`0o6332` {ch:octal} - [472] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian Dominant** {label}. Also known as *Phrygian Major* {ch:label#western} *Harmonic Major Inverse* {ch:label#western} *Dorian Flamenco* {ch:label#western} *Dromos Hitzaz* {ch:label#greek} *Hijaz* {ch:label#greek} *Spanish Romani* {ch:label#exoticisms} *Dorico Flamenco* {ch:label#exoticisms} *Altered Hungarian* {ch:label#exoticisms} *Mela Vakulabharanam* {ch:label#carnatic} *Raga Jogiya* {ch:label#carnatic} *Ahiri* {ch:label#unknown} *Zilof* {ch:label#unknown} *Humayun* {ch:label#unknown} *Vativasantabhairavi* {ch:label#hindustani} *Camel Scale* {ch:label#arabic} *Dastgāh-e Māhur* {ch:label#iranian} *Freygish* {ch:label#jewish} *Mixolydian 9 13* {ch:label#western_altered} *Mixolydian 2 6* {ch:label#western_altered} *Ionalian* {ch:label#zeitler} *ESPian* {ch:label#dozenal} *Vakulabharanam* {ch:label#melakarta} *14th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110101000100` {=ch:110101000100 .ch:Set ch:binary}=`0o6504` {ch:octal} - [473] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolycritonic** {label}. Also known as *DIVian* {ch:label#dozenal} 

`110101100110` {=ch:110101100110 .ch:Set ch:binary}=`0o6546` {ch:octal} - [474] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 6** {label}. Also known as *Thyptian* {ch:label#zeitler} *KAVian* {ch:label#dozenal} 

`110101101100` {=ch:110101101100 .ch:Set ch:binary}=`0o6554` {ch:octal} - [475] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 7** {label}. Also known as *Locrian Double-flat 7* {ch:label#western_altered} *Diminished Blues 9* {ch:label#jazz} *Stothian* {ch:label#zeitler} *FIBian* {ch:label#dozenal} 

`110110011010` {=ch:110110011010 .ch:Set ch:binary}=`0o6632` {ch:octal} - [476] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian 4** {label}. Also known as *Gummy Bear Scale* {ch:label#12tone} *Phronian* {ch:label#zeitler} *IBLian* {ch:label#dozenal} 

`110110101100` {=ch:110110101100 .ch:Set ch:binary}=`0o6654` {ch:octal} - [477] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7** {label}. Also known as *Ultralocrian* {ch:label#western} *Superlocrian Diminished* {ch:label#western} *Superlocrian Double-flat* {ch:label#western} *Diminished Locrian* {ch:label#western} *Mixolydian 1* {ch:label#western_altered} *Pathian* {ch:label#zeitler} *FIRian* {ch:label#dozenal} 

`100011001101` {=ch:100011001101 .ch:Set ch:binary}=`0o4315` {ch:octal} - [478] {ch:chroma/stabilityIndex ^^xsd:integer}. **Solimic** {label}. Also known as *SAKian* {ch:label#dozenal} *Logimic* {ch:label#zeitler} 

`100011011001` {=ch:100011011001 .ch:Set ch:binary}=`0o4331` {ch:octal} - [479] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Paraju** {label}. Also known as *Raga Paraz* {ch:label#carnatic} *Raga Pharas* {ch:label#carnatic} *Ramamanohari* {ch:label#unknown} *Sindhu Ramakriya* {ch:label#unknown} *Kamalamanohari* {ch:label#unknown} *Laptimic* {ch:label#zeitler} *PEGian* {ch:label#dozenal} *Ionophimic* {ch:label#zeitler} 

`100100110011` {=ch:100100110011 .ch:Set ch:binary}=`0o4463` {ch:octal} - [480] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Jivantini** {label}. Also known as *Gaurikriya* {ch:label#carnatic} *Ionodimic* {ch:label#zeitler} *UMUian* {ch:label#dozenal} *Katycrimic* {ch:label#zeitler} 

`100100111001` {=ch:100100111001 .ch:Set ch:binary}=`0o4471` {ch:octal} - [481] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mydimic** {label}. Also known as *PIVian* {ch:label#dozenal} *Docrimic* {ch:label#zeitler} 

`100110001101` {=ch:100110001101 .ch:Set ch:binary}=`0o4615` {ch:octal} - [482] {ch:chroma/stabilityIndex ^^xsd:integer}. **African Pentatonic 3** {label}. Also known as *Sothimic* {ch:label#zeitler} *RUWian* {ch:label#dozenal} *Zadimic* {ch:label#zeitler} 

`100110010011` {=ch:100110010011 .ch:Set ch:binary}=`0o4623` {ch:octal} - [483] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionalimic** {label}. Also known as *ULFian* {ch:label#dozenal} *Aerynimic* {ch:label#zeitler} 

`100110011100` {=ch:100110011100 .ch:Set ch:binary}=`0o4634` {ch:octal} - [484] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bogimic** {label}. Also known as *FODian* {ch:label#dozenal} 

`100110110001` {=ch:100110110001 .ch:Set ch:binary}=`0o4661` {ch:octal} - [485] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rasamanjari** {label}. Also known as *Ionophimic* {ch:label#zeitler} *NUMian* {ch:label#dozenal} *Laptimic* {ch:label#zeitler} 

`100111001001` {=ch:100111001001 .ch:Set ch:binary}=`0o4711` {ch:octal} - [486] {ch:chroma/stabilityIndex ^^xsd:integer}. **Docrimic** {label}. Also known as *OLOian* {ch:label#dozenal} *Mydimic* {ch:label#zeitler} 

`100111001100` {=ch:100111001100 .ch:Set ch:binary}=`0o4714` {ch:octal} - [487] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyptimic** {label}. Also known as *FEWian* {ch:label#dozenal} 

`101100011001` {=ch:101100011001 .ch:Set ch:binary}=`0o5431` {ch:octal} - [488] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zadimic** {label}. Also known as *PAKian* {ch:label#dozenal} *Sothimic* {ch:label#zeitler} 

`101100110001` {=ch:101100110001 .ch:Set ch:binary}=`0o5461` {ch:octal} - [489] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Amarasenapriya** {label}. Also known as *Logimic* {ch:label#zeitler} *NOFian* {ch:label#dozenal} *Solimic* {ch:label#zeitler} 

`110001100110` {=ch:110001100110 .ch:Set ch:binary}=`0o6146` {ch:octal} - [490] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sygimic** {label}. Also known as *KAQian* {ch:label#dozenal} 

`110001101100` {=ch:110001101100 .ch:Set ch:binary}=`0o6154` {ch:octal} - [491] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrocrimic** {label}. Also known as *FIWian* {ch:label#dozenal} 

`110010011001` {=ch:110010011001 .ch:Set ch:binary}=`0o6231` {ch:octal} - [492] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bauli** {label}. Also known as *Aerynimic* {ch:label#zeitler} *PANian* {ch:label#dozenal} *Ionalimic* {ch:label#zeitler} 

`110010011100` {=ch:110010011100 .ch:Set ch:binary}=`0o6234` {ch:octal} - [493] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kalagada** {label}. Also known as *Raga Kalgada* {ch:label#carnatic} *Loptimic* {ch:label#zeitler} *FOZian* {ch:label#dozenal} 

`110011000110` {=ch:110011000110 .ch:Set ch:binary}=`0o6306` {ch:octal} - [494] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rudra Pancama** {label}. Also known as *Lalimic* {ch:label#zeitler} *JUNian* {ch:label#dozenal} 

`110011001001` {=ch:110011001001 .ch:Set ch:binary}=`0o6311` {ch:octal} - [495] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Lalita** {label}. Also known as *Sohini* {ch:label#unknown} *Hamsanandi* {ch:label#unknown} *Lalit Bhairav* {ch:label#hindustani} *Katycrimic* {ch:label#zeitler} *ORFian* {ch:label#dozenal} *Ionodimic* {ch:label#zeitler} 

`110011011000` {=ch:110011011000 .ch:Set ch:binary}=`0o6330` {ch:octal} - [496] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Purna Pancama** {label}. Also known as *Malahari* {ch:label#carnatic} *Geyahejjajji* {ch:label#carnatic} *Kannadabangala* {ch:label#carnatic} *Ionolimic* {ch:label#zeitler} *COZian* {ch:label#dozenal} 

`110011100100` {=ch:110011100100 .ch:Set ch:binary}=`0o6344` {ch:octal} - [497] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mogimic** {label}. Also known as *DUNian* {ch:label#dozenal} 

`110110001100` {=ch:110110001100 .ch:Set ch:binary}=`0o6614` {ch:octal} - [498] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeologimic** {label}. Also known as *FADian* {ch:label#dozenal} 

`110110011000` {=ch:110110011000 .ch:Set ch:binary}=`0o6630` {ch:octal} - [499] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lygimic** {label}. Also known as *CILian* {ch:label#dozenal} 

`111001001100` {=ch:111001001100 .ch:Set ch:binary}=`0o7114` {ch:octal} - [500] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Suddha Mukhari** {label}. Also known as *Epadimic* {ch:label#zeitler} *FALian* {ch:label#dozenal} 

`111001100100` {=ch:111001100100 .ch:Set ch:binary}=`0o7144` {ch:octal} - [501] {ch:chroma/stabilityIndex ^^xsd:integer}. **Schoenberg Hexachord** {label}. Also known as *Phrothimic* {ch:label#zeitler} *SKUian* {ch:label#dozenal} 

`100100100101` {=ch:100100100101 .ch:Set ch:binary}=`0o4445` {ch:octal} - [502] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bartók Beta Chord** {label}. Also known as *Mixitonic* {ch:label#zeitler} *QIVian* {ch:label#dozenal} *Myditonic* {ch:label#zeitler} 

`100100100110` {=ch:100100100110 .ch:Set ch:binary}=`0o4446` {ch:octal} - [503] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyritonic** {label}. Also known as *JUBian* {ch:label#dozenal} 

`100100101100` {=ch:100100101100 .ch:Set ch:binary}=`0o4454` {ch:octal} - [504] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrothitonic** {label}. Also known as *FEGian* {ch:label#dozenal} 

`100100110100` {=ch:100100110100 .ch:Set ch:binary}=`0o4464` {ch:octal} - [505] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thoptitonic** {label}. Also known as *ESRian* {ch:label#dozenal} 

`100101100100` {=ch:100101100100 .ch:Set ch:binary}=`0o4544` {ch:octal} - [506] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katycritonic** {label}. Also known as *DUHian* {ch:label#dozenal} 

`100110100100` {=ch:100110100100 .ch:Set ch:binary}=`0o4644` {ch:octal} - [507] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bycritonic** {label}. Also known as *DOXian* {ch:label#dozenal} 

`101001001001` {=ch:101001001001 .ch:Set ch:binary}=`0o5111` {ch:octal} - [508] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Priyadharshini** {label}. Also known as *Myditonic* {ch:label#zeitler} *ONBian* {ch:label#dozenal} *Mixitonic* {ch:label#zeitler} 

`101100100100` {=ch:101100100100 .ch:Set ch:binary}=`0o5444` {ch:octal} - [509] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionalitonic** {label}. Also known as *DOQian* {ch:label#dozenal} 

`110010010010` {=ch:110010010010 .ch:Set ch:binary}=`0o6222` {ch:octal} - [510] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Manaranjani I** {label}. Also known as *Loptitonic* {ch:label#zeitler} *HEZian* {ch:label#dozenal} 

`110100100100` {=ch:110100100100 .ch:Set ch:binary}=`0o6444` {ch:octal} - [511] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pathitonic** {label}. Also known as *DOPian* {ch:label#dozenal} 

`100110011011` {=ch:100110011011 .ch:Set ch:binary}=`0o4633` {ch:octal} - [512] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +264** {label}. Also known as *Katathian* {ch:label#zeitler} *VUQian* {ch:label#dozenal} *Ionocrian* {ch:label#zeitler} 

`100110011101` {=ch:100110011101 .ch:Set ch:binary}=`0o4635` {ch:octal} - [513] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +24** {label}. Also known as *Tholian* {ch:label#zeitler} *SOWian* {ch:label#dozenal} *Sagian* {ch:label#zeitler} 

`100110111001` {=ch:100110111001 .ch:Set ch:binary}=`0o4671` {ch:octal} - [514] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Dhatuvardhani** {label}. Also known as *Raga Dhauta Pancama* {ch:label#carnatic} *Lydian 26* {ch:label#bedwell} *Devarashtra* {ch:label#unknown} *Barian* {ch:label#zeitler} *PIFian* {ch:label#dozenal} *Dhatuvardani* {ch:label#melakarta} *69th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Syrian* {ch:label#zeitler} 

`100111011001` {=ch:100111011001 .ch:Set ch:binary}=`0o4731` {ch:octal} - [515] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 26** {label}. Also known as *Mela Gangeyabhusani* {ch:label#carnatic} *Gangeyabusani* {ch:label#carnatic} *Raga Gangatarangini* {ch:label#carnatic} *Drómos Segáh* {ch:label#western} *Sengiach* {ch:label#greek} *Sengah* {ch:label#greek} *Romani Hexatonic Inverse* {ch:label#exoticisms} *Syrian* {ch:label#zeitler} *PELian* {ch:label#dozenal} *Gangeyabhushani* {ch:label#melakarta} *33rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Barian* {ch:label#zeitler} 

`101100110011` {=ch:101100110011 .ch:Set ch:binary}=`0o5463` {ch:octal} - [516] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 36** {label}. Also known as *Mela Nitimati* {ch:label#carnatic} *Raga Nisada* {ch:label#carnatic} *Kaikavasi* {ch:label#carnatic} *Nithimathi* {ch:label#carnatic} *Howaboot Scale* {ch:label#western} *Zycrian* {ch:label#zeitler} *USPian* {ch:label#dozenal} *Neetimati* {ch:label#melakarta} *60th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Socrian* {ch:label#zeitler} 

`101110011001` {=ch:101110011001 .ch:Set ch:binary}=`0o5631` {ch:octal} - [517] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic minor 4** {label}. Also known as *Sagian* {ch:label#zeitler} *PATian* {ch:label#dozenal} *Tholian* {ch:label#zeitler} 

`110011001101` {=ch:110011001101 .ch:Set ch:binary}=`0o6315` {ch:octal} - [518] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +2** {label}. Also known as *Major Romani* {ch:label#western} *Socrian* {ch:label#zeitler} *SALian* {ch:label#dozenal} *Zycrian* {ch:label#zeitler} 

`110011001110` {=ch:110011001110 .ch:Set ch:binary}=`0o6316` {ch:octal} - [519] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +2** {label}. Also known as *Ionygian* {ch:label#zeitler} *LENian* {ch:label#dozenal} 

`110011011100` {=ch:110011011100 .ch:Set ch:binary}=`0o6334` {ch:octal} - [520] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Gayakapriya** {label}. Also known as *Raga Kalakanti* {ch:label#carnatic} *Phrygian Maj7* {ch:label#bedwell} *Romani Hexatonic* {ch:label#exoticisms} *Heptatonic Romani* {ch:label#western} *Modian* {ch:label#zeitler} *FUTian* {ch:label#dozenal} *Gayakapriya* {ch:label#melakarta} *13th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110011101100` {=ch:110011101100 .ch:Set ch:binary}=`0o6354` {ch:octal} - [521] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 37** {label}. Also known as *Ralian* {ch:label#zeitler} *UDRian* {ch:label#dozenal} 

`110110011001` {=ch:110110011001 .ch:Set ch:binary}=`0o6631` {ch:octal} - [522] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Minor 4** {label}. Also known as *Ionocrian* {ch:label#zeitler} *PASian* {ch:label#dozenal} *Katathian* {ch:label#zeitler} 

`110111001100` {=ch:110111001100 .ch:Set ch:binary}=`0o6714` {ch:octal} - [523] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 57** {label}. Also known as *Mixolocrian* {ch:label#zeitler} *FEXian* {ch:label#dozenal} 

`111001100110` {=ch:111001100110 .ch:Set ch:binary}=`0o7146` {ch:octal} - [524] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 63** {label}. Also known as *Aeolothian* {ch:label#zeitler} *KASian* {ch:label#dozenal} 

`111011001100` {=ch:111011001100 .ch:Set ch:binary}=`0o7314` {ch:octal} - [525] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 357** {label}. Also known as *Stodian* {ch:label#zeitler} *FAVian* {ch:label#dozenal} 

`100010001101` {=ch:100010001101 .ch:Set ch:binary}=`0o4215` {ch:octal} - [526] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dolitonic** {label}. Also known as *RURian* {ch:label#dozenal} *Zagitonic* {ch:label#zeitler} 

`100010011100` {=ch:100010011100 .ch:Set ch:binary}=`0o4234` {ch:octal} - [527] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolyritonic** {label}. Also known as *FOYian* {ch:label#dozenal} 

`100010101101` {=ch:100010101101 .ch:Set ch:binary}=`0o4255` {ch:octal} - [528] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rycrimic** {label}. Also known as *SEDian* {ch:label#dozenal} *Poptimic* {ch:label#zeitler} 

`100011011000` {=ch:100011011000 .ch:Set ch:binary}=`0o4330` {ch:octal} - [529] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Zilaf** {label}. Also known as *Poritonic* {ch:label#zeitler} *COYian* {ch:label#dozenal} 

`100011011010` {=ch:100011011010 .ch:Set ch:binary}=`0o4332` {ch:octal} - [530] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kamalamanohari** {label}. Also known as *Modimic* {ch:label#zeitler} *JALian* {ch:label#dozenal} 

`100100010011` {=ch:100100010011 .ch:Set ch:binary}=`0o4423` {ch:octal} - [531] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeraphitonic** {label}. Also known as *UCUian* {ch:label#dozenal} *Doptitonic* {ch:label#zeitler} 

`100100101011` {=ch:100100101011 .ch:Set ch:binary}=`0o4453` {ch:octal} - [532] {ch:chroma/stabilityIndex ^^xsd:integer}. **Palimic** {label}. Also known as *VISian* {ch:label#dozenal} *Thothimic* {ch:label#zeitler} 

`100100111010` {=ch:100100111010 .ch:Set ch:binary}=`0o4472` {ch:octal} - [533] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zagimic** {label}. Also known as *JEZian* {ch:label#dozenal} 

`100101011100` {=ch:100101011100 .ch:Set ch:binary}=`0o4534` {ch:octal} - [534] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stothimic** {label}. Also known as *SPUian* {ch:label#dozenal} 

`100111001000` {=ch:100111001000 .ch:Set ch:binary}=`0o4710` {ch:octal} - [535] {ch:chroma/stabilityIndex ^^xsd:integer}. **Goritonic** {label}. Also known as *CACian* {ch:label#dozenal} 

`100111010100` {=ch:100111010100 .ch:Set ch:binary}=`0o4724` {ch:octal} - [536] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lagimic** {label}. Also known as *EGOian* {ch:label#dozenal} 

`101000110110` {=ch:101000110110 .ch:Set ch:binary}=`0o5066` {ch:octal} - [537] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sarasvati** {label}. Also known as *Socrimic* {ch:label#zeitler} *KOYian* {ch:label#dozenal} 

`101001001110` {=ch:101001001110 .ch:Set ch:binary}=`0o5116` {ch:octal} - [538] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pathimic** {label}. Also known as *LEFian* {ch:label#dozenal} 

`101010001101` {=ch:101010001101 .ch:Set ch:binary}=`0o5215` {ch:octal} - [539] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aelothimic** {label}. Also known as *RUTian* {ch:label#dozenal} *Epythimic* {ch:label#zeitler} 

`101010010011` {=ch:101010010011 .ch:Set ch:binary}=`0o5223` {ch:octal} - [540] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bycrimic** {label}. Also known as *UMSian* {ch:label#dozenal} *Banimic* {ch:label#zeitler} 

`101011011000` {=ch:101011011000 .ch:Set ch:binary}=`0o5330` {ch:octal} - [541] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ronimic** {label}. Also known as *COBian* {ch:label#dozenal} 

`101011100100` {=ch:101011100100 .ch:Set ch:binary}=`0o5344` {ch:octal} - [542] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeronimic** {label}. Also known as *DUPian* {ch:label#dozenal} 

`101100010001` {=ch:101100010001 .ch:Set ch:binary}=`0o5421` {ch:octal} - [543] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zagitonic** {label}. Also known as *NIRian* {ch:label#dozenal} *Dolitonic* {ch:label#zeitler} 

`101100010101` {=ch:101100010101 .ch:Set ch:binary}=`0o5425` {ch:octal} - [544] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hawaiian** {label}. Also known as *Epythimic* {ch:label#zeitler} *RANian* {ch:label#dozenal} *Aelothimic* {ch:label#zeitler} 

`101101010001` {=ch:101101010001 .ch:Set ch:binary}=`0o5521` {ch:octal} - [545] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sindhura Kafi** {label}. Also known as *Poptimic* {ch:label#zeitler} *GROian* {ch:label#dozenal} *Rycrimic* {ch:label#zeitler} 

`101101100010` {=ch:101101100010 .ch:Set ch:binary}=`0o5542` {ch:octal} - [546] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stycrimic** {label}. Also known as *HACian* {ch:label#dozenal} 

`101110010010` {=ch:101110010010 .ch:Set ch:binary}=`0o5622` {ch:octal} - [547] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katagimic** {label}. Also known as *HEGian* {ch:label#dozenal} 

`110001000110` {=ch:110001000110 .ch:Set ch:binary}=`0o6106` {ch:octal} - [548] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lagitonic** {label}. Also known as *JODian* {ch:label#dozenal} 

`110001010110` {=ch:110001010110 .ch:Set ch:binary}=`0o6126` {ch:octal} - [549] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Rasavali** {label}. Also known as *Kaptimic* {ch:label#zeitler} *KIDian* {ch:label#dozenal} 

`110010001001` {=ch:110010001001 .ch:Set ch:binary}=`0o6211` {ch:octal} - [550] {ch:chroma/stabilityIndex ^^xsd:integer}. **Doptitonic** {label}. Also known as *OSTian* {ch:label#dozenal} *Aeraphitonic* {ch:label#zeitler} 

`110010010101` {=ch:110010010101 .ch:Set ch:binary}=`0o6225` {ch:octal} - [551] {ch:chroma/stabilityIndex ^^xsd:integer}. **Banimic** {label}. Also known as *RARian* {ch:label#dozenal} *Bycrimic* {ch:label#zeitler} 

`110101000110` {=ch:110101000110 .ch:Set ch:binary}=`0o6506` {ch:octal} - [552] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sagimic** {label}. Also known as *JUJian* {ch:label#dozenal} 

`110101001001` {=ch:110101001001 .ch:Set ch:binary}=`0o6511` {ch:octal} - [553] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Viyogavarali** {label}. Also known as *Thothimic* {ch:label#zeitler} *OHOian* {ch:label#dozenal} *Palimic* {ch:label#zeitler} 

`110110001000` {=ch:110110001000 .ch:Set ch:binary}=`0o6610` {ch:octal} - [554] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerylitonic** {label}. Also known as *BULian* {ch:label#dozenal} 

`110110001010` {=ch:110110001010 .ch:Set ch:binary}=`0o6612` {ch:octal} - [555] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katorimic** {label}. Also known as *IBOian* {ch:label#dozenal} 

`110110101000` {=ch:110110101000 .ch:Set ch:binary}=`0o6650` {ch:octal} - [556] {ch:chroma/stabilityIndex ^^xsd:integer}. **Barimic** {label}. Also known as *CEXian* {ch:label#dozenal} 

`111001000100` {=ch:111001000100 .ch:Set ch:binary}=`0o7104` {ch:octal} - [557] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoloditonic** {label}. Also known as *ULVian* {ch:label#dozenal} 

`111001001010` {=ch:111001001010 .ch:Set ch:binary}=`0o7112` {ch:octal} - [558] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phronimic** {label}. Also known as *ICUian* {ch:label#dozenal} 

`111010100100` {=ch:111010100100 .ch:Set ch:binary}=`0o7244` {ch:octal} - [559] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyrimic** {label}. Also known as *OGRian* {ch:label#dozenal} 

`100101101011` {=ch:100101101011 .ch:Set ch:binary}=`0o4553` {ch:octal} - [560] {ch:chroma/stabilityIndex ^^xsd:integer}. **Super Lydian Augmented** {label}. Also known as *Thonian* {ch:label#zeitler} *VOMian* {ch:label#dozenal} *Aeolorian* {ch:label#zeitler} 

`100111010110` {=ch:100111010110 .ch:Set ch:binary}=`0o4726` {ch:octal} - [561] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 2** {label}. Also known as *Mela Vagadhisvari* {ch:label#carnatic} *Vagadhishvari* {ch:label#carnatic} *Raga Bhogachayanata* {ch:label#carnatic} *Mixolydian 2* {ch:label#western_altered} *Nandkauns* {ch:label#unknown} *Ganavaridhi* {ch:label#unknown} *Chayanata* {ch:label#unknown} *Bluesy Rock 'n Roll* {ch:label#jazz} *Ionycrian* {ch:label#zeitler} *KORian* {ch:label#dozenal} *Vagadheeswari* {ch:label#melakarta} *34th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101001110101` {=ch:101001110101 .ch:Set ch:binary}=`0o5165` {ch:octal} - [562] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 3** {label}. Also known as *Zolian* {ch:label#zeitler} *ROQian* {ch:label#dozenal} *Thodian* {ch:label#zeitler} 

`101011010011` {=ch:101011010011 .ch:Set ch:binary}=`0o5323` {ch:octal} - [563] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Naganandini** {label}. Also known as *Raga Nagabharanam* {ch:label#carnatic} *Naganandhini* {ch:label#carnatic} *Ionian 6* {ch:label#bedwell} *Gonian* {ch:label#zeitler} *UCHian* {ch:label#dozenal} *Naganandini* {ch:label#melakarta} *30th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Garian* {ch:label#zeitler} 

`101011100101` {=ch:101011100101 .ch:Set ch:binary}=`0o5345` {ch:octal} - [564] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 5** {label}. Also known as *Thodian* {ch:label#zeitler} *QUWian* {ch:label#dozenal} *Zolian* {ch:label#zeitler} 

`101101001110` {=ch:101101001110 .ch:Set ch:binary}=`0o5516` {ch:octal} - [565] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian +** {label}. Also known as *Dalian* {ch:label#zeitler} *LEKian* {ch:label#dozenal} 

`101101011100` {=ch:101101011100 .ch:Set ch:binary}=`0o5534` {ch:octal} - [566] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian 7** {label}. Also known as *Mela Jhankaradhvani* {ch:label#carnatic} *Jankaradhvani* {ch:label#carnatic} *Raga Jhankara Bhramavi* {ch:label#carnatic} *Phrorian* {ch:label#zeitler} *FUQian* {ch:label#dozenal} *19th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Jhankaradhwani* {ch:label#melakarta} 

`101110010110` {=ch:101110010110 .ch:Set ch:binary}=`0o5626` {ch:octal} - [567] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 4** {label}. Also known as *Dogian* {ch:label#zeitler} *KIZian* {ch:label#dozenal} 

`110010110101` {=ch:110010110101 .ch:Set ch:binary}=`0o6265` {ch:octal} - [568] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 2** {label}. Also known as *Marva That* {ch:label#hindustani} *That Marva* {ch:label#hindustani} *Marva Theta* {ch:label#hindustani} *Drómos Houzám Minór* {ch:label#greek} *Mela Gamanasrama* {ch:label#carnatic} *Raga Partiravam* {ch:label#carnatic} *Puriya* {ch:label#unknown} *Puriya Kalyan* {ch:label#unknown} *Purvikalyani* {ch:label#unknown} *Sohani* {ch:label#unknown} *Bairari* {ch:label#unknown} *Harsh-intense Major* {ch:label#unknown} *Peiraiotikos* {ch:label#unknown} *Garian* {ch:label#zeitler} *RIFian* {ch:label#dozenal} *Gamanashrama* {ch:label#melakarta} *53rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Gonian* {ch:label#zeitler} 

`110100111010` {=ch:110100111010 .ch:Set ch:binary}=`0o6472` {ch:octal} - [569] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian 4** {label}. Also known as *Mela Bhavapriya* {ch:label#carnatic} *Raga Bhāvani* {ch:label#carnatic} *Kalamurti* {ch:label#unknown} *Neveseri Ascending* {ch:label#unknown} *Dygian* {ch:label#zeitler} *JEBian* {ch:label#dozenal} *Bhavapriya* {ch:label#melakarta} *44th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110101101001` {=ch:110101101001 .ch:Set ch:binary}=`0o6551` {ch:octal} - [570] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 7** {label}. Also known as *Aeolorian* {ch:label#zeitler} *OSOian* {ch:label#dozenal} *Thonian* {ch:label#zeitler} 

`110101110010` {=ch:110101110010 .ch:Set ch:binary}=`0o6562` {ch:octal} - [571] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 6** {label}. Also known as *Stadian* {ch:label#zeitler} *HOCian* {ch:label#dozenal} 

`111001011010` {=ch:111001011010 .ch:Set ch:binary}=`0o7132` {ch:octal} - [572] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Ratnangi** {label}. Also known as *Rathnangi* {ch:label#carnatic} *Phrygian 3* {ch:label#bedwell} *Mixopyrian* {ch:label#zeitler} *JAFian* {ch:label#dozenal} *Ratnangi* {ch:label#melakarta} *2nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111010110100` {=ch:111010110100 .ch:Set ch:binary}=`0o7264` {ch:octal} - [573] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 367** {label}. Also known as *Phradian* {ch:label#zeitler} *ELTian* {ch:label#dozenal} 

`100110101011` {=ch:100110101011 .ch:Set ch:binary}=`0o4653` {ch:octal} - [574] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +26** {label}. Also known as *Golian* {ch:label#zeitler} *VICian* {ch:label#dozenal} *Aerylian* {ch:label#zeitler} 

`100111010101` {=ch:100111010101 .ch:Set ch:binary}=`0o4725` {ch:octal} - [575] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2** {label}. Also known as *Mela Sulini* {ch:label#carnatic} *Raga Sailadesakshi* {ch:label#carnatic} *Raga Trishuli* {ch:label#carnatic} *Chulini* {ch:label#carnatic} *Houzam* {ch:label#unknown} *Drómos Houzám Matzór* {ch:label#greek} *Dolian* {ch:label#zeitler} *OPRian* {ch:label#dozenal} *Shulini* {ch:label#melakarta} *35th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Major 2* {ch:label#western} *Ryphian* {ch:label#zeitler} 

`101010110011` {=ch:101010110011 .ch:Set ch:binary}=`0o5263` {ch:octal} - [576] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian #6** {label}. Also known as *Mela Citrambari* {ch:label#carnatic} *Raga Chaturangini* {ch:label#carnatic} *Lydian 6* {ch:label#bedwell} *Zagian* {ch:label#zeitler} *UNKian* {ch:label#dozenal} *Chitrambari* {ch:label#melakarta} *66th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zanian* {ch:label#zeitler} 

`101010111001` {=ch:101010111001 .ch:Set ch:binary}=`0o5271` {ch:octal} - [577] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harm. Major 4** {label}. Also known as *Harmonic Major 4* {ch:label#bedwell} *Harmonic Lydian* {ch:label#western} *Mela Latangi* {ch:label#carnatic} *Raga Gitapriya* {ch:label#carnatic} *Hamsalata* {ch:label#carnatic} *Lathangi* {ch:label#carnatic} *Ryphian* {ch:label#zeitler} *PICian* {ch:label#dozenal} *Latangi* {ch:label#melakarta} *63rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Dolian* {ch:label#zeitler} 

`101011001110` {=ch:101011001110 .ch:Set ch:binary}=`0o5316` {ch:octal} - [578] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydian Augmented** {label}. Also known as *Dominant +* {ch:label#bedwell} *Lagian* {ch:label#zeitler} *LEPian* {ch:label#dozenal} 

`101011100110` {=ch:101011100110 .ch:Set ch:binary}=`0o5346` {ch:octal} - [579] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 5** {label}. Also known as *Minor Romani Inverse* {ch:label#exoticisms} *Gylian* {ch:label#zeitler} *KEBian* {ch:label#dozenal} 

`101100111010` {=ch:101100111010 .ch:Set ch:binary}=`0o5472` {ch:octal} - [580] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolian 4** {label}. Also known as *Minor Romani* {ch:label#exoticisms} *Romani Scale* {ch:label#exoticisms} *Mela Sanmukhapriya* {ch:label#carnatic} *Raga Camara* {ch:label#carnatic} *Chinthamani* {ch:label#unknown} *Tyrian* {ch:label#zeitler} *JECian* {ch:label#dozenal} *Shanmukhapriya* {ch:label#melakarta} *56th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101110011010` {=ch:101110011010 .ch:Set ch:binary}=`0o5632` {ch:octal} - [581] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sabach ascending** {label}. Also known as *Drómos Sabáh* {ch:label#greek} *Aeolian 4* {ch:label#bedwell} *Aeolycrian* {ch:label#zeitler} *IFRian* {ch:label#dozenal} 

`110011010101` {=ch:110011010101 .ch:Set ch:binary}=`0o6325` {ch:octal} - [582] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2** {label}. Also known as *Mela Suryakanta* {ch:label#carnatic} *Churyakantam* {ch:label#carnatic} *Mela Suryakantam* {ch:label#carnatic} *Raga Supradhipam* {ch:label#carnatic} *Mugham Caharkah 2* {ch:label#azerbaijan} *Bhairubahar That* {ch:label#hindustani} *Sowrashtram* {ch:label#unknown} *Jaganmohini* {ch:label#unknown} *Major-Melodic Phrygian* {ch:label#western} *Hungarian Romani Inverse* {ch:label#exoticisms} *Zanian* {ch:label#zeitler} *RELian* {ch:label#dozenal} *Suryakantam* {ch:label#melakarta} *17th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zagian* {ch:label#zeitler} 

`110011101010` {=ch:110011101010 .ch:Set ch:binary}=`0o6352` {ch:octal} - [583] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian Dominant** {label}. Also known as *Locrian 3* {ch:label#bedwell} *Asian (a)* {ch:label#exoticisms} *Mixonorian* {ch:label#zeitler} *ILFian* {ch:label#dozenal} 

`110101011001` {=ch:110101011001 .ch:Set ch:binary}=`0o6531` {ch:octal} - [584] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Minor** {label}. Also known as *Double Harmonic* {ch:label#western} *Neapolitan Minor v1* {ch:label#western} *Minor Neapolitan* {ch:label#western} *Mela Dhenuka* {ch:label#carnatic} *Raga Bhinnasadjam* {ch:label#carnatic} *Dhunibinnashadjam* {ch:label#carnatic} *Takka* {ch:label#unknown} *Hungarian Romani* {ch:label#exoticisms} *Aerylian* {ch:label#zeitler} *EGRian* {ch:label#dozenal} *Dhenuka* {ch:label#melakarta} *9th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Golian* {ch:label#zeitler} 

`110101011100` {=ch:110101011100 .ch:Set ch:binary}=`0o6534` {ch:octal} - [585] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian 7** {label}. Also known as *Mela Senavati* {ch:label#carnatic} *Cenavathi* {ch:label#carnatic} *Raga Senagrani* {ch:label#carnatic} *Malini* {ch:label#carnatic} *Dyptian* {ch:label#zeitler} *FUPian* {ch:label#dozenal} *7th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Senavati* {ch:label#melakarta} 

`111001101010` {=ch:111001101010 .ch:Set ch:binary}=`0o7152` {ch:octal} - [586] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 3** {label}. Also known as *Pynian* {ch:label#zeitler} *IMUian* {ch:label#dozenal} 

`111010101100` {=ch:111010101100 .ch:Set ch:binary}=`0o7254` {ch:octal} - [587] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 37** {label}. Also known as *Porian* {ch:label#zeitler} *FEPian* {ch:label#dozenal} 

`100100110101` {=ch:100100110101 .ch:Set ch:binary}=`0o4465` {ch:octal} - [588] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dagimic** {label}. Also known as *RIYian* {ch:label#dozenal} *Ionaptimic* {ch:label#zeitler} 

`100101001101` {=ch:100101001101 .ch:Set ch:binary}=`0o4515` {ch:octal} - [589] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stythimic** {label}. Also known as *SAFian* {ch:label#dozenal} *Sorimic* {ch:label#zeitler} 

`100110101100` {=ch:100110101100 .ch:Set ch:binary}=`0o4654` {ch:octal} - [590] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolydimic** {label}. Also known as *FEQian* {ch:label#dozenal} 

`100110110010` {=ch:100110110010 .ch:Set ch:binary}=`0o4662` {ch:octal} - [591] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pygimic** {label}. Also known as *GUHian* {ch:label#dozenal} 

`101001101100` {=ch:101001101100 .ch:Set ch:binary}=`0o5154` {ch:octal} - [592] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kothimic** {label}. Also known as *FIXian* {ch:label#dozenal} 

`101011001001` {=ch:101011001001 .ch:Set ch:binary}=`0o5311` {ch:octal} - [593] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sarasanana** {label}. Also known as *Ionaptimic* {ch:label#zeitler} *ORRian* {ch:label#dozenal} *Dagimic* {ch:label#zeitler} 

`101100100110` {=ch:101100100110 .ch:Set ch:binary}=`0o5446` {ch:octal} - [594] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thylimic** {label}. Also known as *KACian* {ch:label#dozenal} 

`101100101001` {=ch:101100101001 .ch:Set ch:binary}=`0o5451` {ch:octal} - [595] {ch:chroma/stabilityIndex ^^xsd:integer}. **Takemitsu Linea Mode 1** {label}. Also known as *Takemitsu Tree Line Mode 1* {ch:label#composer} *Takemitsu Linea I* {ch:label#western} *Takemitsu Linea 1* {ch:label#western} *Sorimic* {ch:label#zeitler} *ONOian* {ch:label#dozenal} *Stythimic* {ch:label#zeitler} 

`110010011010` {=ch:110010011010 .ch:Set ch:binary}=`0o6232` {ch:octal} - [596] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lolimic** {label}. Also known as *INBian* {ch:label#dozenal} 

`110010100110` {=ch:110010100110 .ch:Set ch:binary}=`0o6246` {ch:octal} - [597] {ch:chroma/stabilityIndex ^^xsd:integer}. **Prometheus Neapolitan** {label}. Also known as *Neapolitan Prometheus* {ch:label#composer} *Monimic* {ch:label#zeitler} *KAGian* {ch:label#dozenal} 

`110101100100` {=ch:110101100100 .ch:Set ch:binary}=`0o6544` {ch:octal} - [598] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Double Phrygian** {label}. Also known as *Double Phrygian Hexatonic* {ch:label#western} *Parimic* {ch:label#zeitler} *DUJian* {ch:label#dozenal} 

`110110010100` {=ch:110110010100 .ch:Set ch:binary}=`0o6624` {ch:octal} - [599] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rodimic** {label}. Also known as *ECOian* {ch:label#dozenal} 

`100001010101` {=ch:100001010101 .ch:Set ch:binary}=`0o4125` {ch:octal} - [600] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Puruhutika** {label}. Also known as *Purvaholika* {ch:label#unknown} *REZian* {ch:label#dozenal} 

`100001101010` {=ch:100001101010 .ch:Set ch:binary}=`0o4152` {ch:octal} - [601] {ch:chroma/stabilityIndex ^^xsd:integer}. **INSian** {label}.

`101000011010` {=ch:101000011010 .ch:Set ch:binary}=`0o5032` {ch:octal} - [602] {ch:chroma/stabilityIndex ^^xsd:integer}. **IRUian** {label}.

`101010000110` {=ch:101010000110 .ch:Set ch:binary}=`0o5206` {ch:octal} - [603] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOVian** {label}.

`101010100001` {=ch:101010100001 .ch:Set ch:binary}=`0o5241` {ch:octal} - [604] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kumurdaki** {label}. Also known as *Raga Kumudki* {ch:label#carnatic} *NAJian* {ch:label#dozenal} 

`101010110000` {=ch:101010110000 .ch:Set ch:binary}=`0o5260` {ch:octal} - [605] {ch:chroma/stabilityIndex ^^xsd:integer}. **BITian** {label}.

`101011000010` {=ch:101011000010 .ch:Set ch:binary}=`0o5302` {ch:octal} - [606] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOVian** {label}.

`101100001010` {=ch:101100001010 .ch:Set ch:binary}=`0o5412` {ch:octal} - [607] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUXian** {label}.

`110000101010` {=ch:110000101010 .ch:Set ch:binary}=`0o6052` {ch:octal} - [608] {ch:chroma/stabilityIndex ^^xsd:integer}. **IGOian** {label}.

`110101010000` {=ch:110101010000 .ch:Set ch:binary}=`0o6520` {ch:octal} - [609] {ch:chroma/stabilityIndex ^^xsd:integer}. **PRUian** {label}.

`100110110011` {=ch:100110110011 .ch:Set ch:binary}=`0o4663` {ch:octal} - [610] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 26** {label}. Also known as *Lydian 2 6* {ch:label#western_altered} *Mela Rasikapriya* {ch:label#carnatic} *Raga Rasamanjari* {ch:label#carnatic} *Hamsagiri* {ch:label#unknown} *Hungarian Romani Minor 6th Mode* {ch:label#western} *Loptian* {ch:label#zeitler} *UBLian* {ch:label#dozenal} *Rasikapriya* {ch:label#melakarta} *72nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aerynian* {ch:label#zeitler} 

`100111001101` {=ch:100111001101 .ch:Set ch:binary}=`0o4715` {ch:octal} - [611] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian Augmented 2** {label}. Also known as *Ionian +2* {ch:label#bedwell} *Hungarian Romani Minor 3rd Mode* {ch:label#western} *Docrian* {ch:label#zeitler} *SAPian* {ch:label#dozenal} *Bogian* {ch:label#zeitler} 

`101100111001` {=ch:101100111001 .ch:Set ch:binary}=`0o5471` {ch:octal} - [612] {ch:chroma/stabilityIndex ^^xsd:integer}. **Double Harmonic Minor** {label}. Also known as *Hungarian Romani Minor* {ch:label#western} *Niavent* {ch:label#greek} *Drómos Nihavént* {ch:label#greek} *Magam Nawa Athar* {ch:label#arabic} *Simmendhamadhyamam* {ch:label#carnatic} *Mela Simhendramadhyama* {ch:label#carnatic} *Raga Madhava Manohari* {ch:label#carnatic} *Hungarian Minor* {ch:label#exoticisms} *Egyptian Heptatonic* {ch:label#exoticisms} *Flamenco Mode* {ch:label#exoticisms} *Hisar* {ch:label#turkish} *Bogian* {ch:label#zeitler} *PIXian* {ch:label#dozenal} *Simhendramadhyamam* {ch:label#melakarta} *57th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Docrian* {ch:label#zeitler} 

`110011011001` {=ch:110011011001 .ch:Set ch:binary}=`0o6331` {ch:octal} - [613] {ch:chroma/stabilityIndex ^^xsd:integer}. **Double Harmonic** {label}. Also known as *Double Harmonic Major* {ch:label#western} *Dromos Hitzazkiar* {ch:label#greek} *Hitzazkiar* {ch:label#greek} *That Bhairav* {ch:label#hindustani} *Bhairav That* {ch:label#hindustani} *Bhairav Theta* {ch:label#hindustani} *Mayamalavagaula* {ch:label#carnatic} *Mela Mayamalavagaula* {ch:label#carnatic} *Raga Paraj* {ch:label#carnatic} *Lalitapancamam* {ch:label#carnatic} *Major Romani* {ch:label#exoticisms} *Hungarian Romani Persian* {ch:label#exoticisms} *Byzantine* {ch:label#exoticisms} *Kalingada* {ch:label#unknown} *Gaulipantu* {ch:label#unknown} *Chromatic 2nd Byzantine Liturgical* {ch:label#unknown} *Hijaz Kar* {ch:label#arabic} *Suzidil* {ch:label#arabic} *Aerynian* {ch:label#zeitler} *PEHian* {ch:label#dozenal} *Mayamalavagowla* {ch:label#melakarta} *15th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Loptian* {ch:label#zeitler} 

`110011100110` {=ch:110011100110 .ch:Set ch:binary}=`0o6346` {ch:octal} - [614] {ch:chroma/stabilityIndex ^^xsd:integer}. **Asian** {label}. Also known as *Asian (b)* {ch:label#exoticisms} *Hungarian Minor Inverse* {ch:label#exoticisms} *Minor Romani Inverse* {ch:label#exoticisms} *Oriental* {ch:label#exoticisms} *Mugham Caharkah 1* {ch:label#azerbaijan} *Raga Ahira-Lalita* {ch:label#carnatic} *Minor Romani Inversed* {ch:label#western} *Hungarian Romani Minor 2nd Mode* {ch:label#western} *Tsinganikos* {ch:label#greek} *Drómos Tsinganikós* {ch:label#greek} *Mogian* {ch:label#zeitler} *KEZian* {ch:label#dozenal} 

`110110011100` {=ch:110110011100 .ch:Set ch:binary}=`0o6634` {ch:octal} - [615] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 57** {label}. Also known as *Ultraphrygian* {ch:label#western} *Hungarian Romani Minor 7th Mode* {ch:label#western} *Ionodian* {ch:label#zeitler} *FOFian* {ch:label#dozenal} 

`111001101100` {=ch:111001101100 .ch:Set ch:binary}=`0o7154` {ch:octal} - [616] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hungarian Romani Minor 4th Mode** {label}. Also known as *Locrian 37* {ch:label#bedwell} *Locrian Double-flat 3 Double-flat 7* {ch:label#western_altered} *Epadian* {ch:label#zeitler} *FIYian* {ch:label#dozenal} 

`100101011110` {=ch:100101011110 .ch:Set ch:binary}=`0o4536` {ch:octal} - [617] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +234** {label}. Also known as *Soptian* {ch:label#zeitler} *MAHian* {ch:label#dozenal} 

`100101111010` {=ch:100101111010 .ch:Set ch:binary}=`0o4572` {ch:octal} - [618] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7623** {label}. Also known as *Stathian* {ch:label#zeitler} *JITian* {ch:label#dozenal} 

`101001010111` {=ch:101001010111 .ch:Set ch:binary}=`0o5127` {ch:octal} - [619] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sorati** {label}. Also known as *Ionian 3645* {ch:label#bedwell} *Sur Malhar* {ch:label#unknown} *Zothian* {ch:label#zeitler} *XUXian* {ch:label#dozenal} *Dadian* {ch:label#zeitler} 

`101001011110` {=ch:101001011110 .ch:Set ch:binary}=`0o5136` {ch:octal} - [620] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +34** {label}. Also known as *Pyrian* {ch:label#zeitler} *MAFian* {ch:label#dozenal} 

`101010010111` {=ch:101010010111 .ch:Set ch:binary}=`0o5227` {ch:octal} - [621] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 645** {label}. Also known as *Gycrian* {ch:label#zeitler} *XONian* {ch:label#dozenal} *Stolian* {ch:label#zeitler} 

`101011110100` {=ch:101011110100 .ch:Set ch:binary}=`0o5364` {ch:octal} - [622] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 67** {label}. Also known as *Ionyptian* {ch:label#zeitler} *ETWian* {ch:label#dozenal} 

`101111010010` {=ch:101111010010 .ch:Set ch:binary}=`0o5722` {ch:octal} - [623] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 256** {label}. Also known as *Gyrian* {ch:label#zeitler} *HIZian* {ch:label#dozenal} 

`101111010100` {=ch:101111010100 .ch:Set ch:binary}=`0o5724` {ch:octal} - [624] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2567** {label}. Also known as *Mixonyphian* {ch:label#zeitler} *ETHian* {ch:label#dozenal} 

`110100101011` {=ch:110100101011 .ch:Set ch:binary}=`0o6453` {ch:octal} - [625] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +** {label}. Also known as *Bylian* {ch:label#zeitler} *VITian* {ch:label#dozenal} *Aeolylian* {ch:label#zeitler} 

`110101001011` {=ch:110101001011 .ch:Set ch:binary}=`0o6513` {ch:octal} - [626] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 56** {label}. Also known as *Aeolylian* {ch:label#zeitler} *VEZian* {ch:label#dozenal} *Bylian* {ch:label#zeitler} 

`111010010101` {=ch:111010010101 .ch:Set ch:binary}=`0o7225` {ch:octal} - [627] {ch:chroma/stabilityIndex ^^xsd:integer}. **Erratic** {label}. Also known as *Stolian* {ch:label#zeitler} *RATian* {ch:label#dozenal} *Gycrian* {ch:label#zeitler} 

`111010100101` {=ch:111010100101 .ch:Set ch:binary}=`0o7245` {ch:octal} - [628] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bohemian** {label}. Also known as *Alt 673* {ch:label#bedwell} *Dadian* {ch:label#zeitler} *QIDian* {ch:label#dozenal} *Zothian* {ch:label#zeitler} 

`111101001010` {=ch:111101001010 .ch:Set ch:binary}=`0o7512` {ch:octal} - [629] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 345** {label}. Also known as *Zalian* {ch:label#zeitler} *IDOian* {ch:label#dozenal} 

`111101010010` {=ch:111101010010 .ch:Set ch:binary}=`0o7522` {ch:octal} - [630] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 3456** {label}. Also known as *Magian* {ch:label#zeitler} *HIRian* {ch:label#dozenal} 

`100100101101` {=ch:100100101101 .ch:Set ch:binary}=`0o4455` {ch:octal} - [631] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thoptimic** {label}. Also known as *SEYian* {ch:label#dozenal} *Aerogimic* {ch:label#zeitler} 

`100100110110` {=ch:100100110110 .ch:Set ch:binary}=`0o4466` {ch:octal} - [632] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Madhukauns** {label}. Also known as *Thalimic* {ch:label#zeitler} *KOBian* {ch:label#dozenal} 

`100101101100` {=ch:100101101100 .ch:Set ch:binary}=`0o4554` {ch:octal} - [633] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bagimic** {label}. Also known as *FIZian* {ch:label#dozenal} 

`100110110100` {=ch:100110110100 .ch:Set ch:binary}=`0o4664` {ch:octal} - [634] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stygimic** {label}. Also known as *OFRian* {ch:label#dozenal} 

`101001001101` {=ch:101001001101 .ch:Set ch:binary}=`0o5115` {ch:octal} - [635] {ch:chroma/stabilityIndex ^^xsd:integer}. **Baptimic** {label}. Also known as *SACian* {ch:label#dozenal} *Aeolonimic* {ch:label#zeitler} 

`101100100101` {=ch:101100100101 .ch:Set ch:binary}=`0o5445` {ch:octal} - [636] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Ranjani** {label}. Also known as *Rangini* {ch:label#unknown} *Aeolonimic* {ch:label#zeitler} *QIXian* {ch:label#dozenal} *Baptimic* {ch:label#zeitler} 

`101101001001` {=ch:101101001001 .ch:Set ch:binary}=`0o5511` {ch:octal} - [637] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Ghantana** {label}. Also known as *Kaushiranjani* {ch:label#unknown} *Kaishikiranjani* {ch:label#unknown} *Aerogimic* {ch:label#zeitler} *OHUian* {ch:label#dozenal} *Thoptimic* {ch:label#zeitler} 

`101101100100` {=ch:101101100100 .ch:Set ch:binary}=`0o5544` {ch:octal} - [638] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyramid Hexatonic** {label}. Also known as *Kyrimic* {ch:label#zeitler} *DUKian* {ch:label#dozenal} 

`110010010110` {=ch:110010010110 .ch:Set ch:binary}=`0o6226` {ch:octal} - [639] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Malayamarutam** {label}. Also known as *Rygimic* {ch:label#zeitler} *KITian* {ch:label#dozenal} 

`110100100110` {=ch:110100100110 .ch:Set ch:binary}=`0o6446` {ch:octal} - [640] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dacrimic** {label}. Also known as *KABian* {ch:label#dozenal} 

`110110010010` {=ch:110110010010 .ch:Set ch:binary}=`0o6622` {ch:octal} - [641] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sonimic** {label}. Also known as *HEFian* {ch:label#dozenal} 

`110110100100` {=ch:110110100100 .ch:Set ch:binary}=`0o6644` {ch:octal} - [642] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolygimic** {label}. Also known as *DOYian* {ch:label#dozenal} 

`100101110011` {=ch:100101110011 .ch:Set ch:binary}=`0o4563` {ch:octal} - [643] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 236** {label}. Also known as *Chromatic Hypophrygian* {ch:label#chromatic} *Blues Scale III* {ch:label#jazz} *Epathian* {ch:label#zeitler} *UMPian* {ch:label#dozenal} *Paptian* {ch:label#zeitler} 

`100111001011` {=ch:100111001011 .ch:Set ch:binary}=`0o4713` {ch:octal} - [644] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Phrygian** {label}. Also known as *Ionian +26* {ch:label#bedwell} *Rothian* {ch:label#zeitler} *VEJian* {ch:label#dozenal} *Ionyphian* {ch:label#zeitler} 

`100111001110` {=ch:100111001110 .ch:Set ch:binary}=`0o4716` {ch:octal} - [645] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Hypodorian Inverse** {label}. Also known as *Dominant +2* {ch:label#bedwell} *Epogian* {ch:label#zeitler} *LIRian* {ch:label#dozenal} 

`100111010011` {=ch:100111010011 .ch:Set ch:binary}=`0o4723` {ch:octal} - [646] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Calanata** {label}. Also known as *Raga None* {ch:label#carnatic} *Ionian 26* {ch:label#bedwell} *Chromatic Dorian Inverse* {ch:label#chromatic} *Ionacrian* {ch:label#zeitler} *UPLian* {ch:label#dozenal} *Chalanata* {ch:label#melakarta} *36th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Stylian* {ch:label#zeitler} 

`101001110011` {=ch:101001110011 .ch:Set ch:binary}=`0o5163` {ch:octal} - [647] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 36** {label}. Also known as *Chromatic Mixolydian Inverse* {ch:label#chromatic} *Phrynian* {ch:label#zeitler} *UROian* {ch:label#dozenal} *Gogian* {ch:label#zeitler} 

`101110011100` {=ch:101110011100 .ch:Set ch:binary}=`0o5634` {ch:octal} - [648] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 257** {label}. Also known as *Chromatic Hypodorian* {ch:label#chromatic} *Relative Blues Scale* {ch:label#jazz} *Raga Dvigandharabushini* {ch:label#carnatic} *Mythian* {ch:label#zeitler} *FOGian* {ch:label#dozenal} 

`110010111001` {=ch:110010111001 .ch:Set ch:binary}=`0o6271` {ch:octal} - [649] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Hypolydian** {label}. Also known as *Composite II* {ch:label#bedwell} *Purvi That* {ch:label#hindustani} *Purvi Theta* {ch:label#hindustani} *That Purvi* {ch:label#hindustani} *Mela Kamavardhani* {ch:label#carnatic} *Raga Shri* {ch:label#carnatic} *Kasiramakriya* {ch:label#carnatic} *Suddharamakriya* {ch:label#carnatic} *Puriya Dhanashri* {ch:label#carnatic} *Pantuvarali* {ch:label#unknown} *Basant* {ch:label#unknown} *Dhipaka* {ch:label#unknown} *Pireotikos* {ch:label#greek} *Drómos Piraiotikó* {ch:label#greek} *Stylian* {ch:label#zeitler} *PIBian* {ch:label#dozenal} *Kamavardhini* {ch:label#melakarta} *51st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionacrian* {ch:label#zeitler} 

`110011100101` {=ch:110011100101 .ch:Set ch:binary}=`0o6345` {ch:octal} - [650] {ch:chroma/stabilityIndex ^^xsd:integer}. **Persian 6** {label}. Also known as *Chromatic Lydian* {ch:label#chromatic} *Raga Lalit* {ch:label#carnatic} *Bhankar* {ch:label#carnatic} *Gogian* {ch:label#zeitler} *QUVian* {ch:label#dozenal} *Phrynian* {ch:label#zeitler} 

`110011101001` {=ch:110011101001 .ch:Set ch:binary}=`0o6351` {ch:octal} - [651] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Lalita** {label}. Also known as *Raga Suddha Pancama* {ch:label#carnatic} *Persian* {ch:label#bedwell} *Chromatic Hypolydian Inverse* {ch:label#chromatic} *Paptian* {ch:label#zeitler} *OBSian* {ch:label#dozenal} *Epathian* {ch:label#zeitler} 

`110100111001` {=ch:110100111001 .ch:Set ch:binary}=`0o6471` {ch:octal} - [652] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Minor 4** {label}. Also known as *Todi That* {ch:label#hindustani} *That Todi* {ch:label#hindustani} *Todi Theta* {ch:label#hindustani} *Mela Shubhapantuvarali* {ch:label#carnatic} *Raga Multani* {ch:label#carnatic} *Gamakasamantam* {ch:label#carnatic} *Harsh Minor* {ch:label#western} *Chromatic Lydian Inverse* {ch:label#chromatic} *Ionyphian* {ch:label#zeitler} *PIWian* {ch:label#dozenal} *Shubhapantuvarali* {ch:label#melakarta} *45th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Rothian* {ch:label#zeitler} 

`111001011100` {=ch:111001011100 .ch:Set ch:binary}=`0o7134` {ch:octal} - [653] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 537** {label}. Also known as *Chromatic Dorian* {ch:label#chromatic} *Mela Kanakangi* {ch:label#carnatic} *Raga Kanakambari* {ch:label#carnatic} *Katarian* {ch:label#zeitler} *FUMian* {ch:label#dozenal} *Kanakangi* {ch:label#melakarta} *1st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111001110010` {=ch:111001110010 .ch:Set ch:binary}=`0o7162` {ch:octal} - [654] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 36** {label}. Also known as *Chromatic Mixolydian* {ch:label#chromatic} *Sogian* {ch:label#zeitler} *HOZian* {ch:label#dozenal} 

`111001110100` {=ch:111001110100 .ch:Set ch:binary}=`0o7164` {ch:octal} - [655] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Hypophrygian Inverse** {label}. Also known as *Lanian* {ch:label#zeitler} *ENUian* {ch:label#dozenal} 

`111010011100` {=ch:111010011100 .ch:Set ch:binary}=`0o7234` {ch:octal} - [656] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 537** {label}. Also known as *Chromatic Phrygian Inverse* {ch:label#chromatic} *Gathian* {ch:label#zeitler} *FOCian* {ch:label#dozenal} 

`100010011101` {=ch:100010011101 .ch:Set ch:binary}=`0o4235` {ch:octal} - [657] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bygimic** {label}. Also known as *SORian* {ch:label#dozenal} *Ionocrimic* {ch:label#zeitler} 

`100010100110` {=ch:100010100110 .ch:Set ch:binary}=`0o4246` {ch:octal} - [658] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phronitonic** {label}. Also known as *KAFian* {ch:label#dozenal} 

`100010110010` {=ch:100010110010 .ch:Set ch:binary}=`0o4262` {ch:octal} - [659] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionoditonic** {label}. Also known as *HOMian* {ch:label#dozenal} 

`100011011100` {=ch:100011011100 .ch:Set ch:binary}=`0o4334` {ch:octal} - [660] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Saravati** {label}. Also known as *Raga Sharavati* {ch:label#carnatic} *Syrimic* {ch:label#zeitler} *FUSian* {ch:label#dozenal} 

`100100011011` {=ch:100100011011 .ch:Set ch:binary}=`0o4433` {ch:octal} - [661] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katathimic** {label}. Also known as *VOGian* {ch:label#dozenal} *Dylimic* {ch:label#zeitler} 

`100101000101` {=ch:100101000101 .ch:Set ch:binary}=`0o4505` {ch:octal} - [662] {ch:chroma/stabilityIndex ^^xsd:integer}. **Marga Hindolam** {label}. Also known as *Rajeshwari* {ch:label#carnatic} *Docritonic* {ch:label#zeitler} *QABian* {ch:label#dozenal} *Dyptitonic* {ch:label#zeitler} 

`100110100010` {=ch:100110100010 .ch:Set ch:binary}=`0o4642` {ch:octal} - [663] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian Pentatonic 2** {label}. Also known as *Aeronitonic* {ch:label#zeitler} *GURian* {ch:label#dozenal} 

`100111011000` {=ch:100111011000 .ch:Set ch:binary}=`0o4730` {ch:octal} - [664] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thycrimic** {label}. Also known as *CODian* {ch:label#dozenal} 

`101000101001` {=ch:101000101001 .ch:Set ch:binary}=`0o5051` {ch:octal} - [665] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyptitonic** {label}. Also known as *OMUian* {ch:label#dozenal} *Docritonic* {ch:label#zeitler} 

`101000101100` {=ch:101000101100 .ch:Set ch:binary}=`0o5054` {ch:octal} - [666] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epaditonic** {label}. Also known as *FEDian* {ch:label#dozenal} 

`101001101000` {=ch:101001101000 .ch:Set ch:binary}=`0o5150` {ch:octal} - [667] {ch:chroma/stabilityIndex ^^xsd:integer}. **Banitonic** {label}. Also known as *CEDian* {ch:label#dozenal} 

`101100010011` {=ch:101100010011 .ch:Set ch:binary}=`0o5423` {ch:octal} - [668] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eponimic** {label}. Also known as *URKian* {ch:label#dozenal} *Ionygimic* {ch:label#zeitler} 

`101100101000` {=ch:101100101000 .ch:Set ch:binary}=`0o5450` {ch:octal} - [669] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bogitonic** {label}. Also known as *CAPian* {ch:label#dozenal} 

`101110010001` {=ch:101110010001 .ch:Set ch:binary}=`0o5621` {ch:octal} - [670] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionocrimic** {label}. Also known as *NIBian* {ch:label#dozenal} *Bygimic* {ch:label#zeitler} 

`110001001110` {=ch:110001001110 .ch:Set ch:binary}=`0o6116` {ch:octal} - [671] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katygimic** {label}. Also known as *LEDian* {ch:label#dozenal} 

`110010001101` {=ch:110010001101 .ch:Set ch:binary}=`0o6215` {ch:octal} - [672] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionygimic** {label}. Also known as *RUSian* {ch:label#dozenal} *Eponimic* {ch:label#zeitler} 

`110010100010` {=ch:110010100010 .ch:Set ch:binary}=`0o6242` {ch:octal} - [673] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mogitonic** {label}. Also known as *GUNian* {ch:label#dozenal} 

`110100010100` {=ch:110100010100 .ch:Set ch:binary}=`0o6424` {ch:octal} - [674] {ch:chroma/stabilityIndex ^^xsd:integer}. **Golitonic** {label}. Also known as *EBLian* {ch:label#dozenal} 

`110110001001` {=ch:110110001001 .ch:Set ch:binary}=`0o6611` {ch:octal} - [675] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dylimic** {label}. Also known as *OTWian* {ch:label#dozenal} *Katathimic* {ch:label#zeitler} 

`110111001000` {=ch:110111001000 .ch:Set ch:binary}=`0o6710` {ch:octal} - [676] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stodimic** {label}. Also known as *CADian* {ch:label#dozenal} 

`111001000110` {=ch:111001000110 .ch:Set ch:binary}=`0o7106` {ch:octal} - [677] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zycrimic** {label}. Also known as *JOGian* {ch:label#dozenal} 

`111011000100` {=ch:111011000100 .ch:Set ch:binary}=`0o7304` {ch:octal} - [678] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoladimic** {label}. Also known as *DICian* {ch:label#dozenal} 

`100101101110` {=ch:100101101110 .ch:Set ch:binary}=`0o4556` {ch:octal} - [679] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+23** {label}. Also known as *Ionopian* {ch:label#zeitler} *LOVian* {ch:label#dozenal} 

`100101110110` {=ch:100101110110 .ch:Set ch:binary}=`0o4566` {ch:octal} - [680] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 723** {label}. Also known as *Blues Heptatonic II* {ch:label#jazz} *Rythian* {ch:label#zeitler} *KUVian* {ch:label#dozenal} 

`101001011011` {=ch:101001011011 .ch:Set ch:binary}=`0o5133` {ch:octal} - [681] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +364** {label}. Also known as *Rathian* {ch:label#zeitler} *VUXian* {ch:label#dozenal} *Panian* {ch:label#zeitler} 

`101001011101` {=ch:101001011101 .ch:Set ch:binary}=`0o5135` {ch:octal} - [682] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +34** {label}. Also known as *Ionolian* {ch:label#zeitler} *SODian* {ch:label#dozenal} *Sygian* {ch:label#zeitler} 

`101101001011` {=ch:101101001011 .ch:Set ch:binary}=`0o5513` {ch:octal} - [683] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +6** {label}. Also known as *Lodian* {ch:label#zeitler} *VEBian* {ch:label#dozenal} *Phrogian* {ch:label#zeitler} 

`101101110100` {=ch:101101110100 .ch:Set ch:binary}=`0o5564` {ch:octal} - [684] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 267** {label}. Also known as *Aeologian* {ch:label#zeitler} *ETLian* {ch:label#dozenal} 

`101110100101` {=ch:101110100101 .ch:Set ch:binary}=`0o5645` {ch:octal} - [685] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nomadic** {label}. Also known as *Alt 267* {ch:label#bedwell} *Sygian* {ch:label#zeitler} *QOHian* {ch:label#dozenal} *Ionolian* {ch:label#zeitler} 

`101110110100` {=ch:101110110100 .ch:Set ch:binary}=`0o5664` {ch:octal} - [686] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 267** {label}. Also known as *Donian* {ch:label#zeitler} *EMUian* {ch:label#dozenal} 

`110100101101` {=ch:110100101101 .ch:Set ch:binary}=`0o6455` {ch:octal} - [687] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +23** {label}. Also known as *Phrogian* {ch:label#zeitler} *SEZian* {ch:label#dozenal} *Lodian* {ch:label#zeitler} 

`110100101110` {=ch:110100101110 .ch:Set ch:binary}=`0o6456` {ch:octal} - [688] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+23** {label}. Also known as *Solian* {ch:label#zeitler} *LICian* {ch:label#dozenal} 

`110110100101` {=ch:110110100101 .ch:Set ch:binary}=`0o6645` {ch:octal} - [689] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dysphoric** {label}. Also known as *Alt 67* {ch:label#bedwell} *Panian* {ch:label#zeitler} *QOGian* {ch:label#dozenal} *Rathian* {ch:label#zeitler} 

`110111010010` {=ch:110111010010 .ch:Set ch:binary}=`0o6722` {ch:octal} - [690] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ceiling Scale** {label}. Also known as *Alt 56* {ch:label#bedwell} *Zadian* {ch:label#zeitler} *HIYian* {ch:label#dozenal} 

`111010010110` {=ch:111010010110 .ch:Set ch:binary}=`0o7226` {ch:octal} - [691] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 243** {label}. Also known as *Phralian* {ch:label#zeitler} *KIWian* {ch:label#dozenal} 

`111011010010` {=ch:111011010010 .ch:Set ch:binary}=`0o7322` {ch:octal} - [692] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 356** {label}. Also known as *Aeoloptian* {ch:label#zeitler} *HIWian* {ch:label#dozenal} 

`100101100101` {=ch:100101100101 .ch:Set ch:binary}=`0o4545` {ch:octal} - [693] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 2 Truncation 1** {label}. Also known as *Aeradimic* {ch:label#zeitler} *QUPian* {ch:label#dozenal} *T5 Second Rotation* {ch:label#messiaen} *Katalimic* {ch:label#zeitler} 

`100110100110` {=ch:100110100110 .ch:Set ch:binary}=`0o4646` {ch:octal} - [694] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hungarian Major No5** {label}. Also known as *T4 Second Rotation* {ch:label#messiaen} *Messiaen Mode 2 Truncation 2 Rotation 1* {ch:label#messiaen} *Lythimic* {ch:label#zeitler} *KAKian* {ch:label#dozenal} 

`101001101001` {=ch:101001101001 .ch:Set ch:binary}=`0o5151` {ch:octal} - [695] {ch:chroma/stabilityIndex ^^xsd:integer}. **T4 First Rotation** {label}. Also known as *Messiaen Mode 2 Truncation 2* {ch:label#messiaen} *Katalimic* {ch:label#zeitler} *FRUian* {ch:label#dozenal} *Aeradimic* {ch:label#zeitler} 

`101100101100` {=ch:101100101100 .ch:Set ch:binary}=`0o5454` {ch:octal} - [696] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Neelangi** {label}. Also known as *Zyrimic* {ch:label#zeitler} *FEJian* {ch:label#dozenal} *Messiaen Mode 2 Truncation 1 Rotation 1* {ch:label#messiaen} *T5 Prime Mode* {ch:label#messiaen} 

`110010110010` {=ch:110010110010 .ch:Set ch:binary}=`0o6262` {ch:octal} - [697] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tritone Scale** {label}. Also known as *Messiaen Truncated Mode 2* {ch:label#messiaen} *T5 First Rotation* {ch:label#messiaen} *Messiaen Mode 2 Truncation 1 Rotation 2* {ch:label#messiaen} *Raga Indupriya* {ch:label#carnatic} *Stylimic* {ch:label#zeitler} *HONian* {ch:label#dozenal} 

`110100110100` {=ch:110100110100 .ch:Set ch:binary}=`0o6464` {ch:octal} - [698] {ch:chroma/stabilityIndex ^^xsd:integer}. **T4 Prime Mode** {label}. Also known as *Messiaen Mode 2 Truncation 2 Rotation 2* {ch:label#messiaen} *Dodimic* {ch:label#zeitler} *ECHian* {ch:label#dozenal} 

`100010111001` {=ch:100010111001 .ch:Set ch:binary}=`0o4271` {ch:octal} - [699] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerycrimic** {label}. Also known as *PIZian* {ch:label#dozenal} *Donimic* {ch:label#zeitler} 

`100011001110` {=ch:100011001110 .ch:Set ch:binary}=`0o4316` {ch:octal} - [700] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thogimic** {label}. Also known as *LEMian* {ch:label#dozenal} 

`100101011101` {=ch:100101011101 .ch:Set ch:binary}=`0o4535` {ch:octal} - [701] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +234** {label}. Also known as *Epacrian* {ch:label#zeitler} *SOGian* {ch:label#dozenal} *Stagian* {ch:label#zeitler} 

`100110001011` {=ch:100110001011 .ch:Set ch:binary}=`0o4613` {ch:octal} - [702] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phraptimic** {label}. Also known as *VAPian* {ch:label#dozenal} *Panimic* {ch:label#zeitler} 

`100110111010` {=ch:100110111010 .ch:Set ch:binary}=`0o4672` {ch:octal} - [703] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Jyotisvarupini** {label}. Also known as *Raga Jotismatti* {ch:label#carnatic} *Lydian 726* {ch:label#bedwell} *Ionanian* {ch:label#zeitler} *JEKian* {ch:label#dozenal} *Jyoti Swarupini* {ch:label#melakarta} *68th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100111010001` {=ch:100111010001 .ch:Set ch:binary}=`0o4721` {ch:octal} - [704] {ch:chroma/stabilityIndex ^^xsd:integer}. **Donimic** {label}. Also known as *NOSian* {ch:label#dozenal} *Aerycrimic* {ch:label#zeitler} 

`101000110011` {=ch:101000110011 .ch:Set ch:binary}=`0o5063` {ch:octal} - [705] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Malarani** {label}. Also known as *Lodimic* {ch:label#zeitler} *UCKian* {ch:label#dozenal} *Lyrimic* {ch:label#zeitler} 

`101001101110` {=ch:101001101110 .ch:Set ch:binary}=`0o5156` {ch:octal} - [706] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+3** {label}. Also known as *Ionylian* {ch:label#zeitler} *LOSian* {ch:label#dozenal} 

`101010011011` {=ch:101010011011 .ch:Set ch:binary}=`0o5233` {ch:octal} - [707] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +64** {label}. Also known as *Kyptian* {ch:label#zeitler} *VUNian* {ch:label#dozenal} *Kynian* {ch:label#zeitler} 

`101011101100` {=ch:101011101100 .ch:Set ch:binary}=`0o5354` {ch:octal} - [708] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 7** {label}. Also known as *Sathian* {ch:label#zeitler} *FIHian* {ch:label#dozenal} 

`101100101011` {=ch:101100101011 .ch:Set ch:binary}=`0o5453` {ch:octal} - [709] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +2** {label}. Also known as *Stynian* {ch:label#zeitler} *VIVian* {ch:label#dozenal} *Phrycrian* {ch:label#zeitler} 

`101110011000` {=ch:101110011000 .ch:Set ch:binary}=`0o5630` {ch:octal} - [710] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ganimic** {label}. Also known as *COMian* {ch:label#dozenal} 

`101110101001` {=ch:101110101001 .ch:Set ch:binary}=`0o5651` {ch:octal} - [711] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eccentric** {label}. Also known as *Alt 27* {ch:label#bedwell} *Stagian* {ch:label#zeitler} *OGGian* {ch:label#dozenal} *Epacrian* {ch:label#zeitler} 

`101110110010` {=ch:101110110010 .ch:Set ch:binary}=`0o5662` {ch:octal} - [712] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 26** {label}. Also known as *Lathian* {ch:label#zeitler} *BUPian* {ch:label#dozenal} 

`110001011100` {=ch:110001011100 .ch:Set ch:binary}=`0o6134` {ch:octal} - [713] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kalakanthi** {label}. Also known as *Bacrimic* {ch:label#zeitler} *FUKian* {ch:label#dozenal} 

`110010101110` {=ch:110010101110 .ch:Set ch:binary}=`0o6256` {ch:octal} - [714] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+2** {label}. Also known as *Persichetti Scale* {ch:label#composer} *Epyphian* {ch:label#zeitler} *LIHian* {ch:label#dozenal} 

`110011000101` {=ch:110011000101 .ch:Set ch:binary}=`0o6305` {ch:octal} - [715] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vasanta** {label}. Also known as *Chayavati* {ch:label#unknown} *Lyrimic* {ch:label#zeitler} *QAHian* {ch:label#dozenal} *Lodimic* {ch:label#zeitler} 

`110011101000` {=ch:110011101000 .ch:Set ch:binary}=`0o6350` {ch:octal} - [716] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rythimic** {label}. Also known as *CEMian* {ch:label#dozenal} 

`110100011001` {=ch:110100011001 .ch:Set ch:binary}=`0o6431` {ch:octal} - [717] {ch:chroma/stabilityIndex ^^xsd:integer}. **Panimic** {label}. Also known as *PAJian* {ch:label#dozenal} *Phraptimic* {ch:label#zeitler} 

`110101001101` {=ch:110101001101 .ch:Set ch:binary}=`0o6515` {ch:octal} - [718] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 5** {label}. Also known as *Phrycrian* {ch:label#zeitler} *SAGian* {ch:label#dozenal} *Stynian* {ch:label#zeitler} 

`110110010101` {=ch:110110010101 .ch:Set ch:binary}=`0o6625` {ch:octal} - [719] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 4** {label}. Also known as *Neapoitan Major 4* {ch:label#bedwell} *Kynian* {ch:label#zeitler} *REWian* {ch:label#dozenal} *Kyptian* {ch:label#zeitler} 

`110111010100` {=ch:110111010100 .ch:Set ch:binary}=`0o6724` {ch:octal} - [720] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 567** {label}. Also known as *Aerothian* {ch:label#zeitler} *EGUian* {ch:label#dozenal} 

`111001100010` {=ch:111001100010 .ch:Set ch:binary}=`0o7142` {ch:octal} - [721] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eparimic** {label}. Also known as *GUZian* {ch:label#dozenal} 

`111010001100` {=ch:111010001100 .ch:Set ch:binary}=`0o7214` {ch:octal} - [722] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoloptimic** {label}. Also known as *FABian* {ch:label#dozenal} 

`111010100110` {=ch:111010100110 .ch:Set ch:binary}=`0o7246` {ch:octal} - [723] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 63** {label}. Also known as *Lothian* {ch:label#zeitler} *KAJian* {ch:label#dozenal} 

`111011001010` {=ch:111011001010 .ch:Set ch:binary}=`0o7312` {ch:octal} - [724] {ch:chroma/stabilityIndex ^^xsd:integer}. **Elephant Scale** {label}. Also known as *Alt 35* {ch:label#bedwell} *Aeralian* {ch:label#zeitler} *IBBian* {ch:label#dozenal} 

`100001011001` {=ch:100001011001 .ch:Set ch:binary}=`0o4131` {ch:octal} - [725] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Devaranjani** {label}. Also known as *Raga Devaranji* {ch:label#carnatic} *PEWian* {ch:label#dozenal} 

`100001100110` {=ch:100001100110 .ch:Set ch:binary}=`0o4146` {ch:octal} - [726] {ch:chroma/stabilityIndex ^^xsd:integer}. **KAPian** {label}.

`100010010011` {=ch:100010010011 .ch:Set ch:binary}=`0o4223` {ch:octal} - [727] {ch:chroma/stabilityIndex ^^xsd:integer}. **Molitonic** {label}. Also known as *UDOian* {ch:label#dozenal} *Zalitonic* {ch:label#zeitler} 

`100011010011` {=ch:100011010011 .ch:Set ch:binary}=`0o4323` {ch:octal} - [728] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Tilang** {label}. Also known as *Brindabani Tilang* {ch:label#unknown} *Savitri* {ch:label#unknown} *Epygimic* {ch:label#zeitler} *UHUian* {ch:label#dozenal} *Gogimic* {ch:label#zeitler} 

`100011100100` {=ch:100011100100 .ch:Set ch:binary}=`0o4344` {ch:octal} - [729] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyptitonic** {label}. Also known as *DUMian* {ch:label#dozenal} 

`100011100101` {=ch:100011100101 .ch:Set ch:binary}=`0o4345` {ch:octal} - [730] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mythimic** {label}. Also known as *QUTian* {ch:label#dozenal} *Kagimic* {ch:label#zeitler} 

`100100011100` {=ch:100100011100 .ch:Set ch:binary}=`0o4434` {ch:octal} - [731] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bylitonic** {label}. Also known as *FOTian* {ch:label#dozenal} 

`100100100011` {=ch:100100100011 .ch:Set ch:binary}=`0o4443` {ch:octal} - [732] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stolitonic** {label}. Also known as *TOZian* {ch:label#dozenal} *Ragitonic* {ch:label#zeitler} 

`100100111000` {=ch:100100111000 .ch:Set ch:binary}=`0o4470` {ch:octal} - [733] {ch:chroma/stabilityIndex ^^xsd:integer}. **Staptitonic** {label}. Also known as *CUNian* {ch:label#dozenal} 

`100101100011` {=ch:100101100011 .ch:Set ch:binary}=`0o4543` {ch:octal} - [734] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rothimic** {label}. Also known as *TUTian* {ch:label#dozenal} *Lycrimic* {ch:label#zeitler} 

`100110000101` {=ch:100110000101 .ch:Set ch:binary}=`0o4605` {ch:octal} - [735] {ch:chroma/stabilityIndex ^^xsd:integer}. **OTLian** {label}.

`100110100001` {=ch:100110100001 .ch:Set ch:binary}=`0o4641` {ch:octal} - [736] {ch:chroma/stabilityIndex ^^xsd:integer}. **NALian** {label}.

`100111000100` {=ch:100111000100 .ch:Set ch:binary}=`0o4704` {ch:octal} - [737] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mothitonic** {label}. Also known as *DIDian* {ch:label#dozenal} 

`100111000110` {=ch:100111000110 .ch:Set ch:binary}=`0o4706` {ch:octal} - [738] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zogimic** {label}. Also known as *JURian* {ch:label#dozenal} 

`101000011001` {=ch:101000011001 .ch:Set ch:binary}=`0o5031` {ch:octal} - [739] {ch:chroma/stabilityIndex ^^xsd:integer}. **PAFian** {label}.

`101001110001` {=ch:101001110001 .ch:Set ch:binary}=`0o5161` {ch:octal} - [740] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kagimic** {label}. Also known as *NUTian* {ch:label#dozenal} *Mythimic* {ch:label#zeitler} 

`101100011100` {=ch:101100011100 .ch:Set ch:binary}=`0o5434` {ch:octal} - [741] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katarimic** {label}. Also known as *FOWian* {ch:label#dozenal} 

`101100110000` {=ch:101100110000 .ch:Set ch:binary}=`0o5460` {ch:octal} - [742] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEPian** {label}.

`110000101100` {=ch:110000101100 .ch:Set ch:binary}=`0o6054` {ch:octal} - [743] {ch:chroma/stabilityIndex ^^xsd:integer}. **FECian** {label}.

`110001001001` {=ch:110001001001 .ch:Set ch:binary}=`0o6111` {ch:octal} - [744] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kshanika** {label}. Also known as *Ragitonic* {ch:label#zeitler} *OGUian* {ch:label#dozenal} *Stolitonic* {ch:label#zeitler} 

`110001101001` {=ch:110001101001 .ch:Set ch:binary}=`0o6151` {ch:octal} - [745] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lycrimic** {label}. Also known as *ORUian* {ch:label#dozenal} *Rothimic* {ch:label#zeitler} 

`110001110010` {=ch:110001110010 .ch:Set ch:binary}=`0o6162` {ch:octal} - [746] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sylimic** {label}. Also known as *HOXian* {ch:label#dozenal} 

`110010010001` {=ch:110010010001 .ch:Set ch:binary}=`0o6221` {ch:octal} - [747] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zalitonic** {label}. Also known as *NIVian* {ch:label#dozenal} *Molitonic* {ch:label#zeitler} 

`110010110001` {=ch:110010110001 .ch:Set ch:binary}=`0o6261` {ch:octal} - [748] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mandari** {label}. Also known as *Gamakakriya* {ch:label#unknown} *Hamsanarayani* {ch:label#unknown} *Gogimic* {ch:label#zeitler} *NUJian* {ch:label#dozenal} *Epygimic* {ch:label#zeitler} 

`110011000010` {=ch:110011000010 .ch:Set ch:binary}=`0o6302` {ch:octal} - [749] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOTian** {label}.

`110011010000` {=ch:110011010000 .ch:Set ch:binary}=`0o6320` {ch:octal} - [750] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEYian** {label}.

`110100001100` {=ch:110100001100 .ch:Set ch:binary}=`0o6414` {ch:octal} - [751] {ch:chroma/stabilityIndex ^^xsd:integer}. **ETRian** {label}.

`110100111000` {=ch:110100111000 .ch:Set ch:binary}=`0o6470` {ch:octal} - [752] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zaptimic** {label}. Also known as *CUPian* {ch:label#dozenal} 

`111000100100` {=ch:111000100100 .ch:Set ch:binary}=`0o7044` {ch:octal} - [753] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeritonic** {label}. Also known as *DONian* {ch:label#dozenal} 

`111000110100` {=ch:111000110100 .ch:Set ch:binary}=`0o7064` {ch:octal} - [754] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Chandrajyoti** {label}. Also known as *Epyrimic* {ch:label#zeitler} *EJUian* {ch:label#dozenal} 

`111001001000` {=ch:111001001000 .ch:Set ch:binary}=`0o7110` {ch:octal} - [755] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gyritonic** {label}. Also known as *BUSian* {ch:label#dozenal} 

`111001011000` {=ch:111001011000 .ch:Set ch:binary}=`0o7130` {ch:octal} - [756] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sogimic** {label}. Also known as *COSian* {ch:label#dozenal} 

`100101101101` {=ch:100101101101 .ch:Set ch:binary}=`0o4555` {ch:octal} - [757] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +23** {label}. Also known as *Pogian* {ch:label#zeitler} *OPSian* {ch:label#dozenal} *Phrydian* {ch:label#zeitler} 

`100110110110` {=ch:100110110110 .ch:Set ch:binary}=`0o4666` {ch:octal} - [758] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hungarian Major** {label}. Also known as *Mela Nasikabhusani* {ch:label#carnatic} *Raga Nasamani* {ch:label#carnatic} *Nasika Bhushani* {ch:label#carnatic} *Alternating Heptamode 6th Rotation* {ch:label#western} *Mycrian* {ch:label#zeitler} *KULian* {ch:label#dozenal} *Nasikabhushini* {ch:label#melakarta} *70th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101001101101` {=ch:101001101101 .ch:Set ch:binary}=`0o5155` {ch:octal} - [759] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nohkan Flute Scale** {label}. Also known as *Lydian +3* {ch:label#bedwell} *Alternating Heptamode 5th Rotation* {ch:label#western} *Hungarian Major 7th Mode* {ch:label#western} *Kocrian* {ch:label#zeitler} *SEQian* {ch:label#dozenal} *Gamian* {ch:label#zeitler} 

`101100101101` {=ch:101100101101 .ch:Set ch:binary}=`0o5455` {ch:octal} - [760] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +3** {label}. Also known as *Lylian* {ch:label#zeitler} *SEBian* {ch:label#dozenal} *Katothian* {ch:label#zeitler} 

`101101001101` {=ch:101101001101 .ch:Set ch:binary}=`0o5515` {ch:octal} - [761] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +** {label}. Also known as *Hungarian Major 5th Mode* {ch:label#western} *Alternating Heptamode 3rd Rotation* {ch:label#western} *Katothian* {ch:label#zeitler} *SAHian* {ch:label#dozenal} *Lylian* {ch:label#zeitler} 

`101101100101` {=ch:101101100101 .ch:Set ch:binary}=`0o5545` {ch:octal} - [762] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 5** {label}. Also known as *Jeths' Mode* {ch:label#composer} *Gamian* {ch:label#zeitler} *QURian* {ch:label#dozenal} *Kocrian* {ch:label#zeitler} 

`101101101001` {=ch:101101101001 .ch:Set ch:binary}=`0o5551` {ch:octal} - [763] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic Minor 5** {label}. Also known as *Locrian 2 7* {ch:label#western_altered} *Harmonic minor 5* {ch:label#bedwell} *Hungarian Major 3rd Mode* {ch:label#western} *Alternating Heptamode 1st Rotation* {ch:label#western} *Phrydian* {ch:label#zeitler} *OSUian* {ch:label#dozenal} *Pogian* {ch:label#zeitler} 

`101101101100` {=ch:101101101100 .ch:Set ch:binary}=`0o5554` {ch:octal} - [764] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 27** {label}. Also known as *Moravian Pistalkova* {ch:label#east_european} *Locrian 2 7* {ch:label#western_altered} *Hungarian Major Inverse* {ch:label#exoticisms} *Aeraptian* {ch:label#zeitler} *FICian* {ch:label#dozenal} 

`110010110110` {=ch:110010110110 .ch:Set ch:binary}=`0o6266` {ch:octal} - [765] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 72** {label}. Also known as *Mela Ramapriya* {ch:label#carnatic} *Raga Ramamanohari* {ch:label#carnatic} *Romanian Major* {ch:label#exoticisms} *Petrushka* {ch:label#composer} *Epalian* {ch:label#zeitler} *KUHian* {ch:label#dozenal} *Ramapriya* {ch:label#melakarta} *52nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110100110110` {=ch:110100110110 .ch:Set ch:binary}=`0o6466` {ch:octal} - [766] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 24** {label}. Also known as *Mela Sadvidhamargini* {ch:label#carnatic} *Survarnangi* {ch:label#carnatic} *Raga Sthavarajam* {ch:label#carnatic} *Hungarian Major 6th Mode* {ch:label#western} *Alternating Heptamode 4th Rotation* {ch:label#western} *Tivravahini* {ch:label#unknown} *Phrylian* {ch:label#zeitler} *KOCian* {ch:label#dozenal} *Shadvidamargini* {ch:label#melakarta} *46th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110110010110` {=ch:110110010110 .ch:Set ch:binary}=`0o6626` {ch:octal} - [767] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 24** {label}. Also known as *Kathian* {ch:label#zeitler} *KIYian* {ch:label#dozenal} 

`110110100110` {=ch:110110100110 .ch:Set ch:binary}=`0o6646` {ch:octal} - [768] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6** {label}. Also known as *Hungarian Major 4th Mode* {ch:label#western} *Alternating Heptamode 2nd Rotation* {ch:label#western} *Zyptian* {ch:label#zeitler} *KALian* {ch:label#dozenal} 

`110110110010` {=ch:110110110010 .ch:Set ch:binary}=`0o6662` {ch:octal} - [769] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6** {label}. Also known as *Epylian* {ch:label#zeitler} *HOSian* {ch:label#dozenal} 

`110110110100` {=ch:110110110100 .ch:Set ch:binary}=`0o6664` {ch:octal} - [770] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alternating Heptamode** {label}. Also known as *Hungarian Major 2nd Mode* {ch:label#western} *Alt 67* {ch:label#bedwell} *Ionorian* {ch:label#zeitler} *EMOian* {ch:label#dozenal} 

`100011011101` {=ch:100011011101 .ch:Set ch:binary}=`0o4335` {ch:octal} - [771] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +324** {label}. Also known as *Stythian* {ch:label#zeitler} *SULian* {ch:label#dozenal} *Pygian* {ch:label#zeitler} 

`100100111011` {=ch:100100111011 .ch:Set ch:binary}=`0o4473` {ch:octal} - [772] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 34** {label}. Also known as *Stalian* {ch:label#zeitler} *WASian* {ch:label#dozenal} *Kataptian* {ch:label#zeitler} 

`100111011100` {=ch:100111011100 .ch:Set ch:binary}=`0o4734` {ch:octal} - [773] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Yagapriya** {label}. Also known as *Raga Kalahamsa* {ch:label#carnatic} *Ionian 627* {ch:label#bedwell} *Stoptian* {ch:label#zeitler} *FUXian* {ch:label#dozenal} *Yagapriya* {ch:label#melakarta} *31st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101100011011` {=ch:101100011011 .ch:Set ch:binary}=`0o5433` {ch:octal} - [774] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +64** {label}. Also known as *Monian* {ch:label#zeitler} *VUJian* {ch:label#dozenal} *Sorian* {ch:label#zeitler} 

`101110010011` {=ch:101110010011 .ch:Set ch:binary}=`0o5623` {ch:octal} - [775] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 64** {label}. Also known as *Aeolaptian* {ch:label#zeitler} *UFUian* {ch:label#dozenal} *Bygian* {ch:label#zeitler} 

`101110110001` {=ch:101110110001 .ch:Set ch:binary}=`0o5661` {ch:octal} - [776] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nomadic minor** {label}. Also known as *Alt 276* {ch:label#bedwell} *Pygian* {ch:label#zeitler} *NUPian* {ch:label#dozenal} *Stythian* {ch:label#zeitler} 

`110001101110` {=ch:110001101110 .ch:Set ch:binary}=`0o6156` {ch:octal} - [777] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+23** {label}. Also known as *Thalian* {ch:label#zeitler} *LORian* {ch:label#dozenal} 

`110010011101` {=ch:110010011101 .ch:Set ch:binary}=`0o6235` {ch:octal} - [778] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +24** {label}. Also known as *Bygian* {ch:label#zeitler} *SOSian* {ch:label#dozenal} *Aeolaptian* {ch:label#zeitler} 

`110110001101` {=ch:110110001101 .ch:Set ch:binary}=`0o6615` {ch:octal} - [779] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 45** {label}. Also known as *Sorian* {ch:label#zeitler} *RUXian* {ch:label#dozenal} *Monian* {ch:label#zeitler} 

`110111001001` {=ch:110111001001 .ch:Set ch:binary}=`0o6711` {ch:octal} - [780] {ch:chroma/stabilityIndex ^^xsd:integer}. **Unorthodox** {label}. Also known as *Alt 75* {ch:label#bedwell} *Kataptian* {ch:label#zeitler} *OLUian* {ch:label#dozenal} *Stalian* {ch:label#zeitler} 

`110111011000` {=ch:110111011000 .ch:Set ch:binary}=`0o6730` {ch:octal} - [781] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 567** {label}. Also known as *Kothian* {ch:label#zeitler} *COFian* {ch:label#dozenal} 

`111001001110` {=ch:111001001110 .ch:Set ch:binary}=`0o7116` {ch:octal} - [782] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +23** {label}. Also known as *Pothian* {ch:label#zeitler} *LEGian* {ch:label#dozenal} 

`111011000110` {=ch:111011000110 .ch:Set ch:binary}=`0o7306` {ch:octal} - [783] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 635** {label}. Also known as *Rodian* {ch:label#zeitler} *JUQian* {ch:label#dozenal} 

`111011100100` {=ch:111011100100 .ch:Set ch:binary}=`0o7344` {ch:octal} - [784] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 64** {label}. Also known as *Zygian* {ch:label#zeitler} *DUQian* {ch:label#dozenal} 

`101010101011` {=ch:101010101011 .ch:Set ch:binary}=`0o5253` {ch:octal} - [785] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +6** {label}. Also known as *Leading Whole Tone* {ch:label#western} *Aeolynian* {ch:label#zeitler} *VIZian* {ch:label#dozenal} *Thydian* {ch:label#zeitler} 

`101010101110` {=ch:101010101110 .ch:Set ch:binary}=`0o5256` {ch:octal} - [786] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+** {label}. Also known as *Aeroptian* {ch:label#zeitler} *LIJian* {ch:label#dozenal} 

`101010111010` {=ch:101010111010 .ch:Set ch:binary}=`0o5272` {ch:octal} - [787] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian Minor** {label}. Also known as *Minor Lydian* {ch:label#western} *Risabhapriya* {ch:label#carnatic} *Mela Risabhapriya* {ch:label#carnatic} *Raga Ratipriya* {ch:label#carnatic} *Phryrian* {ch:label#zeitler} *JEHian* {ch:label#dozenal} *Rishabhapriya* {ch:label#melakarta} *62nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011101010` {=ch:101011101010 .ch:Set ch:binary}=`0o5352` {ch:octal} - [788] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian** {label}. Also known as *Arabian (b)* {ch:label#exoticisms} *Gothian* {ch:label#zeitler} *IRGian* {ch:label#dozenal} 

`101110101010` {=ch:101110101010 .ch:Set ch:binary}=`0o5652` {ch:octal} - [789] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2** {label}. Also known as *Storian* {ch:label#zeitler} *ILUian* {ch:label#dozenal} 

`110101010101` {=ch:110101010101 .ch:Set ch:binary}=`0o6525` {ch:octal} - [790] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major** {label}. Also known as *Phrygian Major* {ch:label#western} *Mela Kokilapriya* {ch:label#carnatic} *Raga Kokilaravam* {ch:label#carnatic} *Thydian* {ch:label#zeitler} *REGian* {ch:label#dozenal} *Kokilapriya* {ch:label#melakarta} *11th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aeolynian* {ch:label#zeitler} 

`111010101010` {=ch:111010101010 .ch:Set ch:binary}=`0o7252` {ch:octal} - [791] {ch:chroma/stabilityIndex ^^xsd:integer}. **Leading Whole-Tone Inverse** {label}. Also known as *Alt 3* {ch:label#bedwell} *Pyptian* {ch:label#zeitler} *IGRian* {ch:label#dozenal} 

`100101010111` {=ch:100101010111 .ch:Set ch:binary}=`0o4527` {ch:octal} - [792] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 45** {label}. Also known as *Phraptian* {ch:label#zeitler} *YACian* {ch:label#dozenal} *Molian* {ch:label#zeitler} 

`100111101010` {=ch:100111101010 .ch:Set ch:binary}=`0o4752` {ch:octal} - [793] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 2** {label}. Also known as *Pagian* {ch:label#zeitler} *IPOian* {ch:label#dozenal} 

`101001111010` {=ch:101001111010 .ch:Set ch:binary}=`0o5172` {ch:octal} - [794] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian minor 3** {label}. Also known as *Ragian* {ch:label#zeitler} *JIRian* {ch:label#dozenal} 

`101010011110` {=ch:101010011110 .ch:Set ch:binary}=`0o5236` {ch:octal} - [795] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +4** {label}. Also known as *Aeranian* {ch:label#zeitler} *LUWian* {ch:label#dozenal} 

`101010100111` {=ch:101010100111 .ch:Set ch:binary}=`0o5247` {ch:octal} - [796] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 65** {label}. Also known as *Mothian* {ch:label#zeitler} *WUBian* {ch:label#dozenal} *Pylian* {ch:label#zeitler} 

`101010111100` {=ch:101010111100 .ch:Set ch:binary}=`0o5274` {ch:octal} - [797] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Kantamani** {label}. Also known as *Raga Kuntala* {ch:label#carnatic} *Srutiranjani* {ch:label#carnatic} *Lydian 67* {ch:label#bedwell} *Bacrian* {ch:label#zeitler} *GANian* {ch:label#dozenal} *Kantamani* {ch:label#melakarta} *61st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011110010` {=ch:101011110010 .ch:Set ch:binary}=`0o5362` {ch:octal} - [798] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 6** {label}. Also known as *Katythian* {ch:label#zeitler} *HUJian* {ch:label#dozenal} 

`101111001010` {=ch:101111001010 .ch:Set ch:binary}=`0o5712` {ch:octal} - [799] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 25** {label}. Also known as *Madian* {ch:label#zeitler} *ICLian* {ch:label#dozenal} 

`110010101011` {=ch:110010101011 .ch:Set ch:binary}=`0o6253` {ch:octal} - [800] {ch:chroma/stabilityIndex ^^xsd:integer}. **Enigmatic** {label}. Also known as *Enigmatic Ascending* {ch:label#western} *Verdi's Scala Enigmatica Ascending* {ch:label#composer} *Vishvambhari* {ch:label#carnatic} *Ionathian* {ch:label#zeitler} *VIYian* {ch:label#dozenal} *Staptian* {ch:label#zeitler} 

`110101010011` {=ch:110101010011 .ch:Set ch:binary}=`0o6523` {ch:octal} - [801] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 6** {label}. Also known as *Mela Rupavati* {ch:label#carnatic} *Rupavathi* {ch:label#carnatic} *Staptian* {ch:label#zeitler} *UTRian* {ch:label#dozenal} *Rupavati* {ch:label#melakarta} *12th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionathian* {ch:label#zeitler} 

`111001010101` {=ch:111001010101 .ch:Set ch:binary}=`0o7125` {ch:octal} - [802] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 3** {label}. Also known as *Mela Manavati* {ch:label#melakarta} *Manavati* {ch:label#melakarta} *Manavathi* {ch:label#carnatic} *Pylian* {ch:label#zeitler} *REDian* {ch:label#dozenal} *5th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Mothian* {ch:label#zeitler} 

`111010101001` {=ch:111010101001 .ch:Set ch:binary}=`0o7251` {ch:octal} - [803] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phlegmatic** {label}. Also known as *Alt 73* {ch:label#bedwell} *Molian* {ch:label#zeitler} *OPOian* {ch:label#dozenal} *Phraptian* {ch:label#zeitler} 

`111100101010` {=ch:111100101010 .ch:Set ch:binary}=`0o7452` {ch:octal} - [804] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 34** {label}. Also known as *Aerygian* {ch:label#zeitler} *IHUian* {ch:label#dozenal} 

`111101010100` {=ch:111101010100 .ch:Set ch:binary}=`0o7524` {ch:octal} - [805] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 34567** {label}. Also known as *Aeolythian* {ch:label#zeitler} *EFOian* {ch:label#dozenal} 

`100101110101` {=ch:100101110101 .ch:Set ch:binary}=`0o4565` {ch:octal} - [806] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 23** {label}. Also known as *Eporian* {ch:label#zeitler} *ROSian* {ch:label#dozenal} *Malian* {ch:label#zeitler} 

`100110101110` {=ch:100110101110 .ch:Set ch:binary}=`0o4656` {ch:octal} - [807] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+2** {label}. Also known as *Korian* {ch:label#zeitler} *LILian* {ch:label#dozenal} 

`101001101011` {=ch:101001101011 .ch:Set ch:binary}=`0o5153` {ch:octal} - [808] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +36** {label}. Also known as *Marian* {ch:label#zeitler} *VIKian* {ch:label#dozenal} *Byrian* {ch:label#zeitler} 

`101011001011` {=ch:101011001011 .ch:Set ch:binary}=`0o5313` {ch:octal} - [809] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +6** {label}. Also known as *Katanian* {ch:label#zeitler} *VEGian* {ch:label#dozenal} *Manian* {ch:label#zeitler} 

`101011101001` {=ch:101011101001 .ch:Set ch:binary}=`0o5351` {ch:octal} - [810] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic Major 5** {label}. Also known as *Harm. Maj 5* {ch:label#bedwell} *Malian* {ch:label#zeitler} *OTOian* {ch:label#dozenal} *Eporian* {ch:label#zeitler} 

`101100101110` {=ch:101100101110 .ch:Set ch:binary}=`0o5456` {ch:octal} - [811] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+3** {label}. Also known as *Katyrian* {ch:label#zeitler} *THOian* {ch:label#dozenal} 

`101110100110` {=ch:101110100110 .ch:Set ch:binary}=`0o5646` {ch:octal} - [812] {ch:chroma/stabilityIndex ^^xsd:integer}. **Synian** {label}. Also known as *KAMian* {ch:label#dozenal} 

`101110101100` {=ch:101110101100 .ch:Set ch:binary}=`0o5654` {ch:octal} - [813] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 27** {label}. Also known as *Rylian* {ch:label#zeitler} *FISian* {ch:label#dozenal} 

`110010111010` {=ch:110010111010 .ch:Set ch:binary}=`0o6272` {ch:octal} - [814] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian minor 2** {label}. Also known as *Namanarayani* {ch:label#melakarta} *Namanrayani* {ch:label#carnatic} *Mela Namanarayani* {ch:label#carnatic} *Raga Narmada* {ch:label#carnatic} *Pratapa* {ch:label#unknown} *Harsh Major-Minor* {ch:label#unknown} *Rynian* {ch:label#zeitler} *JEGian* {ch:label#dozenal} *50th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110100110101` {=ch:110100110101 .ch:Set ch:binary}=`0o6465` {ch:octal} - [815] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 4** {label}. Also known as *Mela Suvarnangi* {ch:label#carnatic} *Raga Sauviram* {ch:label#carnatic} *Manian* {ch:label#zeitler} *RIZian* {ch:label#dozenal} *Suvarnangi* {ch:label#melakarta} *47th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Katanian* {ch:label#zeitler} 

`110101100101` {=ch:110101100101 .ch:Set ch:binary}=`0o6545` {ch:octal} - [816] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 5** {label}. Also known as *Neapoitan Major 5* {ch:label#bedwell} *Byrian* {ch:label#zeitler} *QUQian* {ch:label#dozenal} *Marian* {ch:label#zeitler} 

`110101110100` {=ch:110101110100 .ch:Set ch:binary}=`0o6564` {ch:octal} - [817] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 67** {label}. Also known as *Lynian* {ch:label#zeitler} *ERGian* {ch:label#dozenal} 

`111010011010` {=ch:111010011010 .ch:Set ch:binary}=`0o7232` {ch:octal} - [818] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phragian** {label}. Also known as *ITOian* {ch:label#dozenal} 

`111010110010` {=ch:111010110010 .ch:Set ch:binary}=`0o7262` {ch:octal} - [819] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 36** {label}. Also known as *Epaptian* {ch:label#zeitler} *HOQian* {ch:label#dozenal} 

`100011011011` {=ch:100011011011 .ch:Set ch:binary}=`0o4333` {ch:octal} - [820] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 24** {label}. Also known as *Stygian* {ch:label#zeitler} *WADian* {ch:label#dozenal} *Padian* {ch:label#zeitler} 

`100011101101` {=ch:100011101101 .ch:Set ch:binary}=`0o4355` {ch:octal} - [821] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +32** {label}. Also known as *Aeolathian* {ch:label#zeitler} *UTLian* {ch:label#dozenal} *Aerogian* {ch:label#zeitler} 

`100101111001` {=ch:100101111001 .ch:Set ch:binary}=`0o4571` {ch:octal} - [822] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 623** {label}. Also known as *Laptian* {ch:label#zeitler} *POPian* {ch:label#dozenal} *Rorian* {ch:label#zeitler} 

`100110010111` {=ch:100110010111 .ch:Set ch:binary}=`0o4627` {ch:octal} - [823] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2645** {label}. Also known as *Phrocrian* {ch:label#zeitler} *XUQian* {ch:label#dozenal} *Bothian* {ch:label#zeitler} 

`100110011110` {=ch:100110011110 .ch:Set ch:binary}=`0o4636` {ch:octal} - [824] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +24** {label}. Also known as *Zarian* {ch:label#zeitler} *LUYian* {ch:label#dozenal} 

`100111101001` {=ch:100111101001 .ch:Set ch:binary}=`0o4751` {ch:octal} - [825] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harm. Maj 52** {label}. Also known as *Rorian* {ch:label#zeitler} *OBBian* {ch:label#dozenal} *Laptian* {ch:label#zeitler} 

`101001100111` {=ch:101001100111 .ch:Set ch:binary}=`0o5147` {ch:octal} - [826] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 365** {label}. Also known as *Kodian* {ch:label#zeitler} *XAKian* {ch:label#dozenal} *Lalian* {ch:label#zeitler} 

`101100011101` {=ch:101100011101 .ch:Set ch:binary}=`0o5435` {ch:octal} - [827] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +4** {label}. Also known as *Thygian* {ch:label#zeitler} *SOPian* {ch:label#dozenal} *Baptian* {ch:label#zeitler} 

`101101100011` {=ch:101101100011 .ch:Set ch:binary}=`0o5543` {ch:octal} - [828] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 56** {label}. Also known as *Rolian* {ch:label#zeitler} *TUWian* {ch:label#dozenal} *Aeolydian* {ch:label#zeitler} 

`101101110001` {=ch:101101110001 .ch:Set ch:binary}=`0o5561` {ch:octal} - [829] {ch:chroma/stabilityIndex ^^xsd:integer}. **Supine** {label}. Also known as *Locrian 276* {ch:label#bedwell} *Aerogian* {ch:label#zeitler} *NUYian* {ch:label#dozenal} *Aeolathian* {ch:label#zeitler} 

`101110001101` {=ch:101110001101 .ch:Set ch:binary}=`0o5615` {ch:octal} - [830] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +4** {label}. Also known as *Baptian* {ch:label#zeitler} *RUYian* {ch:label#dozenal} *Thygian* {ch:label#zeitler} 

`101111001100` {=ch:101111001100 .ch:Set ch:binary}=`0o5714` {ch:octal} - [831] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 257** {label}. Also known as *Lygian* {ch:label#zeitler} *FEYian* {ch:label#dozenal} 

`110001101101` {=ch:110001101101 .ch:Set ch:binary}=`0o6155` {ch:octal} - [832] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian +23** {label}. Also known as *Aeolydian* {ch:label#zeitler} *ARGian* {ch:label#dozenal} *Rolian* {ch:label#zeitler} 

`110001110110` {=ch:110001110110 .ch:Set ch:binary}=`0o6166` {ch:octal} - [833] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 723** {label}. Also known as *Katalian* {ch:label#zeitler} *KURian* {ch:label#dozenal} 

`110010111100` {=ch:110010111100 .ch:Set ch:binary}=`0o6274` {ch:octal} - [834] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Dhavalambari** {label}. Also known as *Foulds' Mantra Of Will Scale* {ch:label#composer} *Thogian* {ch:label#zeitler} *GAMian* {ch:label#dozenal} *Dhavalambari* {ch:label#melakarta} *49th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110011001011` {=ch:110011001011 .ch:Set ch:binary}=`0o6313` {ch:octal} - [835] {ch:chroma/stabilityIndex ^^xsd:integer}. **Verdi's Scala Enigmatica Descending** {label}. Also known as *Ionian +26* {ch:label#bedwell} *Verdi's Enigmatic Descending* {ch:label#western} *Enigmatic Decending* {ch:label#western} *Sothian* {ch:label#zeitler} *VEFian* {ch:label#dozenal} *Katadian* {ch:label#zeitler} 

`110011110100` {=ch:110011110100 .ch:Set ch:binary}=`0o6364` {ch:octal} - [836] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2567** {label}. Also known as *Phrythian* {ch:label#zeitler} *ESPian* {ch:label#dozenal} 

`110100110011` {=ch:110100110011 .ch:Set ch:binary}=`0o6463` {ch:octal} - [837] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Divyamani** {label}. Also known as *Dhivyamani* {ch:label#carnatic} *Enigmatic min* {ch:label#bedwell} *Katadian* {ch:label#zeitler} *UBSian* {ch:label#dozenal} *Divyamani* {ch:label#melakarta} *48th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Sothian* {ch:label#zeitler} 

`110110001110` {=ch:110110001110 .ch:Set ch:binary}=`0o6616` {ch:octal} - [838] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 65** {label}. Also known as *Pydian* {ch:label#zeitler} *LEYian* {ch:label#dozenal} 

`110110110001` {=ch:110110110001 .ch:Set ch:binary}=`0o6661` {ch:octal} - [839] {ch:chroma/stabilityIndex ^^xsd:integer}. **Exotic** {label}. Also known as *Alt 76* {ch:label#bedwell} *Padian* {ch:label#zeitler} *NUNian* {ch:label#dozenal} *Stygian* {ch:label#zeitler} 

`110110111000` {=ch:110110111000 .ch:Set ch:binary}=`0o6670` {ch:octal} - [840] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 67** {label}. Also known as *Aeolygian* {ch:label#zeitler} *CUYian* {ch:label#dozenal} 

`110111000110` {=ch:110111000110 .ch:Set ch:binary}=`0o6706` {ch:octal} - [841] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 65** {label}. Also known as *Dacrian* {ch:label#zeitler} *AGRian* {ch:label#dozenal} 

`111000110110` {=ch:111000110110 .ch:Set ch:binary}=`0o7066` {ch:octal} - [842] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 723** {label}. Also known as *Mela Navanitam* {ch:label#carnatic} *Navanitham* {ch:label#carnatic} *Raga Nabhomani* {ch:label#carnatic} *Dagian* {ch:label#zeitler} *KOZian* {ch:label#dozenal} *Navaneetam* {ch:label#melakarta} *40th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111001100101` {=ch:111001100101 .ch:Set ch:binary}=`0o7145` {ch:octal} - [843] {ch:chroma/stabilityIndex ^^xsd:integer}. **Supine minor** {label}. Also known as *Locrian 673* {ch:label#bedwell} *Lalian* {ch:label#zeitler} *QONian* {ch:label#dozenal} *Kodian* {ch:label#zeitler} 

`111010011001` {=ch:111010011001 .ch:Set ch:binary}=`0o7231` {ch:octal} - [844] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bohemian minor** {label}. Also known as *Alt 573* {ch:label#bedwell} *Bothian* {ch:label#zeitler} *PAQian* {ch:label#dozenal} *Phrocrian* {ch:label#zeitler} 

`111011011000` {=ch:111011011000 .ch:Set ch:binary}=`0o7330` {ch:octal} - [845] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 74** {label}. Also known as *Bythian* {ch:label#zeitler} *COCian* {ch:label#dozenal} 

`111100110010` {=ch:111100110010 .ch:Set ch:binary}=`0o7462` {ch:octal} - [846] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 346** {label}. Also known as *Logian* {ch:label#zeitler} *HILian* {ch:label#dozenal} 

`111101001100` {=ch:111101001100 .ch:Set ch:binary}=`0o7514` {ch:octal} - [847] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 3457** {label}. Also known as *Bolian* {ch:label#zeitler} *FAQian* {ch:label#dozenal} 

`100010110011` {=ch:100010110011 .ch:Set ch:binary}=`0o4263` {ch:octal} - [848] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vijayavasanta** {label}. Also known as *Katythimic* {ch:label#zeitler} *UNOian* {ch:label#dozenal} *Katadimic* {ch:label#zeitler} 

`100011001011` {=ch:100011001011 .ch:Set ch:binary}=`0o4313` {ch:octal} - [849] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phralimic** {label}. Also known as *VEDian* {ch:label#dozenal} *Zodimic* {ch:label#zeitler} 

`100011100110` {=ch:100011100110 .ch:Set ch:binary}=`0o4346` {ch:octal} - [850] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bolimic** {label}. Also known as *KEYian* {ch:label#dozenal} 

`100011101001` {=ch:100011101001 .ch:Set ch:binary}=`0o4351` {ch:octal} - [851] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kanimic** {label}. Also known as *OLVian* {ch:label#dozenal} *Rathimic* {ch:label#zeitler} 

`100101110001` {=ch:100101110001 .ch:Set ch:binary}=`0o4561` {ch:octal} - [852] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rathimic** {label}. Also known as *NUWian* {ch:label#dozenal} *Kanimic* {ch:label#zeitler} 

`100110001110` {=ch:100110001110 .ch:Set ch:binary}=`0o4616` {ch:octal} - [853] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrythimic** {label}. Also known as *LEXian* {ch:label#dozenal} 

`100110100011` {=ch:100110100011 .ch:Set ch:binary}=`0o4643` {ch:octal} - [854] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kodimic** {label}. Also known as *TUKian* {ch:label#dozenal} *Morimic* {ch:label#zeitler} 

`100111000101` {=ch:100111000101 .ch:Set ch:binary}=`0o4705` {ch:octal} - [855] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pylimic** {label}. Also known as *QELian* {ch:label#dozenal} *Ralimic* {ch:label#zeitler} 

`101000111001` {=ch:101000111001 .ch:Set ch:binary}=`0o5071` {ch:octal} - [856] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ralimic** {label}. Also known as *PISian* {ch:label#dozenal} *Pylimic* {ch:label#zeitler} 

`101001100011` {=ch:101001100011 .ch:Set ch:binary}=`0o5143` {ch:octal} - [857] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zarimic** {label}. Also known as *TURian* {ch:label#dozenal} *Katynimic* {ch:label#zeitler} 

`101100111000` {=ch:101100111000 .ch:Set ch:binary}=`0o5470` {ch:octal} - [858] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Syamalam** {label}. Also known as *Madimic* {ch:label#zeitler} *CUQian* {ch:label#dozenal} 

`101110001100` {=ch:101110001100 .ch:Set ch:binary}=`0o5614` {ch:octal} - [859] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katocrimic** {label}. Also known as *FAFian* {ch:label#dozenal} 

`110001011001` {=ch:110001011001 .ch:Set ch:binary}=`0o6131` {ch:octal} - [860] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Padi** {label}. Also known as *Morimic* {ch:label#zeitler} *PEXian* {ch:label#dozenal} *Kodimic* {ch:label#zeitler} 

`110001100101` {=ch:110001100101 .ch:Set ch:binary}=`0o6145` {ch:octal} - [861] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katynimic** {label}. Also known as *QOLian* {ch:label#dozenal} *Zarimic* {ch:label#zeitler} 

`110001110100` {=ch:110001110100 .ch:Set ch:binary}=`0o6164` {ch:octal} - [862] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rorimic** {label}. Also known as *EPLian* {ch:label#dozenal} 

`110010111000` {=ch:110010111000 .ch:Set ch:binary}=`0o6270` {ch:octal} - [863] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Dhavalangam** {label}. Also known as *Phrogimic* {ch:label#zeitler} *CUTian* {ch:label#dozenal} 

`110011010001` {=ch:110011010001 .ch:Set ch:binary}=`0o6321` {ch:octal} - [864] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Gaula** {label}. Also known as *Katadimic* {ch:label#zeitler} *NOPian* {ch:label#dozenal} *Katythimic* {ch:label#zeitler} 

`110011100010` {=ch:110011100010 .ch:Set ch:binary}=`0o6342` {ch:octal} - [865] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerygimic** {label}. Also known as *HAGian* {ch:label#dozenal} 

`110100011100` {=ch:110100011100 .ch:Set ch:binary}=`0o6434` {ch:octal} - [866] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tholimic** {label}. Also known as *FOVian* {ch:label#dozenal} 

`110100110001` {=ch:110100110001 .ch:Set ch:binary}=`0o6461` {ch:octal} - [867] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zodimic** {label}. Also known as *NODian* {ch:label#dozenal} *Phralimic* {ch:label#zeitler} 

`111000101100` {=ch:111000101100 .ch:Set ch:binary}=`0o7054` {ch:octal} - [868] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionathimic** {label}. Also known as *FEFian* {ch:label#dozenal} 

`111000110010` {=ch:111000110010 .ch:Set ch:binary}=`0o7062` {ch:octal} - [869] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phryptimic** {label}. Also known as *HIGian* {ch:label#dozenal} 

`111001101000` {=ch:111001101000 .ch:Set ch:binary}=`0o7150` {ch:octal} - [870] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bothimic** {label}. Also known as *CEFian* {ch:label#dozenal} 

`111010011000` {=ch:111010011000 .ch:Set ch:binary}=`0o7230` {ch:octal} - [871] {ch:chroma/stabilityIndex ^^xsd:integer}. **All-Trichord Hexachord** {label}. Also known as *Zylimic* {ch:label#zeitler} *CIJian* {ch:label#dozenal} 

`100001010011` {=ch:100001010011 .ch:Set ch:binary}=`0o4123` {ch:octal} - [872] {ch:chroma/stabilityIndex ^^xsd:integer}. **UNBian** {label}.

`100001110010` {=ch:100001110010 .ch:Set ch:binary}=`0o4162` {ch:octal} - [873] {ch:chroma/stabilityIndex ^^xsd:integer}. **HOWian** {label}.

`100101000011` {=ch:100101000011 .ch:Set ch:binary}=`0o4503` {ch:octal} - [874] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIGian** {label}.

`100111000010` {=ch:100111000010 .ch:Set ch:binary}=`0o4702` {ch:octal} - [875] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOXian** {label}.

`101000011100` {=ch:101000011100 .ch:Set ch:binary}=`0o5034` {ch:octal} - [876] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOFian** {label}.

`101001110000` {=ch:101001110000 .ch:Set ch:binary}=`0o5160` {ch:octal} - [877] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIDian** {label}.

`110000101001` {=ch:110000101001 .ch:Set ch:binary}=`0o6051` {ch:octal} - [878] {ch:chroma/stabilityIndex ^^xsd:integer}. **OMOian** {label}.

`110010100001` {=ch:110010100001 .ch:Set ch:binary}=`0o6241` {ch:octal} - [879] {ch:chroma/stabilityIndex ^^xsd:integer}. **NAHian** {label}.

`111000010100` {=ch:111000010100 .ch:Set ch:binary}=`0o7024` {ch:octal} - [880] {ch:chroma/stabilityIndex ^^xsd:integer}. **DUZian** {label}.

`111001010000` {=ch:111001010000 .ch:Set ch:binary}=`0o7120` {ch:octal} - [881] {ch:chroma/stabilityIndex ^^xsd:integer}. **BARian** {label}.

`100010110110` {=ch:100010110110 .ch:Set ch:binary}=`0o4266` {ch:octal} - [882] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vutari** {label}. Also known as *Manimic* {ch:label#zeitler} *KOGian* {ch:label#dozenal} 

`100100101110` {=ch:100100101110 .ch:Set ch:binary}=`0o4456` {ch:octal} - [883] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thagimic** {label}. Also known as *LIBian* {ch:label#dozenal} 

`100101110100` {=ch:100101110100 .ch:Set ch:binary}=`0o4564` {ch:octal} - [884] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kolimic** {label}. Also known as *EPPian* {ch:label#dozenal} 

`101000101101` {=ch:101000101101 .ch:Set ch:binary}=`0o5055` {ch:octal} - [885] {ch:chroma/stabilityIndex ^^xsd:integer}. **Byrimic** {label}. Also known as *SEWian* {ch:label#dozenal} *Rylimic* {ch:label#zeitler} 

`101001001011` {=ch:101001001011 .ch:Set ch:binary}=`0o5113` {ch:octal} - [886] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katolimic** {label}. Also known as *VEWian* {ch:label#dozenal} *Gocrimic* {ch:label#zeitler} 

`101101000101` {=ch:101101000101 .ch:Set ch:binary}=`0o5505` {ch:octal} - [887] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rylimic** {label}. Also known as *QADian* {ch:label#dozenal} *Byrimic* {ch:label#zeitler} 

`101101101000` {=ch:101101101000 .ch:Set ch:binary}=`0o5550` {ch:octal} - [888] {ch:chroma/stabilityIndex ^^xsd:integer}. **Marimic** {label}. Also known as *CEJian* {ch:label#dozenal} 

`101110100100` {=ch:101110100100 .ch:Set ch:binary}=`0o5644` {ch:octal} - [889] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dycrimic** {label}. Also known as *HATian* {ch:label#dozenal} 

`110100010110` {=ch:110100010110 .ch:Set ch:binary}=`0o6426` {ch:octal} - [890] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Salagavarali** {label}. Also known as *Epatimic* {ch:label#zeitler} *KEPian* {ch:label#dozenal} 

`110100100101` {=ch:110100100101 .ch:Set ch:binary}=`0o6445` {ch:octal} - [891] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gocrimic** {label}. Also known as *QIWian* {ch:label#dozenal} *Katolimic* {ch:label#zeitler} 

`110110100010` {=ch:110110100010 .ch:Set ch:binary}=`0o6642` {ch:octal} - [892] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlocrian Hexamirror** {label}. Also known as *Locrimic* {ch:label#zeitler} *GUSian* {ch:label#dozenal} 

`111010010010` {=ch:111010010010 .ch:Set ch:binary}=`0o7222` {ch:octal} - [893] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epycrimic** {label}. Also known as *HECian* {ch:label#dozenal} 

`100010101011` {=ch:100010101011 .ch:Set ch:binary}=`0o4253` {ch:octal} - [894] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katanimic** {label}. Also known as *VIXian* {ch:label#dozenal} *Phrydimic* {ch:label#zeitler} 

`100011010111` {=ch:100011010111 .ch:Set ch:binary}=`0o4327` {ch:octal} - [895] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Madhuri** {label}. Also known as *Superlydian Augmented 245* {ch:label#bedwell} *Ionythian* {ch:label#zeitler} *YAHian* {ch:label#dozenal} *Lycrian* {ch:label#zeitler} 

`100011101010` {=ch:100011101010 .ch:Set ch:binary}=`0o4352` {ch:octal} - [896] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mycrimic** {label}. Also known as *INUian* {ch:label#dozenal} 

`100011110101` {=ch:100011110101 .ch:Set ch:binary}=`0o4365` {ch:octal} - [897] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 32** {label}. Also known as *Zogian* {ch:label#zeitler} *ROXian* {ch:label#dozenal} *Gorian* {ch:label#zeitler} 

`101000111010` {=ch:101000111010 .ch:Set ch:binary}=`0o5072` {ch:octal} - [898] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Jaganmohanam** {label}. Also known as *Phrylimic* {ch:label#zeitler} *JEXian* {ch:label#dozenal} 

`101010001110` {=ch:101010001110 .ch:Set ch:binary}=`0o5216` {ch:octal} - [899] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katothimic** {label}. Also known as *LAVian* {ch:label#dozenal} 

`101010100011` {=ch:101010100011 .ch:Set ch:binary}=`0o5243` {ch:octal} - [900] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyptimic** {label}. Also known as *GRUian* {ch:label#dozenal} *Epylimic* {ch:label#zeitler} 

`101010111000` {=ch:101010111000 .ch:Set ch:binary}=`0o5270` {ch:octal} - [901] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katyrimic** {label}. Also known as *CUVian* {ch:label#dozenal} 

`101011000111` {=ch:101011000111 .ch:Set ch:binary}=`0o5307` {ch:octal} - [902] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 65** {label}. Also known as *Raga Rageshri* {ch:label#carnatic} *Kygian* {ch:label#zeitler} *WUHian* {ch:label#dozenal} *Aeraphian* {ch:label#zeitler} 

`101011100010` {=ch:101011100010 .ch:Set ch:binary}=`0o5342` {ch:octal} - [903] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rynimic** {label}. Also known as *HAHian* {ch:label#dozenal} 

`101011110001` {=ch:101011110001 .ch:Set ch:binary}=`0o5361` {ch:octal} - [904] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bucolic** {label}. Also known as *Ionian 56* {ch:label#bedwell} *Gorian* {ch:label#zeitler} *OTTian* {ch:label#dozenal} *Zogian* {ch:label#zeitler} 

`101100011110` {=ch:101100011110 .ch:Set ch:binary}=`0o5436` {ch:octal} - [905] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian +4** {label}. Also known as *Mocrian* {ch:label#zeitler} *LURian* {ch:label#dozenal} 

`101110001010` {=ch:101110001010 .ch:Set ch:binary}=`0o5612` {ch:octal} - [906] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pogimic** {label}. Also known as *IBUian* {ch:label#dozenal} 

`101111000110` {=ch:101111000110 .ch:Set ch:binary}=`0o5706` {ch:octal} - [907] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 45** {label}. Also known as *Aeolodian* {ch:label#zeitler} *JUTian* {ch:label#dozenal} 

`110001010101` {=ch:110001010101 .ch:Set ch:binary}=`0o6125` {ch:octal} - [908] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Jivantika** {label}. Also known as *Epylimic* {ch:label#zeitler} *REBian* {ch:label#dozenal} *Zyptimic* {ch:label#zeitler} 

`110001101011` {=ch:110001101011 .ch:Set ch:binary}=`0o6153` {ch:octal} - [909] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +3** {label}. Also known as *Zacrian* {ch:label#zeitler} *VIJian* {ch:label#dozenal} *Daptian* {ch:label#zeitler} 

`110001111010` {=ch:110001111010 .ch:Set ch:binary}=`0o6172` {ch:octal} - [910] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7263** {label}. Also known as *Zynian* {ch:label#zeitler} *JEQian* {ch:label#dozenal} 

`110101010001` {=ch:110101010001 .ch:Set ch:binary}=`0o6521` {ch:octal} - [911] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrydimic** {label}. Also known as *NIKian* {ch:label#dozenal} *Katanimic* {ch:label#zeitler} 

`110101100011` {=ch:110101100011 .ch:Set ch:binary}=`0o6543` {ch:octal} - [912] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 76** {label}. Also known as *Daptian* {ch:label#zeitler} *TUVian* {ch:label#dozenal} *Zacrian* {ch:label#zeitler} 

`110101111000` {=ch:110101111000 .ch:Set ch:binary}=`0o6570` {ch:octal} - [913] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 67** {label}. Also known as *Aeolyrian* {ch:label#zeitler} *DAHian* {ch:label#dozenal} 

`111000101010` {=ch:111000101010 .ch:Set ch:binary}=`0o7052` {ch:octal} - [914] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeraptimic** {label}. Also known as *IFFian* {ch:label#dozenal} 

`111000110101` {=ch:111000110101 .ch:Set ch:binary}=`0o7065` {ch:octal} - [915] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 23** {label}. Also known as *Mela Pavani* {ch:label#carnatic} *Raga Kumbhini* {ch:label#carnatic} *Aeraphian* {ch:label#zeitler} *RIXian* {ch:label#dozenal} *Pavani* {ch:label#melakarta} *41st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kygian* {ch:label#zeitler} 

`111010101000` {=ch:111010101000 .ch:Set ch:binary}=`0o7250` {ch:octal} - [916] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionorimic** {label}. Also known as *CAVian* {ch:label#dozenal} 

`111010110001` {=ch:111010110001 .ch:Set ch:binary}=`0o7261` {ch:octal} - [917] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phlegmatic minor** {label}. Also known as *Alt 736* {ch:label#bedwell} *Lycrian* {ch:label#zeitler} *NULian* {ch:label#dozenal} *Ionythian* {ch:label#zeitler} 

`111100011010` {=ch:111100011010 .ch:Set ch:binary}=`0o7432` {ch:octal} - [918] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 534** {label}. Also known as *Doptian* {ch:label#zeitler} *ISUian* {ch:label#dozenal} 

`111101011000` {=ch:111101011000 .ch:Set ch:binary}=`0o7530` {ch:octal} - [919] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 7** {label}. Also known as *Epyrian* {ch:label#zeitler} *COXian* {ch:label#dozenal} 

`100001100101` {=ch:100001100101 .ch:Set ch:binary}=`0o4145` {ch:octal} - [920] {ch:chroma/stabilityIndex ^^xsd:integer}. **QOKian** {label}.

`100001101001` {=ch:100001101001 .ch:Set ch:binary}=`0o4151` {ch:octal} - [921] {ch:chroma/stabilityIndex ^^xsd:integer}. **OROian** {label}.

`100101100001` {=ch:100101100001 .ch:Set ch:binary}=`0o4541` {ch:octal} - [922] {ch:chroma/stabilityIndex ^^xsd:integer}. **NAVian** {label}.

`100101100111` {=ch:100101100111 .ch:Set ch:binary}=`0o4547` {ch:octal} - [923] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 5** {label}. Also known as *Katocrian* {ch:label#zeitler} *XEMian* {ch:label#dozenal} *Zylian* {ch:label#zeitler} 

`100110000110` {=ch:100110000110 .ch:Set ch:binary}=`0o4606` {ch:octal} - [924] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOXian** {label}.

`100110100111` {=ch:100110100111 .ch:Set ch:binary}=`0o4647` {ch:octal} - [925] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 265** {label}. Also known as *Ranian* {ch:label#zeitler} *XACian* {ch:label#dozenal} *Eparian* {ch:label#zeitler} 

`100111100101` {=ch:100111100101 .ch:Set ch:binary}=`0o4745` {ch:octal} - [926] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 52** {label}. Also known as *Aerycrian* {ch:label#zeitler} *RABian* {ch:label#dozenal} *Podian* {ch:label#zeitler} 

`100111100110` {=ch:100111100110 .ch:Set ch:binary}=`0o4746` {ch:octal} - [927] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 52** {label}. Also known as *Ionothian* {ch:label#zeitler} *KEDian* {ch:label#dozenal} 

`101001100001` {=ch:101001100001 .ch:Set ch:binary}=`0o5141` {ch:octal} - [928] {ch:chroma/stabilityIndex ^^xsd:integer}. **NASian** {label}.

`101001111001` {=ch:101001111001 .ch:Set ch:binary}=`0o5171` {ch:octal} - [929] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 36** {label}. Also known as *Podian* {ch:label#zeitler} *POMian* {ch:label#dozenal} *Aerycrian* {ch:label#zeitler} 

`101100001100` {=ch:101100001100 .ch:Set ch:binary}=`0o5414` {ch:octal} - [930] {ch:chroma/stabilityIndex ^^xsd:integer}. **ETOian** {label}.

`101100111100` {=ch:101100111100 .ch:Set ch:binary}=`0o5474` {ch:octal} - [931] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Syamalangi** {label}. Also known as *Raga Shyamalam* {ch:label#carnatic} *Shyamalangi* {ch:label#carnatic} *Aeolian 47* {ch:label#bedwell} *Phryptian* {ch:label#zeitler} *GAJian* {ch:label#dozenal} *Shamalangi* {ch:label#melakarta} *55th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110000110010` {=ch:110000110010 .ch:Set ch:binary}=`0o6062` {ch:octal} - [932] {ch:chroma/stabilityIndex ^^xsd:integer}. **HIDian** {label}.

`110000110100` {=ch:110000110100 .ch:Set ch:binary}=`0o6064` {ch:octal} - [933] {ch:chroma/stabilityIndex ^^xsd:integer}. **EHOian** {label}.

`110010110000` {=ch:110010110000 .ch:Set ch:binary}=`0o6260` {ch:octal} - [934] {ch:chroma/stabilityIndex ^^xsd:integer}. **BISian** {label}.

`110010110011` {=ch:110010110011 .ch:Set ch:binary}=`0o6263` {ch:octal} - [935] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Visvambhari** {label}. Also known as *Raga Vamsavathi* {ch:label#carnatic} *Lydian 26* {ch:label#bedwell} *Lyrian* {ch:label#zeitler} *UNUian* {ch:label#dozenal} *Vishwambari* {ch:label#melakarta} *54th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zodian* {ch:label#zeitler} 

`110011010011` {=ch:110011010011 .ch:Set ch:binary}=`0o6323` {ch:octal} - [936] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Hatakambari** {label}. Also known as *Raga Jeyasuddhamalavi* {ch:label#carnatic} *Ionian 26* {ch:label#bedwell} *Zodian* {ch:label#zeitler} *UJUian* {ch:label#dozenal} *Hatakambari* {ch:label#melakarta} *18th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Lyrian* {ch:label#zeitler} 

`110011110010` {=ch:110011110010 .ch:Set ch:binary}=`0o6362` {ch:octal} - [937] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 36** {label}. Also known as *Katynian* {ch:label#zeitler} *HUHian* {ch:label#dozenal} 

`110100110000` {=ch:110100110000 .ch:Set ch:binary}=`0o6460` {ch:octal} - [938] {ch:chroma/stabilityIndex ^^xsd:integer}. **MiaoYao 5 Tone Type 3** {label}. Also known as *ICHian* {ch:label#dozenal} 

`110100111100` {=ch:110100111100 .ch:Set ch:binary}=`0o6474` {ch:octal} - [939] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Gavambodhi** {label}. Also known as *Raga Girvani* {ch:label#carnatic} *Gavambodhi* {ch:label#carnatic} *Phrygian 47* {ch:label#bedwell} *Phrygian Major 47* {ch:label#bedwell} *Ladian* {ch:label#zeitler} *GAHian* {ch:label#dozenal} *Gavambhodi* {ch:label#melakarta} *43rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111001011001` {=ch:111001011001 .ch:Set ch:binary}=`0o7131` {ch:octal} - [940] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan minor 3** {label}. Also known as *Mela Ganamurti* {ch:label#carnatic} *Ganamurthi* {ch:label#carnatic} *Mela Ganamurthi* {ch:label#carnatic} *Ganamurti* {ch:label#melakarta} *Eparian* {ch:label#zeitler} *PEZian* {ch:label#dozenal} *3rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ranian* {ch:label#zeitler} 

`111001101001` {=ch:111001101001 .ch:Set ch:binary}=`0o7151` {ch:octal} - [941] {ch:chroma/stabilityIndex ^^xsd:integer}. **Apathetic** {label}. Also known as *Locrian 73* {ch:label#bedwell} *Zylian* {ch:label#zeitler} *OSPian* {ch:label#dozenal} *Katocrian* {ch:label#zeitler} 

`111100101100` {=ch:111100101100 .ch:Set ch:binary}=`0o7454` {ch:octal} - [942] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 347** {label}. Also known as *Ganian* {ch:label#zeitler} *FEKian* {ch:label#dozenal} 

`111100110100` {=ch:111100110100 .ch:Set ch:binary}=`0o7464` {ch:octal} - [943] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 3467** {label}. Also known as *Kanian* {ch:label#zeitler} *ECKian* {ch:label#dozenal} 

`100010011011` {=ch:100010011011 .ch:Set ch:binary}=`0o4233` {ch:octal} - [944] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lathimic** {label}. Also known as *VULian* {ch:label#dozenal} *Dorimic* {ch:label#zeitler} 

`100011101100` {=ch:100011101100 .ch:Set ch:binary}=`0o4354` {ch:octal} - [945] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerothimic** {label}. Also known as *DROian* {ch:label#dozenal} 

`100100011101` {=ch:100100011101 .ch:Set ch:binary}=`0o4435` {ch:octal} - [946] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionylimic** {label}. Also known as *SOMian* {ch:label#dozenal} *Stynimic* {ch:label#zeitler} 

`100110111000` {=ch:100110111000 .ch:Set ch:binary}=`0o4670` {ch:octal} - [947] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeralimic** {label}. Also known as *CUXian* {ch:label#dozenal} 

`101100100011` {=ch:101100100011 .ch:Set ch:binary}=`0o5443` {ch:octal} - [948] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrycrimic** {label}. Also known as *TOCian* {ch:label#dozenal} *Katoptimic* {ch:label#zeitler} 

`101110001001` {=ch:101110001001 .ch:Set ch:binary}=`0o5611` {ch:octal} - [949] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stynimic** {label}. Also known as *OPLian* {ch:label#dozenal} *Ionylimic* {ch:label#zeitler} 

`110001001101` {=ch:110001001101 .ch:Set ch:binary}=`0o6115` {ch:octal} - [950] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katoptimic** {label}. Also known as *SABian* {ch:label#dozenal} *Phrycrimic* {ch:label#zeitler} 

`110010001110` {=ch:110010001110 .ch:Set ch:binary}=`0o6216` {ch:octal} - [951] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kyptimic** {label}. Also known as *LATian* {ch:label#dozenal} 

`110110010001` {=ch:110110010001 .ch:Set ch:binary}=`0o6621` {ch:octal} - [952] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorimic** {label}. Also known as *NIZian* {ch:label#dozenal} *Lathimic* {ch:label#zeitler} 

`110111000100` {=ch:110111000100 .ch:Set ch:binary}=`0o6704` {ch:octal} - [953] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kynimic** {label}. Also known as *DIFian* {ch:label#dozenal} 

`111000100110` {=ch:111000100110 .ch:Set ch:binary}=`0o7046` {ch:octal} - [954] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epytimic** {label}. Also known as *JUZian* {ch:label#dozenal} 

`111011001000` {=ch:111011001000 .ch:Set ch:binary}=`0o7310` {ch:octal} - [955] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stagimic** {label}. Also known as *CABian* {ch:label#dozenal} 

`100010111101` {=ch:100010111101 .ch:Set ch:binary}=`0o4275` {ch:octal} - [956] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +234** {label}. Also known as *Epycrian* {ch:label#zeitler} *TADian* {ch:label#dozenal} *Epothian* {ch:label#zeitler} 

`100011011110` {=ch:100011011110 .ch:Set ch:binary}=`0o4336` {ch:octal} - [957] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +324** {label}. Also known as *Zorian* {ch:label#zeitler} *MAMian* {ch:label#dozenal} 

`101000110111` {=ch:101000110111 .ch:Set ch:binary}=`0o5067` {ch:octal} - [958] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 6345** {label}. Also known as *Gyphian* {ch:label#zeitler} *YATian* {ch:label#dozenal} *Thoptian* {ch:label#zeitler} 

`101100010111` {=ch:101100010111 .ch:Set ch:binary}=`0o5427` {ch:octal} - [959] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 645** {label}. Also known as *Kyrian* {ch:label#zeitler} *XOJian* {ch:label#dozenal} *Lyptian* {ch:label#zeitler} 

`101111010001` {=ch:101111010001 .ch:Set ch:binary}=`0o5721` {ch:octal} - [960] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2756** {label}. Also known as *Melancholic minor* {ch:label#bedwell} *Epothian* {ch:label#zeitler} *NOVian* {ch:label#dozenal} *Epycrian* {ch:label#zeitler} 

`101111011000` {=ch:101111011000 .ch:Set ch:binary}=`0o5730` {ch:octal} - [961] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2567** {label}. Also known as *Gocrian* {ch:label#zeitler} *COGian* {ch:label#dozenal} 

`110001011110` {=ch:110001011110 .ch:Set ch:binary}=`0o6136` {ch:octal} - [962] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +234** {label}. Also known as *Sonian* {ch:label#zeitler} *MADian* {ch:label#dozenal} 

`110100011011` {=ch:110100011011 .ch:Set ch:binary}=`0o6433` {ch:octal} - [963] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +4** {label}. Also known as *Sudhvidhamagini* {ch:label#carnatic} *Katonian* {ch:label#zeitler} *VUHian* {ch:label#dozenal} *Bagian* {ch:label#zeitler} 

`110110001011` {=ch:110110001011 .ch:Set ch:binary}=`0o6613` {ch:octal} - [964] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +4** {label}. Also known as *Bagian* {ch:label#zeitler} *VAQian* {ch:label#dozenal} *Katonian* {ch:label#zeitler} 

`110111101000` {=ch:110111101000 .ch:Set ch:binary}=`0o6750` {ch:octal} - [965] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 567** {label}. Also known as *Aeragian* {ch:label#zeitler} *CIRian* {ch:label#dozenal} 

`111010001101` {=ch:111010001101 .ch:Set ch:binary}=`0o7215` {ch:octal} - [966] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 453** {label}. Also known as *Lyptian* {ch:label#zeitler} *RUVian* {ch:label#dozenal} *Kyrian* {ch:label#zeitler} 

`111011000101` {=ch:111011000101 .ch:Set ch:binary}=`0o7305` {ch:octal} - [967] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6735** {label}. Also known as *Mercurial* {ch:label#bedwell} *Thoptian* {ch:label#zeitler} *QAKian* {ch:label#dozenal} *Gyphian* {ch:label#zeitler} 

`111101000110` {=ch:111101000110 .ch:Set ch:binary}=`0o7506` {ch:octal} - [968] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6345** {label}. Also known as *Salian* {ch:label#zeitler} *JULian* {ch:label#dozenal} 

`111101100010` {=ch:111101100010 .ch:Set ch:binary}=`0o7542` {ch:octal} - [969] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 3456** {label}. Also known as *Katolian* {ch:label#zeitler} *HADian* {ch:label#dozenal} 

`100001001110` {=ch:100001001110 .ch:Set ch:binary}=`0o4116` {ch:octal} - [970] {ch:chroma/stabilityIndex ^^xsd:integer}. **LECian** {label}.

`100001011100` {=ch:100001011100 .ch:Set ch:binary}=`0o4134` {ch:octal} - [971] {ch:chroma/stabilityIndex ^^xsd:integer}. **FUJian** {label}.

`100100001011` {=ch:100100001011 .ch:Set ch:binary}=`0o4413` {ch:octal} - [972] {ch:chroma/stabilityIndex ^^xsd:integer}. **VAFian** {label}.

`100111010000` {=ch:100111010000 .ch:Set ch:binary}=`0o4720` {ch:octal} - [973] {ch:chroma/stabilityIndex ^^xsd:integer}. **BECian** {label}.

`101000010011` {=ch:101000010011 .ch:Set ch:binary}=`0o5023` {ch:octal} - [974] {ch:chroma/stabilityIndex ^^xsd:integer}. **UTWian** {label}.

`101110010000` {=ch:101110010000 .ch:Set ch:binary}=`0o5620` {ch:octal} - [975] {ch:chroma/stabilityIndex ^^xsd:integer}. **BALian** {label}.

`110010000101` {=ch:110010000101 .ch:Set ch:binary}=`0o6205` {ch:octal} - [976] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUPian** {label}.

`110100001001` {=ch:110100001001 .ch:Set ch:binary}=`0o6411` {ch:octal} - [977] {ch:chroma/stabilityIndex ^^xsd:integer}. **ORKian** {label}.

`111001000010` {=ch:111001000010 .ch:Set ch:binary}=`0o7102` {ch:octal} - [978] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOMian** {label}.

`111010000100` {=ch:111010000100 .ch:Set ch:binary}=`0o7204` {ch:octal} - [979] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEJian** {label}.

`100100110111` {=ch:100100110111 .ch:Set ch:binary}=`0o4467` {ch:octal} - [980] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 345** {label}. Also known as *Epagian* {ch:label#zeitler} *YEWian* {ch:label#dozenal} *Gadian* {ch:label#zeitler} 

`100100111101` {=ch:100100111101 .ch:Set ch:binary}=`0o4475` {ch:octal} - [981] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +234** {label}. Also known as *Gacrian* {ch:label#zeitler} *SUZian* {ch:label#dozenal} *Sythian* {ch:label#zeitler} 

`100110111100` {=ch:100110111100 .ch:Set ch:binary}=`0o4674` {ch:octal} - [982] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Sucaritra** {label}. Also known as *Raga Santanamanjari* {ch:label#carnatic} *Chucharithra* {ch:label#carnatic} *Lydian 627* {ch:label#bedwell} *Raptian* {ch:label#zeitler} *GAQian* {ch:label#dozenal} *Sucharitra* {ch:label#melakarta} *67th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100111101100` {=ch:100111101100 .ch:Set ch:binary}=`0o4754` {ch:octal} - [983] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 27** {label}. Also known as *Borian* {ch:label#zeitler} *FIKian* {ch:label#dozenal} 

`101100100111` {=ch:101100100111 .ch:Set ch:binary}=`0o5447` {ch:octal} - [984] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 465** {label}. Also known as *Mixodorian* {ch:label#zeitler} *WUWian* {ch:label#dozenal} *Epocrian* {ch:label#zeitler} 

`101111001001` {=ch:101111001001 .ch:Set ch:binary}=`0o5711` {ch:octal} - [985] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 275** {label}. Also known as *Melancholic* {ch:label#bedwell} *Sythian* {ch:label#zeitler} *ODRian* {ch:label#dozenal} *Gacrian* {ch:label#zeitler} 

`110010011011` {=ch:110010011011 .ch:Set ch:binary}=`0o6233` {ch:octal} - [986] {ch:chroma/stabilityIndex ^^xsd:integer}. **Enigmatic 4** {label}. Also known as *Kylian* {ch:label#zeitler} *VUMian* {ch:label#dozenal} *Aeolocrian* {ch:label#zeitler} 

`110010011110` {=ch:110010011110 .ch:Set ch:binary}=`0o6236` {ch:octal} - [987] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +24** {label}. Also known as *Dathian* {ch:label#zeitler} *LUVian* {ch:label#dozenal} 

`110110010011` {=ch:110110010011 .ch:Set ch:binary}=`0o6623` {ch:octal} - [988] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 46** {label}. Also known as *Aeolocrian* {ch:label#zeitler} *UFOian* {ch:label#dozenal} *Kylian* {ch:label#zeitler} 

`110111100100` {=ch:110111100100 .ch:Set ch:binary}=`0o6744` {ch:octal} - [989] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 576** {label}. Also known as *Epolian* {ch:label#zeitler} *DUSian* {ch:label#dozenal} 

`111001001101` {=ch:111001001101 .ch:Set ch:binary}=`0o7115` {ch:octal} - [990] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +23** {label}. Also known as *Epocrian* {ch:label#zeitler} *SADian* {ch:label#dozenal} *Mixodorian* {ch:label#zeitler} 

`111011001001` {=ch:111011001001 .ch:Set ch:binary}=`0o7311` {ch:octal} - [991] {ch:chroma/stabilityIndex ^^xsd:integer}. **Unorthodox minor** {label}. Also known as *Alt 735* {ch:label#bedwell} *Gadian* {ch:label#zeitler} *ORMian* {ch:label#dozenal} *Epagian* {ch:label#zeitler} 

`111100100110` {=ch:111100100110 .ch:Set ch:binary}=`0o7446` {ch:octal} - [992] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 634** {label}. Also known as *Sydian* {ch:label#zeitler} *KADian* {ch:label#dozenal} 

`111101100100` {=ch:111101100100 .ch:Set ch:binary}=`0o7544` {ch:octal} - [993] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 6** {label}. Also known as *Sycrian* {ch:label#zeitler} *DULian* {ch:label#dozenal} 

`100011101011` {=ch:100011101011 .ch:Set ch:binary}=`0o4353` {ch:octal} - [994] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2** {label}. Also known as *Thacrian* {ch:label#zeitler} *VORian* {ch:label#dozenal} *Aeolyptian* {ch:label#zeitler} 

`101011100011` {=ch:101011100011 .ch:Set ch:binary}=`0o5343` {ch:octal} - [995] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 56** {label}. Also known as *Aeolonian* {ch:label#zeitler} *TUBian* {ch:label#dozenal} *Zyrian* {ch:label#zeitler} 

`101110001110` {=ch:101110001110 .ch:Set ch:binary}=`0o5616` {ch:octal} - [996] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian +4** {label}. Also known as *Aeradian* {ch:label#zeitler} *LEZian* {ch:label#dozenal} 

`110001110101` {=ch:110001110101 .ch:Set ch:binary}=`0o6165` {ch:octal} - [997] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 23** {label}. Also known as *Zyrian* {ch:label#zeitler} *ROPian* {ch:label#dozenal} *Aeolonian* {ch:label#zeitler} 

`110101110001` {=ch:110101110001 .ch:Set ch:binary}=`0o6561` {ch:octal} - [998] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pacific minor** {label}. Also known as *Locrian 76* {ch:label#bedwell} *Aeolyptian* {ch:label#zeitler} *NUXian* {ch:label#dozenal} *Thacrian* {ch:label#zeitler} 

`111000111010` {=ch:111000111010 .ch:Set ch:binary}=`0o7072` {ch:octal} - [999] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian 43** {label}. Also known as *Mela Jalarnava* {ch:label#carnatic} *Mela Jalarnavam* {ch:label#carnatic} *Aeolagian* {ch:label#zeitler} *JEYian* {ch:label#dozenal} *Jalarnavam* {ch:label#melakarta} *38th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111010111000` {=ch:111010111000 .ch:Set ch:binary}=`0o7270` {ch:octal} - [1000] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 367** {label}. Also known as *Dodian* {ch:label#zeitler} *CUWian* {ch:label#dozenal} 

`100010110111` {=ch:100010110111 .ch:Set ch:binary}=`0o4267` {ch:octal} - [1001] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2345** {label}. Also known as *Aeopian* {ch:label#zeitler} *YEBian* {ch:label#dozenal} *Macrian* {ch:label#zeitler} 

`100011110110` {=ch:100011110110 .ch:Set ch:binary}=`0o4366` {ch:octal} - [1002] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 732** {label}. Also known as *Saptian* {ch:label#zeitler} *KUZian* {ch:label#dozenal} 

`100101001111` {=ch:100101001111 .ch:Set ch:binary}=`0o4517` {ch:octal} - [1003] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 54** {label}. Also known as *Morian* {ch:label#zeitler} *YODian* {ch:label#dozenal} *Katorian* {ch:label#zeitler} 

`100111110010` {=ch:100111110010 .ch:Set ch:binary}=`0o4762` {ch:octal} - [1004] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant 526** {label}. Also known as *Heptatonic Blues* {ch:label#western} *Ronian* {ch:label#zeitler} *HULian* {ch:label#dozenal} 

`101000111101` {=ch:101000111101 .ch:Set ch:binary}=`0o5075` {ch:octal} - [1005] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +34** {label}. Also known as *Thynian* {ch:label#zeitler} *SUXian* {ch:label#dozenal} *Ionogian* {ch:label#zeitler} 

`101001111100` {=ch:101001111100 .ch:Set ch:binary}=`0o5174` {ch:octal} - [1006] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 637** {label}. Also known as *Rycrian* {ch:label#zeitler} *GEXian* {ch:label#dozenal} 

`101101000111` {=ch:101101000111 .ch:Set ch:binary}=`0o5507` {ch:octal} - [1007] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 65** {label}. Also known as *Boptian* {ch:label#zeitler} *WOCian* {ch:label#dozenal} *Gaptian* {ch:label#zeitler} 

`101101111000` {=ch:101101111000 .ch:Set ch:binary}=`0o5570` {ch:octal} - [1008] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 267** {label}. Also known as *Rygian* {ch:label#zeitler} *DAJian* {ch:label#dozenal} 

`101111000101` {=ch:101111000101 .ch:Set ch:binary}=`0o5705` {ch:octal} - [1009] {ch:chroma/stabilityIndex ^^xsd:integer}. **Euphoric** {label}. Also known as *Melodic 45* {ch:label#bedwell} *Ionogian* {ch:label#zeitler} *QENian* {ch:label#dozenal} *Thynian* {ch:label#zeitler} 

`110001011011` {=ch:110001011011 .ch:Set ch:binary}=`0o6133` {ch:octal} - [1010] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 24** {label}. Also known as *Tharian* {ch:label#zeitler} *VUWian* {ch:label#dozenal} *Rogian* {ch:label#zeitler} 

`110010100111` {=ch:110010100111 .ch:Set ch:binary}=`0o6247` {ch:octal} - [1011] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 265** {label}. Also known as *Kaptian* {ch:label#zeitler} *WUZian* {ch:label#dozenal} *Epythian* {ch:label#zeitler} 

`110100011110` {=ch:110100011110 .ch:Set ch:binary}=`0o6436` {ch:octal} - [1012] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian +24** {label}. Also known as *Stogian* {ch:label#zeitler} *LUQian* {ch:label#dozenal} 

`110110100011` {=ch:110110100011 .ch:Set ch:binary}=`0o6643` {ch:octal} - [1013] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 76** {label}. Also known as *Rogian* {ch:label#zeitler} *TULian* {ch:label#dozenal} *Tharian* {ch:label#zeitler} 

`110111100010` {=ch:110111100010 .ch:Set ch:binary}=`0o6742` {ch:octal} - [1014] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 56** {label}. Also known as *Epynian* {ch:label#zeitler} *HALian* {ch:label#dozenal} 

`111000101101` {=ch:111000101101 .ch:Set ch:binary}=`0o7055` {ch:octal} - [1015] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 453** {label}. Also known as *Gaptian* {ch:label#zeitler} *IGGian* {ch:label#dozenal} *Boptian* {ch:label#zeitler} 

`111001010011` {=ch:111001010011 .ch:Set ch:binary}=`0o7123` {ch:octal} - [1016] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 263** {label}. Also known as *Mela Tanarupi* {ch:label#carnatic} *Danarupi* {ch:label#carnatic} *Epythian* {ch:label#zeitler} *UGUian* {ch:label#dozenal} *Tanarupi* {ch:label#melakarta} *6th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kaptian* {ch:label#zeitler} 

`111011010001` {=ch:111011010001 .ch:Set ch:binary}=`0o7321` {ch:octal} - [1017] {ch:chroma/stabilityIndex ^^xsd:integer}. **Arcadian** {label}. Also known as *Alt 7356* {ch:label#bedwell} *Macrian* {ch:label#zeitler} *NORian* {ch:label#dozenal} *Aeopian* {ch:label#zeitler} 

`111100010110` {=ch:111100010110 .ch:Set ch:binary}=`0o7426` {ch:octal} - [1018] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorian 234** {label}. Also known as *Kydian* {ch:label#zeitler} *KIRian* {ch:label#dozenal} 

`111100101001` {=ch:111100101001 .ch:Set ch:binary}=`0o7451` {ch:octal} - [1019] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 734** {label}. Also known as *Soporific* {ch:label#bedwell} *Katorian* {ch:label#zeitler} *ONUian* {ch:label#dozenal} *Morian* {ch:label#zeitler} 

`111101101000` {=ch:111101101000 .ch:Set ch:binary}=`0o7550` {ch:octal} - [1020] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 67** {label}. Also known as *Aerodian* {ch:label#zeitler} *CEKian* {ch:label#dozenal} 

`111110010100` {=ch:111110010100 .ch:Set ch:binary}=`0o7624` {ch:octal} - [1021] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 5** {label}. Also known as *Stycrian* {ch:label#zeitler} *SANian* {ch:label#dozenal} 

`100001001101` {=ch:100001001101 .ch:Set ch:binary}=`0o4115` {ch:octal} - [1022] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUBian** {label}.

`100001101100` {=ch:100001101100 .ch:Set ch:binary}=`0o4154` {ch:octal} - [1023] {ch:chroma/stabilityIndex ^^xsd:integer}. **JAHian** {label}.

`100100001101` {=ch:100100001101 .ch:Set ch:binary}=`0o4415` {ch:octal} - [1024] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUMian** {label}.

`100110110000` {=ch:100110110000 .ch:Set ch:binary}=`0o4660` {ch:octal} - [1025] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIWian** {label}.

`101100001001` {=ch:101100001001 .ch:Set ch:binary}=`0o5411` {ch:octal} - [1026] {ch:chroma/stabilityIndex ^^xsd:integer}. **ODOian** {label}.

`101100100001` {=ch:101100100001 .ch:Set ch:binary}=`0o5441` {ch:octal} - [1027] {ch:chroma/stabilityIndex ^^xsd:integer}. **NADian** {label}.

`110000100110` {=ch:110000100110 .ch:Set ch:binary}=`0o6046` {ch:octal} - [1028] {ch:chroma/stabilityIndex ^^xsd:integer}. **JUXian** {label}.

`110010000110` {=ch:110010000110 .ch:Set ch:binary}=`0o6206` {ch:octal} - [1029] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOTian** {label}.

`110110000100` {=ch:110110000100 .ch:Set ch:binary}=`0o6604` {ch:octal} - [1030] {ch:chroma/stabilityIndex ^^xsd:integer}. **DELian** {label}.

`110110010000` {=ch:110110010000 .ch:Set ch:binary}=`0o6620` {ch:octal} - [1031] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAKian** {label}.

`100010111011` {=ch:100010111011 .ch:Set ch:binary}=`0o4273` {ch:octal} - [1032] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 234** {label}. Also known as *Katogian* {ch:label#zeitler} *WEXian* {ch:label#dozenal} *Bathian* {ch:label#zeitler} 

`100011101110` {=ch:100011101110 .ch:Set ch:binary}=`0o4356` {ch:octal} - [1033] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+32** {label}. Also known as *Katacrian* {ch:label#zeitler} *LOZian* {ch:label#dozenal} 

`101000111011` {=ch:101000111011 .ch:Set ch:binary}=`0o5073` {ch:octal} - [1034] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +634** {label}. Also known as *Zocrian* {ch:label#zeitler} *WAQian* {ch:label#dozenal} *Ionyrian* {ch:label#zeitler} 

`101110001011` {=ch:101110001011 .ch:Set ch:binary}=`0o5613` {ch:octal} - [1035] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic +64** {label}. Also known as *Phrodian* {ch:label#zeitler} *VARian* {ch:label#dozenal} *Thorian* {ch:label#zeitler} 

`101110100011` {=ch:101110100011 .ch:Set ch:binary}=`0o5643` {ch:octal} - [1036] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 276** {label}. Also known as *Mylian* {ch:label#zeitler} *TUMian* {ch:label#dozenal} *Gyptian* {ch:label#zeitler} 

`101110111000` {=ch:101110111000 .ch:Set ch:binary}=`0o5670` {ch:octal} - [1037] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 267** {label}. Also known as *Stacrian* {ch:label#zeitler} *CUZian* {ch:label#dozenal} 

`110001011101` {=ch:110001011101 .ch:Set ch:binary}=`0o6135` {ch:octal} - [1038] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +234** {label}. Also known as *Gyptian* {ch:label#zeitler} *SOCian* {ch:label#dozenal} *Mylian* {ch:label#zeitler} 

`110100011101` {=ch:110100011101 .ch:Set ch:binary}=`0o6435` {ch:octal} - [1039] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 54** {label}. Also known as *Thorian* {ch:label#zeitler} *SONian* {ch:label#dozenal} *Phrodian* {ch:label#zeitler} 

`110111000101` {=ch:110111000101 .ch:Set ch:binary}=`0o6705` {ch:octal} - [1040] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 675** {label}. Also known as *Dysphoric minor* {ch:label#bedwell} *Ionyrian* {ch:label#zeitler} *QEMian* {ch:label#dozenal} *Zocrian* {ch:label#zeitler} 

`110111010001` {=ch:110111010001 .ch:Set ch:binary}=`0o6721` {ch:octal} - [1041] {ch:chroma/stabilityIndex ^^xsd:integer}. **Exotic minor** {label}. Also known as *Alt 756* {ch:label#bedwell} *Bathian* {ch:label#zeitler} *ATLian* {ch:label#dozenal} *Katogian* {ch:label#zeitler} 

`111000101110` {=ch:111000101110 .ch:Set ch:binary}=`0o7056` {ch:octal} - [1042] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7+23** {label}. Also known as *Pycrian* {ch:label#zeitler} *LIZian* {ch:label#dozenal} 

`111010001110` {=ch:111010001110 .ch:Set ch:binary}=`0o7216` {ch:octal} - [1043] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 653** {label}. Also known as *Godian* {ch:label#zeitler} *LEWian* {ch:label#dozenal} 

`111011100010` {=ch:111011100010 .ch:Set ch:binary}=`0o7342` {ch:octal} - [1044] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 356** {label}. Also known as *Styrian* {ch:label#zeitler} *HAJian* {ch:label#dozenal} 

`111011101000` {=ch:111011101000 .ch:Set ch:binary}=`0o7350` {ch:octal} - [1045] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 674** {label}. Also known as *Sodian* {ch:label#zeitler} *CEPian* {ch:label#dozenal} 

`100010100011` {=ch:100010100011 .ch:Set ch:binary}=`0o4243` {ch:octal} - [1046] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zathitonic** {label}. Also known as *TOFian* {ch:label#dozenal} *Ionythitonic* {ch:label#zeitler} 

`100011100010` {=ch:100011100010 .ch:Set ch:binary}=`0o4342` {ch:octal} - [1047] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stonitonic** {label}. Also known as *BRUian* {ch:label#dozenal} 

`101000111000` {=ch:101000111000 .ch:Set ch:binary}=`0o5070` {ch:octal} - [1048] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raditonic** {label}. Also known as *CULian* {ch:label#dozenal} 

`110001010001` {=ch:110001010001 .ch:Set ch:binary}=`0o6121` {ch:octal} - [1049] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Gauri** {label}. Also known as *Ionythitonic* {ch:label#zeitler} *NIFian* {ch:label#dozenal} *Zathitonic* {ch:label#zeitler} 

`111000101000` {=ch:111000101000 .ch:Set ch:binary}=`0o7050` {ch:octal} - [1050] {ch:chroma/stabilityIndex ^^xsd:integer}. **Syptitonic** {label}. Also known as *CALian* {ch:label#dozenal} 

`100010101110` {=ch:100010101110 .ch:Set ch:binary}=`0o4256` {ch:octal} - [1051] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dathimic** {label}. Also known as *LIGian* {ch:label#dozenal} 

`100010111010` {=ch:100010111010 .ch:Set ch:binary}=`0o4272` {ch:octal} - [1052] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Jyoti** {label}. Also known as *Gacrimic* {ch:label#zeitler} *JEFian* {ch:label#dozenal} 

`101000101011` {=ch:101000101011 .ch:Set ch:binary}=`0o5053` {ch:octal} - [1053] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sydimic** {label}. Also known as *VEQian* {ch:label#dozenal} *Gadimic* {ch:label#zeitler} 

`101000101110` {=ch:101000101110 .ch:Set ch:binary}=`0o5056` {ch:octal} - [1054] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygimic** {label}. Also known as *LIYian* {ch:label#dozenal} 

`101010001011` {=ch:101010001011 .ch:Set ch:binary}=`0o5213` {ch:octal} - [1055] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolocrimic** {label}. Also known as *VAMian* {ch:label#dozenal} *Sythimic* {ch:label#zeitler} 

`101011101000` {=ch:101011101000 .ch:Set ch:binary}=`0o5350` {ch:octal} - [1056] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epagimic** {label}. Also known as *INKian* {ch:label#dozenal} 

`101110100010` {=ch:101110100010 .ch:Set ch:binary}=`0o5642` {ch:octal} - [1057] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raptimic** {label}. Also known as *GUTian* {ch:label#dozenal} 

`101110101000` {=ch:101110101000 .ch:Set ch:binary}=`0o5650` {ch:octal} - [1058] {ch:chroma/stabilityIndex ^^xsd:integer}. **Borimic** {label}. Also known as *CEYian* {ch:label#dozenal} 

`110100010101` {=ch:110100010101 .ch:Set ch:binary}=`0o6425` {ch:octal} - [1059] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sythimic** {label}. Also known as *SCUian* {ch:label#dozenal} *Aeolocrimic* {ch:label#zeitler} 

`110101000101` {=ch:110101000101 .ch:Set ch:binary}=`0o6505` {ch:octal} - [1060] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gadimic** {label}. Also known as *QACian* {ch:label#dozenal} *Sydimic* {ch:label#zeitler} 

`111010001010` {=ch:111010001010 .ch:Set ch:binary}=`0o7212` {ch:octal} - [1061] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epolimic** {label}. Also known as *ILKian* {ch:label#dozenal} 

`111010100010` {=ch:111010100010 .ch:Set ch:binary}=`0o7242` {ch:octal} - [1062] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sycrimic** {label}. Also known as *GUQian* {ch:label#dozenal} 

`100001011011` {=ch:100001011011 .ch:Set ch:binary}=`0o4133` {ch:octal} - [1063] {ch:chroma/stabilityIndex ^^xsd:integer}. **VUVian** {label}.

`100001110110` {=ch:100001110110 .ch:Set ch:binary}=`0o4166` {ch:octal} - [1064] {ch:chroma/stabilityIndex ^^xsd:integer}. **KUQian** {label}.

`100010010111` {=ch:100010010111 .ch:Set ch:binary}=`0o4227` {ch:octal} - [1065] {ch:chroma/stabilityIndex ^^xsd:integer}. **Starimic** {label}. Also known as *XOLian* {ch:label#dozenal} *Dyptimic* {ch:label#zeitler} 

`100011110100` {=ch:100011110100 .ch:Set ch:binary}=`0o4364` {ch:octal} - [1066] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kytrimic** {label}. Also known as *EPUian* {ch:label#dozenal} 

`100100011110` {=ch:100100011110 .ch:Set ch:binary}=`0o4436` {ch:octal} - [1067] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolycrimic** {label}. Also known as *LUPian* {ch:label#dozenal} 

`100101111000` {=ch:100101111000 .ch:Set ch:binary}=`0o4570` {ch:octal} - [1068] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrathimic** {label}. Also known as *DAGian* {ch:label#dozenal} 

`101000011101` {=ch:101000011101 .ch:Set ch:binary}=`0o5035` {ch:octal} - [1069] {ch:chroma/stabilityIndex ^^xsd:integer}. **SIKian** {label}.

`101001000111` {=ch:101001000111 .ch:Set ch:binary}=`0o5107` {ch:octal} - [1070] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gylimic** {label}. Also known as *WOXian* {ch:label#dozenal} *Macrimic* {ch:label#zeitler} 

`101101000011` {=ch:101101000011 .ch:Set ch:binary}=`0o5503` {ch:octal} - [1071] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIJian** {label}.

`101101110000` {=ch:101101110000 .ch:Set ch:binary}=`0o5560` {ch:octal} - [1072] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIJian** {label}.

`101110000101` {=ch:101110000101 .ch:Set ch:binary}=`0o5605` {ch:octal} - [1073] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUVian** {label}.

`101111000100` {=ch:101111000100 .ch:Set ch:binary}=`0o5704` {ch:octal} - [1074] {ch:chroma/stabilityIndex ^^xsd:integer}. **Saptimic** {label}. Also known as *DIGian* {ch:label#dozenal} 

`110000101101` {=ch:110000101101 .ch:Set ch:binary}=`0o6055` {ch:octal} - [1075] {ch:chroma/stabilityIndex ^^xsd:integer}. **SAVian** {label}.

`110001001011` {=ch:110001001011 .ch:Set ch:binary}=`0o6113` {ch:octal} - [1076] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rogimic** {label}. Also known as *VAVian* {ch:label#dozenal} *Ryrimic* {ch:label#zeitler} 

`110100001110` {=ch:110100001110 .ch:Set ch:binary}=`0o6416` {ch:octal} - [1077] {ch:chroma/stabilityIndex ^^xsd:integer}. **LAPian** {label}.

`110100100011` {=ch:110100100011 .ch:Set ch:binary}=`0o6443` {ch:octal} - [1078] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ryrimic** {label}. Also known as *TOBian* {ch:label#dozenal} *Rogimic* {ch:label#zeitler} 

`110110100001` {=ch:110110100001 .ch:Set ch:binary}=`0o6641` {ch:octal} - [1079] {ch:chroma/stabilityIndex ^^xsd:integer}. **NAMian** {label}.

`110111000010` {=ch:110111000010 .ch:Set ch:binary}=`0o6702` {ch:octal} - [1080] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOYian** {label}.

`111000010110` {=ch:111000010110 .ch:Set ch:binary}=`0o7026` {ch:octal} - [1081] {ch:chroma/stabilityIndex ^^xsd:integer}. **KEMian** {label}.

`111000100101` {=ch:111000100101 .ch:Set ch:binary}=`0o7045` {ch:octal} - [1082] {ch:chroma/stabilityIndex ^^xsd:integer}. **Macrimic** {label}. Also known as *QETian* {ch:label#dozenal} *Gylimic* {ch:label#zeitler} 

`111010010001` {=ch:111010010001 .ch:Set ch:binary}=`0o7221` {ch:octal} - [1083] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyptimic** {label}. Also known as *NIXian* {ch:label#dozenal} *Starimic* {ch:label#zeitler} 

`111011010000` {=ch:111011010000 .ch:Set ch:binary}=`0o7320` {ch:octal} - [1084] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEBian** {label}.

`111100010010` {=ch:111100010010 .ch:Set ch:binary}=`0o7422` {ch:octal} - [1085] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerodimic** {label}. Also known as *OBLian* {ch:label#dozenal} 

`111101001000` {=ch:111101001000 .ch:Set ch:binary}=`0o7510` {ch:octal} - [1086] {ch:chroma/stabilityIndex ^^xsd:integer}. **Golimic** {label}. Also known as *BUXian* {ch:label#dozenal} 

`100011100111` {=ch:100011100111 .ch:Set ch:binary}=`0o4347` {ch:octal} - [1087] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 25** {label}. Also known as *Ionarian* {ch:label#zeitler} *XERian* {ch:label#dozenal} *Dyrian* {ch:label#zeitler} 

`100011110011` {=ch:100011110011 .ch:Set ch:binary}=`0o4363` {ch:octal} - [1088] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 362** {label}. Also known as *Aeolacrian* {ch:label#zeitler} *USUian* {ch:label#dozenal} *Zydian* {ch:label#zeitler} 

`100111000111` {=ch:100111000111 .ch:Set ch:binary}=`0o4707` {ch:octal} - [1089] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 265** {label}. Also known as *Thocrian* {ch:label#zeitler} *WUKian* {ch:label#dozenal} *Stonian* {ch:label#zeitler} 

`100111100011` {=ch:100111100011 .ch:Set ch:binary}=`0o4743` {ch:octal} - [1090] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 526** {label}. Also known as *Zathian* {ch:label#zeitler} *USRian* {ch:label#dozenal} *Danian* {ch:label#zeitler} 

`110001110011` {=ch:110001110011 .ch:Set ch:binary}=`0o6163` {ch:octal} - [1091] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 236** {label}. Also known as *Syptian* {ch:label#zeitler} *UBRian* {ch:label#dozenal} *Koptian* {ch:label#zeitler} 

`110001111001` {=ch:110001111001 .ch:Set ch:binary}=`0o6171` {ch:octal} - [1092] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 263** {label}. Also known as *Danian* {ch:label#zeitler} *PILian* {ch:label#dozenal} *Zathian* {ch:label#zeitler} 

`110011100011` {=ch:110011100011 .ch:Set ch:binary}=`0o6343` {ch:octal} - [1093] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 256** {label}. Also known as *Koptian* {ch:label#zeitler} *TUZian* {ch:label#dozenal} *Syptian* {ch:label#zeitler} 

`110011110001` {=ch:110011110001 .ch:Set ch:binary}=`0o6361` {ch:octal} - [1094] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pacific** {label}. Also known as *Locrian 376* {ch:label#bedwell} *Zydian* {ch:label#zeitler} *OSHian* {ch:label#dozenal} *Aeolacrian* {ch:label#zeitler} 

`111000111001` {=ch:111000111001 .ch:Set ch:binary}=`0o7071` {ch:octal} - [1095] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 263** {label}. Also known as *Mela Jhalavarali* {ch:label#carnatic} *Jharavarali* {ch:label#carnatic} *Raga Varali* {ch:label#carnatic} *Jinavali* {ch:label#carnatic} *Stonian* {ch:label#zeitler} *PITian* {ch:label#dozenal} *Jhalavarali* {ch:label#melakarta} *39th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Thocrian* {ch:label#zeitler} 

`111000111100` {=ch:111000111100 .ch:Set ch:binary}=`0o7074` {ch:octal} - [1096] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Salaga** {label}. Also known as *Mela Salagam* {ch:label#carnatic} *Alt 5437* {ch:label#bedwell} *Aeolanian* {ch:label#zeitler} *GAFian* {ch:label#dozenal} *Salagam* {ch:label#melakarta} *37th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111001110001` {=ch:111001110001 .ch:Set ch:binary}=`0o7161` {ch:octal} - [1097] {ch:chroma/stabilityIndex ^^xsd:integer}. **Apathetic minor** {label}. Also known as *Locrian 736* {ch:label#bedwell} *Dyrian* {ch:label#zeitler} *NUVian* {ch:label#dozenal} *Ionarian* {ch:label#zeitler} 

`111001111000` {=ch:111001111000 .ch:Set ch:binary}=`0o7170` {ch:octal} - [1098] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 367** {label}. Also known as *Dynian* {ch:label#zeitler} *DAFian* {ch:label#dozenal} 

`111100011100` {=ch:111100011100 .ch:Set ch:binary}=`0o7434` {ch:octal} - [1099] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian 347** {label}. Also known as *Radian* {ch:label#zeitler} *NEKian* {ch:label#dozenal} 

`111100111000` {=ch:111100111000 .ch:Set ch:binary}=`0o7470` {ch:octal} - [1100] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 75** {label}. Also known as *Zythian* {ch:label#zeitler} *CURian* {ch:label#dozenal} 

`100001101011` {=ch:100001101011 .ch:Set ch:binary}=`0o4153` {ch:octal} - [1101] {ch:chroma/stabilityIndex ^^xsd:integer}. **VIHian** {label}.

`100001110101` {=ch:100001110101 .ch:Set ch:binary}=`0o4165` {ch:octal} - [1102] {ch:chroma/stabilityIndex ^^xsd:integer}. **RONian** {label}.

`100010100111` {=ch:100010100111 .ch:Set ch:binary}=`0o4247` {ch:octal} - [1103] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stalimic** {label}. Also known as *WUYian* {ch:label#dozenal} *Ranimic* {ch:label#zeitler} 

`100011110010` {=ch:100011110010 .ch:Set ch:binary}=`0o4362` {ch:octal} - [1104] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pynimic** {label}. Also known as *HOGian* {ch:label#dozenal} 

`100101000111` {=ch:100101000111 .ch:Set ch:binary}=`0o4507` {ch:octal} - [1105] {ch:chroma/stabilityIndex ^^xsd:integer}. **Podimic** {label}. Also known as *WOZian* {ch:label#dozenal} *Aeolaptimic* {ch:label#zeitler} 

`100111100010` {=ch:100111100010 .ch:Set ch:binary}=`0o4742` {ch:octal} - [1106] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zygimic** {label}. Also known as *HAKian* {ch:label#dozenal} 

`101000111100` {=ch:101000111100 .ch:Set ch:binary}=`0o5074` {ch:octal} - [1107] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionothimic** {label}. Also known as *GADian* {ch:label#dozenal} 

`101001111000` {=ch:101001111000 .ch:Set ch:binary}=`0o5170` {ch:octal} - [1108] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stoptimic** {label}. Also known as *DADian* {ch:label#dozenal} 

`101011000011` {=ch:101011000011 .ch:Set ch:binary}=`0o5303` {ch:octal} - [1109] {ch:chroma/stabilityIndex ^^xsd:integer}. **TONian** {label}.

`101011100001` {=ch:101011100001 .ch:Set ch:binary}=`0o5341` {ch:octal} - [1110] {ch:chroma/stabilityIndex ^^xsd:integer}. **NECian** {label}.

`101100001110` {=ch:101100001110 .ch:Set ch:binary}=`0o5416` {ch:octal} - [1111] {ch:chroma/stabilityIndex ^^xsd:integer}. **LAQian** {label}.

`101110000110` {=ch:101110000110 .ch:Set ch:binary}=`0o5606` {ch:octal} - [1112] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOZian** {label}.

`110000110101` {=ch:110000110101 .ch:Set ch:binary}=`0o6065` {ch:octal} - [1113] {ch:chroma/stabilityIndex ^^xsd:integer}. **RIVian** {label}.

`110000111010` {=ch:110000111010 .ch:Set ch:binary}=`0o6072` {ch:octal} - [1114] {ch:chroma/stabilityIndex ^^xsd:integer}. **UFFian** {label}.

`110001010011` {=ch:110001010011 .ch:Set ch:binary}=`0o6123` {ch:octal} - [1115] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pothimic** {label}. Also known as *UNTian* {ch:label#dozenal} *Ladimic* {ch:label#zeitler} 

`110010100011` {=ch:110010100011 .ch:Set ch:binary}=`0o6243` {ch:octal} - [1116] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ladimic** {label}. Also known as *TOGian* {ch:label#dozenal} *Pothimic* {ch:label#zeitler} 

`110101100001` {=ch:110101100001 .ch:Set ch:binary}=`0o6541` {ch:octal} - [1117] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEWian** {label}.

`110101110000` {=ch:110101110000 .ch:Set ch:binary}=`0o6560` {ch:octal} - [1118] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIHian** {label}.

`111000011010` {=ch:111000011010 .ch:Set ch:binary}=`0o7032` {ch:octal} - [1119] {ch:chroma/stabilityIndex ^^xsd:integer}. **IMPian** {label}.

`111000101001` {=ch:111000101001 .ch:Set ch:binary}=`0o7051` {ch:octal} - [1120] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolaptimic** {label}. Also known as *SCOian* {ch:label#dozenal} *Podimic* {ch:label#zeitler} 

`111001010001` {=ch:111001010001 .ch:Set ch:binary}=`0o7121` {ch:octal} - [1121] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ranimic** {label}. Also known as *NIHian* {ch:label#dozenal} *Stalimic* {ch:label#zeitler} 

`111010110000` {=ch:111010110000 .ch:Set ch:binary}=`0o7260` {ch:octal} - [1122] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIVian** {label}.

`111100010100` {=ch:111100010100 .ch:Set ch:binary}=`0o7424` {ch:octal} - [1123] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kataptimic** {label}. Also known as *EPRian* {ch:label#dozenal} 

`111100101000` {=ch:111100101000 .ch:Set ch:binary}=`0o7450` {ch:octal} - [1124] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zanimic** {label}. Also known as *CAQian* {ch:label#dozenal} 

`100001101101` {=ch:100001101101 .ch:Set ch:binary}=`0o4155` {ch:octal} - [1125] {ch:chroma/stabilityIndex ^^xsd:integer}. **SENian** {label}.

`100100100111` {=ch:100100100111 .ch:Set ch:binary}=`0o4447` {ch:octal} - [1126] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epynimic** {label}. Also known as *WUTian* {ch:label#dozenal} *Tharimic* {ch:label#zeitler} 

`100100111100` {=ch:100100111100 .ch:Set ch:binary}=`0o4474` {ch:octal} - [1127] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionogimic** {label}. Also known as *GAGian* {ch:label#dozenal} 

`100111100100` {=ch:100111100100 .ch:Set ch:binary}=`0o4744` {ch:octal} - [1128] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kydimic** {label}. Also known as *DURian* {ch:label#dozenal} 

`101100001101` {=ch:101100001101 .ch:Set ch:binary}=`0o5415` {ch:octal} - [1129] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUPian** {label}.

`101101100001` {=ch:101101100001 .ch:Set ch:binary}=`0o5541` {ch:octal} - [1130] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEXian** {label}.

`110000110110` {=ch:110000110110 .ch:Set ch:binary}=`0o6066` {ch:octal} - [1131] {ch:chroma/stabilityIndex ^^xsd:integer}. **KOXian** {label}.

`110010010011` {=ch:110010010011 .ch:Set ch:binary}=`0o6223` {ch:octal} - [1132] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionaphimic** {label}. Also known as *UDUian* {ch:label#dozenal} 

`110110000110` {=ch:110110000110 .ch:Set ch:binary}=`0o6606` {ch:octal} - [1133] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOYian** {label}.

`110110110000` {=ch:110110110000 .ch:Set ch:binary}=`0o6660` {ch:octal} - [1134] {ch:chroma/stabilityIndex ^^xsd:integer}. **Istrian** {label}. Also known as *BIXian* {ch:label#dozenal} 

`111001001001` {=ch:111001001001 .ch:Set ch:binary}=`0o7111` {ch:octal} - [1135] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tharimic** {label}. Also known as *OCLian* {ch:label#dozenal} *Epynimic* {ch:label#zeitler} 

`111100100100` {=ch:111100100100 .ch:Set ch:binary}=`0o7444` {ch:octal} - [1136] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gaptimic** {label}. Also known as *HEYian* {ch:label#dozenal} 

`100000110101` {=ch:100000110101 .ch:Set ch:binary}=`0o4065` {ch:octal} - [1137] {ch:chroma/stabilityIndex ^^xsd:integer}. **RITian** {label}.

`100001001011` {=ch:100001001011 .ch:Set ch:binary}=`0o4113` {ch:octal} - [1138] {ch:chroma/stabilityIndex ^^xsd:integer}. **VATian** {label}.

`100001110100` {=ch:100001110100 .ch:Set ch:binary}=`0o4164` {ch:octal} - [1139] {ch:chroma/stabilityIndex ^^xsd:integer}. **TRUian** {label}.

`100100001110` {=ch:100100001110 .ch:Set ch:binary}=`0o4416` {ch:octal} - [1140] {ch:chroma/stabilityIndex ^^xsd:integer}. **LANian** {label}.

`100101110000` {=ch:100101110000 .ch:Set ch:binary}=`0o4560` {ch:octal} - [1141] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIGian** {label}.

`101001000011` {=ch:101001000011 .ch:Set ch:binary}=`0o5103` {ch:octal} - [1142] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIDian** {label}.

`101011000001` {=ch:101011000001 .ch:Set ch:binary}=`0o5301` {ch:octal} - [1143] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUQian** {label}.

`101100000110` {=ch:101100000110 .ch:Set ch:binary}=`0o5406` {ch:octal} - [1144] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOQian** {label}.

`101110000100` {=ch:101110000100 .ch:Set ch:binary}=`0o5604` {ch:octal} - [1145] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEMian** {label}.

`110000011010` {=ch:110000011010 .ch:Set ch:binary}=`0o6032` {ch:octal} - [1146] {ch:chroma/stabilityIndex ^^xsd:integer}. **IROian** {label}.

`110000100101` {=ch:110000100101 .ch:Set ch:binary}=`0o6045` {ch:octal} - [1147] {ch:chroma/stabilityIndex ^^xsd:integer}. **QERian** {label}.

`110100100001` {=ch:110100100001 .ch:Set ch:binary}=`0o6441` {ch:octal} - [1148] {ch:chroma/stabilityIndex ^^xsd:integer}. **NACian** {label}.

`110101100000` {=ch:110101100000 .ch:Set ch:binary}=`0o6540` {ch:octal} - [1149] {ch:chroma/stabilityIndex ^^xsd:integer}. **ANSian** {label}.

`111000010010` {=ch:111000010010 .ch:Set ch:binary}=`0o7022` {ch:octal} - [1150] {ch:chroma/stabilityIndex ^^xsd:integer}. **HASian** {label}.

`111010010000` {=ch:111010010000 .ch:Set ch:binary}=`0o7220` {ch:octal} - [1151] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAHian** {label}.

`100011001111` {=ch:100011001111 .ch:Set ch:binary}=`0o4317` {ch:octal} - [1152] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 254** {label}. Also known as *Parian* {ch:label#zeitler} *YUJian* {ch:label#dozenal} *Dylian* {ch:label#zeitler} 

`100011111001` {=ch:100011111001 .ch:Set ch:binary}=`0o4371` {ch:octal} - [1153] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 632** {label}. Also known as *Thycrian* {ch:label#zeitler} *POTian* {ch:label#dozenal} *Thylian* {ch:label#zeitler} 

`100110001111` {=ch:100110001111 .ch:Set ch:binary}=`0o4617` {ch:octal} - [1154] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2654** {label}. Also known as *Starian* {ch:label#zeitler} *YOTian* {ch:label#dozenal} *Thagian* {ch:label#zeitler} 

`100111110001` {=ch:100111110001 .ch:Set ch:binary}=`0o4761` {ch:octal} - [1155] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 526** {label}. Also known as *Thylian* {ch:label#zeitler} *OBOian* {ch:label#dozenal} *Thycrian* {ch:label#zeitler} 

`110001100111` {=ch:110001100111 .ch:Set ch:binary}=`0o6147` {ch:octal} - [1156] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +35** {label}. Also known as *Dycrian* {ch:label#zeitler} *XAJian* {ch:label#dozenal} *Eponian* {ch:label#zeitler} 

`110001111100` {=ch:110001111100 .ch:Set ch:binary}=`0o6174` {ch:octal} - [1157] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 2637** {label}. Also known as *Phrathian* {ch:label#zeitler} *GEWian* {ch:label#dozenal} 

`110011000111` {=ch:110011000111 .ch:Set ch:binary}=`0o6307` {ch:octal} - [1158] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 265** {label}. Also known as *Katygian* {ch:label#zeitler} *WOGian* {ch:label#dozenal} *Kolian* {ch:label#zeitler} 

`110011111000` {=ch:110011111000 .ch:Set ch:binary}=`0o6370` {ch:octal} - [1159] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 267** {label}. Also known as *Ionaptian* {ch:label#zeitler} *DAMian* {ch:label#dozenal} 

`111000110011` {=ch:111000110011 .ch:Set ch:binary}=`0o7063` {ch:octal} - [1160] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mela Raghupriya** {label}. Also known as *Raga Ravikriya* {ch:label#carnatic} *Ragupriya* {ch:label#carnatic} *Lydian 263* {ch:label#bedwell} *Ghandarva* {ch:label#hindustani} *Kolian* {ch:label#zeitler} *UMOian* {ch:label#dozenal} *Raghupriya* {ch:label#melakarta} *42nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Katygian* {ch:label#zeitler} 

`111001100011` {=ch:111001100011 .ch:Set ch:binary}=`0o7143` {ch:octal} - [1161] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian 763** {label}. Also known as *Eponian* {ch:label#zeitler} *EFRian* {ch:label#dozenal} *Dycrian* {ch:label#zeitler} 

`111100011001` {=ch:111100011001 .ch:Set ch:binary}=`0o7431` {ch:octal} - [1162] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 5734** {label}. Also known as *Cryptic minor* {ch:label#bedwell} *Thagian* {ch:label#zeitler} *PALian* {ch:label#dozenal} *Starian* {ch:label#zeitler} 

`111100110001` {=ch:111100110001 .ch:Set ch:binary}=`0o7461` {ch:octal} - [1163] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7346** {label}. Also known as *Acentric minor* {ch:label#bedwell} *Dylian* {ch:label#zeitler} *NOGian* {ch:label#dozenal} *Parian* {ch:label#zeitler} 

`111110001100` {=ch:111110001100 .ch:Set ch:binary}=`0o7614` {ch:octal} - [1164] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 56** {label}. Also known as *Lolian* {ch:label#zeitler} *USTian* {ch:label#dozenal} 

`111110011000` {=ch:111110011000 .ch:Set ch:binary}=`0o7630` {ch:octal} - [1165] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 57** {label}. Also known as *Aeoladian* {ch:label#zeitler} *CONian* {ch:label#dozenal} 

`100100101111` {=ch:100100101111 .ch:Set ch:binary}=`0o4457` {ch:octal} - [1166] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bonian** {label}. Also known as *YUXian* {ch:label#dozenal} *Gynian* {ch:label#zeitler} 

`100100111110` {=ch:100100111110 .ch:Set ch:binary}=`0o4476` {ch:octal} - [1167] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +234** {label}. Also known as *Katoptian* {ch:label#zeitler} *MEBian* {ch:label#dozenal} 

`100101111100` {=ch:100101111100 .ch:Set ch:binary}=`0o4574` {ch:octal} - [1168] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 2367** {label}. Also known as *Badian* {ch:label#zeitler} *GEZian* {ch:label#dozenal} 

`100111110100` {=ch:100111110100 .ch:Set ch:binary}=`0o4764` {ch:octal} - [1169] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 267** {label}. Also known as *Ponian* {ch:label#zeitler} *EROian* {ch:label#dozenal} 

`101001001111` {=ch:101001001111 .ch:Set ch:binary}=`0o5117` {ch:octal} - [1170] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 3654** {label}. Also known as *Thanian* {ch:label#zeitler} *YOBian* {ch:label#dozenal} *Dothian* {ch:label#zeitler} 

`101111100100` {=ch:101111100100 .ch:Set ch:binary}=`0o5744` {ch:octal} - [1171] {ch:chroma/stabilityIndex ^^xsd:integer}. **Debussy's Heptatonic** {label}. Also known as *Alt 2576* {ch:label#bedwell} *Katodian* {ch:label#zeitler} *DUTian* {ch:label#dozenal} 

`110010010111` {=ch:110010010111 .ch:Set ch:binary}=`0o6227` {ch:octal} - [1172] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +345** {label}. Also known as *Aeryrian* {ch:label#zeitler} *XOMian* {ch:label#dozenal} *Thyphian* {ch:label#zeitler} 

`110100100111` {=ch:110100100111 .ch:Set ch:binary}=`0o6447` {ch:octal} - [1173] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +5** {label}. Also known as *Polian* {ch:label#zeitler} *WUVian* {ch:label#dozenal} *Moptian* {ch:label#zeitler} 

`111001001011` {=ch:111001001011 .ch:Set ch:binary}=`0o7113` {ch:octal} - [1174] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 563** {label}. Also known as *Moptian* {ch:label#zeitler} *VEXian* {ch:label#dozenal} *Polian* {ch:label#zeitler} 

`111010010011` {=ch:111010010011 .ch:Set ch:binary}=`0o7223` {ch:octal} - [1175] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 5763** {label}. Also known as *Thyphian* {ch:label#zeitler} *UNSian* {ch:label#dozenal} *Aeryrian* {ch:label#zeitler} 

`111100100101` {=ch:111100100101 .ch:Set ch:binary}=`0o7445` {ch:octal} - [1176] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6734** {label}. Also known as *Cryptic* {ch:label#bedwell} *Dothian* {ch:label#zeitler} *QIYian* {ch:label#dozenal} *Thanian* {ch:label#zeitler} 

`111101001001` {=ch:111101001001 .ch:Set ch:binary}=`0o7511` {ch:octal} - [1177] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7345** {label}. Also known as *Acentric* {ch:label#bedwell} *Gynian* {ch:label#zeitler} *OJUian* {ch:label#dozenal} *Bonian* {ch:label#zeitler} 

`111110010010` {=ch:111110010010 .ch:Set ch:binary}=`0o7622` {ch:octal} - [1178] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 57** {label}. Also known as *Sadian* {ch:label#zeitler} *HEHian* {ch:label#dozenal} 

`111110100100` {=ch:111110100100 .ch:Set ch:binary}=`0o7644` {ch:octal} - [1179] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 56** {label}. Also known as *Kadian* {ch:label#zeitler} *DOBian* {ch:label#dozenal} 

`100001110011` {=ch:100001110011 .ch:Set ch:binary}=`0o4163` {ch:octal} - [1180] {ch:chroma/stabilityIndex ^^xsd:integer}. **ULLian** {label}.

`100010001011` {=ch:100010001011 .ch:Set ch:binary}=`0o4213` {ch:octal} - [1181] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zylitonic** {label}. Also known as *VAKian* {ch:label#dozenal} *Ionothitonic* {ch:label#zeitler} 

`100010001110` {=ch:100010001110 .ch:Set ch:binary}=`0o4216` {ch:octal} - [1182] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ranitonic** {label}. Also known as *LASian* {ch:label#dozenal} 

`100010111000` {=ch:100010111000 .ch:Set ch:binary}=`0o4270` {ch:octal} - [1183] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zoditonic** {label}. Also known as *CUSian* {ch:label#dozenal} 

`100011000111` {=ch:100011000111 .ch:Set ch:binary}=`0o4307` {ch:octal} - [1184] {ch:chroma/stabilityIndex ^^xsd:integer}. **Daptimic** {label}. Also known as *WOFian* {ch:label#dozenal} *Aeolimic* {ch:label#zeitler} 

`100011101000` {=ch:100011101000 .ch:Set ch:binary}=`0o4350` {ch:octal} - [1185] {ch:chroma/stabilityIndex ^^xsd:integer}. **Laditonic** {label}. Also known as *CELian* {ch:label#dozenal} 

`100011110001` {=ch:100011110001 .ch:Set ch:binary}=`0o4361` {ch:octal} - [1186] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mocrimic** {label}. Also known as *NUBian* {ch:label#dozenal} 

`100111000011` {=ch:100111000011 .ch:Set ch:binary}=`0o4703` {ch:octal} - [1187] {ch:chroma/stabilityIndex ^^xsd:integer}. **TOQian** {label}.

`101000100011` {=ch:101000100011 .ch:Set ch:binary}=`0o5043` {ch:octal} - [1188] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kanitonic** {label}. Also known as *TOXian* {ch:label#dozenal} *Rolitonic* {ch:label#zeitler} 

`101110001000` {=ch:101110001000 .ch:Set ch:binary}=`0o5610` {ch:octal} - [1189] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zaritonic** {label}. Also known as *BUMian* {ch:label#dozenal} 

`110000111001` {=ch:110000111001 .ch:Set ch:binary}=`0o6071` {ch:octal} - [1190] {ch:chroma/stabilityIndex ^^xsd:integer}. **PIRian** {label}.

`110001000101` {=ch:110001000101 .ch:Set ch:binary}=`0o6105` {ch:octal} - [1191] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rolitonic** {label}. Also known as *PUYian* {ch:label#dozenal} *Kanitonic* {ch:label#zeitler} 

`110001100011` {=ch:110001100011 .ch:Set ch:binary}=`0o6143` {ch:octal} - [1192] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zythimic** {label}. Also known as *TUQian* {ch:label#dozenal} 

`110001111000` {=ch:110001111000 .ch:Set ch:binary}=`0o6170` {ch:octal} - [1193] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kygimic** {label}. Also known as *DACian* {ch:label#dozenal} 

`110011100001` {=ch:110011100001 .ch:Set ch:binary}=`0o6341` {ch:octal} - [1194] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEBian** {label}.

`110100010001` {=ch:110100010001 .ch:Set ch:binary}=`0o6421` {ch:octal} - [1195] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionothitonic** {label}. Also known as *NEQian* {ch:label#dozenal} *Zylitonic* {ch:label#zeitler} 

`111000011100` {=ch:111000011100 .ch:Set ch:binary}=`0o7034` {ch:octal} - [1196] {ch:chroma/stabilityIndex ^^xsd:integer}. **FOSian** {label}.

`111000100010` {=ch:111000100010 .ch:Set ch:binary}=`0o7042` {ch:octal} - [1197] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrythitonic** {label}. Also known as *GOGian* {ch:label#dozenal} 

`111000110001` {=ch:111000110001 .ch:Set ch:binary}=`0o7061` {ch:octal} - [1198] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Vijayasri** {label}. Also known as *Aeolimic* {ch:label#zeitler} *NOBian* {ch:label#dozenal} *Daptimic* {ch:label#zeitler} 

`111001110000` {=ch:111001110000 .ch:Set ch:binary}=`0o7160` {ch:octal} - [1199] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIFian** {label}.

`111010001000` {=ch:111010001000 .ch:Set ch:binary}=`0o7210` {ch:octal} - [1200] {ch:chroma/stabilityIndex ^^xsd:integer}. **Poditonic** {label}. Also known as *BUJian* {ch:label#dozenal} 

`111100011000` {=ch:111100011000 .ch:Set ch:binary}=`0o7430` {ch:octal} - [1201] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zynimic** {label}. Also known as *CIDian* {ch:label#dozenal} 

`100001011101` {=ch:100001011101 .ch:Set ch:binary}=`0o4135` {ch:octal} - [1202] {ch:chroma/stabilityIndex ^^xsd:integer}. **SOBian** {label}.

`100001101110` {=ch:100001101110 .ch:Set ch:binary}=`0o4156` {ch:octal} - [1203] {ch:chroma/stabilityIndex ^^xsd:integer}. **LOQian** {label}.

`100010011110` {=ch:100010011110 .ch:Set ch:binary}=`0o4236` {ch:octal} - [1204] {ch:chroma/stabilityIndex ^^xsd:integer}. **Galimic** {label}. Also known as *LUTian* {ch:label#dozenal} 

`100010111100` {=ch:100010111100 .ch:Set ch:binary}=`0o4274` {ch:octal} - [1205] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kocrimic** {label}. Also known as *GALian* {ch:label#dozenal} 

`100100010111` {=ch:100100010111 .ch:Set ch:binary}=`0o4427` {ch:octal} - [1206] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phragimic** {label}. Also known as *XOGian* {ch:label#dozenal} *Epalimic* {ch:label#zeitler} 

`100111101000` {=ch:100111101000 .ch:Set ch:binary}=`0o4750` {ch:octal} - [1207] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kathimic** {label}. Also known as *CEQian* {ch:label#dozenal} 

`101000011011` {=ch:101000011011 .ch:Set ch:binary}=`0o5033` {ch:octal} - [1208] {ch:chroma/stabilityIndex ^^xsd:integer}. **VODian** {label}.

`101000100111` {=ch:101000100111 .ch:Set ch:binary}=`0o5047` {ch:octal} - [1209] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sathimic** {label}. Also known as *WURian* {ch:label#dozenal} *Malimic* {ch:label#zeitler} 

`101100001011` {=ch:101100001011 .ch:Set ch:binary}=`0o5413` {ch:octal} - [1210] {ch:chroma/stabilityIndex ^^xsd:integer}. **VAHian** {label}.

`101110100001` {=ch:101110100001 .ch:Set ch:binary}=`0o5641` {ch:octal} - [1211] {ch:chroma/stabilityIndex ^^xsd:integer}. **NANian** {label}.

`101110110000` {=ch:101110110000 .ch:Set ch:binary}=`0o5660` {ch:octal} - [1212] {ch:chroma/stabilityIndex ^^xsd:integer}. **BIYian** {label}.

`101111001000` {=ch:101111001000 .ch:Set ch:binary}=`0o5710` {ch:octal} - [1213] {ch:chroma/stabilityIndex ^^xsd:integer}. **Korimic** {label}. Also known as *CAFian* {ch:label#dozenal} 

`110000101110` {=ch:110000101110 .ch:Set ch:binary}=`0o6056` {ch:octal} - [1214] {ch:chroma/stabilityIndex ^^xsd:integer}. **LIXian** {label}.

`110010001011` {=ch:110010001011 .ch:Set ch:binary}=`0o6213` {ch:octal} - [1215] {ch:chroma/stabilityIndex ^^xsd:integer}. **Synimic** {label}. Also known as *DRUian* {ch:label#dozenal} *Epacrimic* {ch:label#zeitler} 

`110100001101` {=ch:110100001101 .ch:Set ch:binary}=`0o6415` {ch:octal} - [1216] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUNian** {label}.

`110100010011` {=ch:110100010011 .ch:Set ch:binary}=`0o6423` {ch:octal} - [1217] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epacrimic** {label}. Also known as *UTHian* {ch:label#dozenal} *Synimic* {ch:label#zeitler} 

`110110000101` {=ch:110110000101 .ch:Set ch:binary}=`0o6605` {ch:octal} - [1218] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUTian** {label}.

`110111010000` {=ch:110111010000 .ch:Set ch:binary}=`0o6720` {ch:octal} - [1219] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEDian** {label}.

`111001000101` {=ch:111001000101 .ch:Set ch:binary}=`0o7105` {ch:octal} - [1220] {ch:chroma/stabilityIndex ^^xsd:integer}. **Malimic** {label}. Also known as *PUBian* {ch:label#dozenal} *Sathimic* {ch:label#zeitler} 

`111010000110` {=ch:111010000110 .ch:Set ch:binary}=`0o7206` {ch:octal} - [1221] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOWian** {label}.

`111010001001` {=ch:111010001001 .ch:Set ch:binary}=`0o7211` {ch:octal} - [1222] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epalimic** {label}. Also known as *OFOian* {ch:label#dozenal} *Phragimic* {ch:label#zeitler} 

`111011000010` {=ch:111011000010 .ch:Set ch:binary}=`0o7302` {ch:octal} - [1223] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOWian** {label}.

`111100100010` {=ch:111100100010 .ch:Set ch:binary}=`0o7442` {ch:octal} - [1224] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lynimic** {label}. Also known as *GULian* {ch:label#dozenal} 

`111101000100` {=ch:111101000100 .ch:Set ch:binary}=`0o7504` {ch:octal} - [1225] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lylimic** {label}. Also known as *DIXian* {ch:label#dozenal} 

`100011100011` {=ch:100011100011 .ch:Set ch:binary}=`0o4343` {ch:octal} - [1226] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 5 Rotation 1** {label}. Also known as *Thonimic* {ch:label#zeitler} *BROian* {ch:label#dozenal} *Thodimic* {ch:label#zeitler} 

`110001110001` {=ch:110001110001 .ch:Set ch:binary}=`0o6161` {ch:octal} - [1227] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 5** {label}. Also known as *Messiaen 5th Mode* {ch:label#messiaen} *Fifth Mode Of Limited Transposition* {ch:label#messiaen} *Thodimic* {ch:label#zeitler} *NUSian* {ch:label#dozenal} *Thonimic* {ch:label#zeitler} 

`111000111000` {=ch:111000111000 .ch:Set ch:binary}=`0o7070` {ch:octal} - [1228] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 5 Rotation 2** {label}. Also known as *Two-semitone Tritone Scale* {ch:label#western} *Stadimic* {ch:label#zeitler} *STOian* {ch:label#dozenal} 

`100010101111` {=ch:100010101111 .ch:Set ch:binary}=`0o4257` {ch:octal} - [1229] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2354** {label}. Also known as *Pythian* {ch:label#zeitler} *ZABian* {ch:label#dozenal} *Konian* {ch:label#zeitler} 

`100011111010` {=ch:100011111010 .ch:Set ch:binary}=`0o4372` {ch:octal} - [1230] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 7632** {label}. Also known as *Stanian* {ch:label#zeitler} *JIYian* {ch:label#dozenal} 

`101000111110` {=ch:101000111110 .ch:Set ch:binary}=`0o5076` {ch:octal} - [1231] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +34** {label}. Also known as *Dydian* {ch:label#zeitler} *MEYian* {ch:label#dozenal} 

`101010001111` {=ch:101010001111 .ch:Set ch:binary}=`0o5217` {ch:octal} - [1232] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 654** {label}. Also known as *Phroptian* {ch:label#zeitler} *YORian* {ch:label#dozenal} *Galian* {ch:label#zeitler} 

`101011111000` {=ch:101011111000 .ch:Set ch:binary}=`0o5370` {ch:octal} - [1233] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 67** {label}. Also known as *Katylian* {ch:label#zeitler} *DANian* {ch:label#dozenal} 

`101111100010` {=ch:101111100010 .ch:Set ch:binary}=`0o5742` {ch:octal} - [1234] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 256** {label}. Also known as *Bydian* {ch:label#zeitler} *HAMian* {ch:label#dozenal} 

`110001010111` {=ch:110001010111 .ch:Set ch:binary}=`0o6127` {ch:octal} - [1235] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 245** {label}. Also known as *Myrian* {ch:label#zeitler} *XUWian* {ch:label#dozenal} *Stocrian* {ch:label#zeitler} 

`110101000111` {=ch:110101000111 .ch:Set ch:binary}=`0o6507` {ch:octal} - [1236] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 65** {label}. Also known as *Kalian* {ch:label#zeitler} *WOBian* {ch:label#dozenal} *Zonian* {ch:label#zeitler} 

`111000101011` {=ch:111000101011 .ch:Set ch:binary}=`0o7053` {ch:octal} - [1237] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +3** {label}. Also known as *Zonian* {ch:label#zeitler} *VIRian* {ch:label#dozenal} *Kalian* {ch:label#zeitler} 

`111010100011` {=ch:111010100011 .ch:Set ch:binary}=`0o7243` {ch:octal} - [1238] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 763** {label}. Also known as *Stocrian* {ch:label#zeitler} *TUJian* {ch:label#dozenal} *Myrian* {ch:label#zeitler} 

`111100010101` {=ch:111100010101 .ch:Set ch:binary}=`0o7425` {ch:octal} - [1239] {ch:chroma/stabilityIndex ^^xsd:integer}. **Erratic minor** {label}. Also known as *Galian* {ch:label#zeitler} *RAPian* {ch:label#dozenal} *Phroptian* {ch:label#zeitler} 

`111101010001` {=ch:111101010001 .ch:Set ch:binary}=`0o7521` {ch:octal} - [1240] {ch:chroma/stabilityIndex ^^xsd:integer}. **Arcadian minor** {label}. Also known as *Alt 73456* {ch:label#bedwell} *Konian* {ch:label#zeitler} *NOMian* {ch:label#dozenal} *Pythian* {ch:label#zeitler} 

`111110001010` {=ch:111110001010 .ch:Set ch:binary}=`0o7612` {ch:octal} - [1241] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 345** {label}. Also known as *Bynian* {ch:label#zeitler} *ITHian* {ch:label#dozenal} 

`111110101000` {=ch:111110101000 .ch:Set ch:binary}=`0o7650` {ch:octal} - [1242] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 567** {label}. Also known as *Epanian* {ch:label#zeitler} *CEZian* {ch:label#dozenal} 

`100001011110` {=ch:100001011110 .ch:Set ch:binary}=`0o4136` {ch:octal} - [1243] {ch:chroma/stabilityIndex ^^xsd:integer}. **MACian** {label}.

`101000010111` {=ch:101000010111 .ch:Set ch:binary}=`0o5027` {ch:octal} - [1244] {ch:chroma/stabilityIndex ^^xsd:integer}. **XIDian** {label}.

`101111010000` {=ch:101111010000 .ch:Set ch:binary}=`0o5720` {ch:octal} - [1245] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEFian** {label}.

`110100001011` {=ch:110100001011 .ch:Set ch:binary}=`0o6413` {ch:octal} - [1246] {ch:chroma/stabilityIndex ^^xsd:integer}. **SMUian** {label}.

`111010000101` {=ch:111010000101 .ch:Set ch:binary}=`0o7205` {ch:octal} - [1247] {ch:chroma/stabilityIndex ^^xsd:integer}. **PURian** {label}.

`111101000010` {=ch:111101000010 .ch:Set ch:binary}=`0o7502` {ch:octal} - [1248] {ch:chroma/stabilityIndex ^^xsd:integer}. **GORian** {label}.

`100001010111` {=ch:100001010111 .ch:Set ch:binary}=`0o4127` {ch:octal} - [1249] {ch:chroma/stabilityIndex ^^xsd:integer}. **XUVian** {label}.

`100001111010` {=ch:100001111010 .ch:Set ch:binary}=`0o4172` {ch:octal} - [1250] {ch:chroma/stabilityIndex ^^xsd:integer}. **JEPian** {label}.

`101000011110` {=ch:101000011110 .ch:Set ch:binary}=`0o5036` {ch:octal} - [1251] {ch:chroma/stabilityIndex ^^xsd:integer}. **LUMian** {label}.

`101010000111` {=ch:101010000111 .ch:Set ch:binary}=`0o5207` {ch:octal} - [1252] {ch:chroma/stabilityIndex ^^xsd:integer}. **OLKian** {label}.

`101011110000` {=ch:101011110000 .ch:Set ch:binary}=`0o5360` {ch:octal} - [1253] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Dipak** {label}. Also known as *BONian* {ch:label#dozenal} 

`101111000010` {=ch:101111000010 .ch:Set ch:binary}=`0o5702` {ch:octal} - [1254] {ch:chroma/stabilityIndex ^^xsd:integer}. **GOZian** {label}.

`110000101011` {=ch:110000101011 .ch:Set ch:binary}=`0o6053` {ch:octal} - [1255] {ch:chroma/stabilityIndex ^^xsd:integer}. **VEPian** {label}.

`110101000011` {=ch:110101000011 .ch:Set ch:binary}=`0o6503` {ch:octal} - [1256] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIHian** {label}.

`111000010101` {=ch:111000010101 .ch:Set ch:binary}=`0o7025` {ch:octal} - [1257] {ch:chroma/stabilityIndex ^^xsd:integer}. **RAKian** {label}.

`111010100001` {=ch:111010100001 .ch:Set ch:binary}=`0o7241` {ch:octal} - [1258] {ch:chroma/stabilityIndex ^^xsd:integer}. **NAKian** {label}.

`111100001010` {=ch:111100001010 .ch:Set ch:binary}=`0o7412` {ch:octal} - [1259] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUYian** {label}.

`111101010000` {=ch:111101010000 .ch:Set ch:binary}=`0o7520` {ch:octal} - [1260] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEWian** {label}.

`100001100011` {=ch:100001100011 .ch:Set ch:binary}=`0o4143` {ch:octal} - [1261] {ch:chroma/stabilityIndex ^^xsd:integer}. **TUPian** {label}.

`100001110001` {=ch:100001110001 .ch:Set ch:binary}=`0o4161` {ch:octal} - [1262] {ch:chroma/stabilityIndex ^^xsd:integer}. **NURian** {label}.

`100011000011` {=ch:100011000011 .ch:Set ch:binary}=`0o4303` {ch:octal} - [1263] {ch:chroma/stabilityIndex ^^xsd:integer}. **TILian** {label}.

`100011100001` {=ch:100011100001 .ch:Set ch:binary}=`0o4341` {ch:octal} - [1264] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEZian** {label}.

`110000110001` {=ch:110000110001 .ch:Set ch:binary}=`0o6061` {ch:octal} - [1265] {ch:chroma/stabilityIndex ^^xsd:integer}. **NOYian** {label}.

`110000111000` {=ch:110000111000 .ch:Set ch:binary}=`0o6070` {ch:octal} - [1266] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Saugandhini** {label}. Also known as *Yashranjani* {ch:label#hindustani} *CUKian* {ch:label#dozenal} 

`110001100001` {=ch:110001100001 .ch:Set ch:binary}=`0o6141` {ch:octal} - [1267] {ch:chroma/stabilityIndex ^^xsd:integer}. **NARian** {label}.

`110001110000` {=ch:110001110000 .ch:Set ch:binary}=`0o6160` {ch:octal} - [1268] {ch:chroma/stabilityIndex ^^xsd:integer}. **BICian** {label}.

`111000011000` {=ch:111000011000 .ch:Set ch:binary}=`0o7030` {ch:octal} - [1269] {ch:chroma/stabilityIndex ^^xsd:integer}. **CIYian** {label}.

`111000110000` {=ch:111000110000 .ch:Set ch:binary}=`0o7060` {ch:octal} - [1270] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Nabhomani** {label}. Also known as *BELian* {ch:label#dozenal} 

`100001110111` {=ch:100001110111 .ch:Set ch:binary}=`0o4167` {ch:octal} - [1271] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 3452** {label}. Also known as *YELian* {ch:label#dozenal} 

`100001111011` {=ch:100001111011 .ch:Set ch:binary}=`0o4173` {ch:octal} - [1272] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 342** {label}. Also known as *WEHian* {ch:label#dozenal} 

`101110000111` {=ch:101110000111 .ch:Set ch:binary}=`0o5607` {ch:octal} - [1273] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 465** {label}. Also known as *WOSian* {ch:label#dozenal} 

`101111000011` {=ch:101111000011 .ch:Set ch:binary}=`0o5703` {ch:octal} - [1274] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 465** {label}. Also known as *TOSian* {ch:label#dozenal} 

`110000111011` {=ch:110000111011 .ch:Set ch:binary}=`0o6073` {ch:octal} - [1275] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 234** {label}. Also known as *WAPian* {ch:label#dozenal} 

`110000111101` {=ch:110000111101 .ch:Set ch:binary}=`0o6075` {ch:octal} - [1276] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian +234** {label}. Also known as *SUWian* {ch:label#dozenal} 

`110111000011` {=ch:110111000011 .ch:Set ch:binary}=`0o6703` {ch:octal} - [1277] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 765** {label}. Also known as *TORian* {ch:label#dozenal} 

`110111100001` {=ch:110111100001 .ch:Set ch:binary}=`0o6741` {ch:octal} - [1278] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 756** {label}. Also known as *Acerbic* {ch:label#bedwell} *NEGian* {ch:label#dozenal} 

`111000011101` {=ch:111000011101 .ch:Set ch:binary}=`0o7035` {ch:octal} - [1279] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major 534** {label}. Also known as *SILian* {ch:label#dozenal} 

`111000011110` {=ch:111000011110 .ch:Set ch:binary}=`0o7036` {ch:octal} - [1280] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6534** {label}. Also known as *LUNian* {ch:label#dozenal} 

`111011100001` {=ch:111011100001 .ch:Set ch:binary}=`0o7341` {ch:octal} - [1281] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7356** {label}. Also known as *Acerbic minor* {ch:label#bedwell} *NEDian* {ch:label#dozenal} 

`111011110000` {=ch:111011110000 .ch:Set ch:binary}=`0o7360` {ch:octal} - [1282] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 647** {label}. Also known as *BOPian* {ch:label#dozenal} 

`111100001110` {=ch:111100001110 .ch:Set ch:binary}=`0o7416` {ch:octal} - [1283] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6534** {label}. Also known as *LARian* {ch:label#dozenal} 

`111101110000` {=ch:111101110000 .ch:Set ch:binary}=`0o7560` {ch:octal} - [1284] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 67** {label}. Also known as *BIKian* {ch:label#dozenal} 

`100001100111` {=ch:100001100111 .ch:Set ch:binary}=`0o4147` {ch:octal} - [1285] {ch:chroma/stabilityIndex ^^xsd:integer}. **XAHian** {label}.

`100001111001` {=ch:100001111001 .ch:Set ch:binary}=`0o4171` {ch:octal} - [1286] {ch:chroma/stabilityIndex ^^xsd:integer}. **PIKian** {label}.

`100010111110` {=ch:100010111110 .ch:Set ch:binary}=`0o4276` {ch:octal} - [1287] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +234** {label}. Also known as *Gydian* {ch:label#zeitler} *MEGian* {ch:label#dozenal} 

`100110000111` {=ch:100110000111 .ch:Set ch:binary}=`0o4607` {ch:octal} - [1288] {ch:chroma/stabilityIndex ^^xsd:integer}. **WOQian** {label}.

`100111100001` {=ch:100111100001 .ch:Set ch:binary}=`0o4741` {ch:octal} - [1289] {ch:chroma/stabilityIndex ^^xsd:integer}. **NEFian** {label}.

`101000101111` {=ch:101000101111 .ch:Set ch:binary}=`0o5057` {ch:octal} - [1290] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2354** {label}. Also known as *Rydian* {ch:label#zeitler} *YUVian* {ch:label#dozenal} *Aerolian* {ch:label#zeitler} 

`101111101000` {=ch:101111101000 .ch:Set ch:binary}=`0o5750` {ch:octal} - [1291] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2567** {label}. Also known as *Kogian* {ch:label#zeitler} *CISian* {ch:label#dozenal} 

`110000110011` {=ch:110000110011 .ch:Set ch:binary}=`0o6063` {ch:octal} - [1292] {ch:chroma/stabilityIndex ^^xsd:integer}. **URFian** {label}.

`110000111100` {=ch:110000111100 .ch:Set ch:binary}=`0o6074` {ch:octal} - [1293] {ch:chroma/stabilityIndex ^^xsd:integer}. **GACian** {label}.

`110011000011` {=ch:110011000011 .ch:Set ch:binary}=`0o6303` {ch:octal} - [1294] {ch:chroma/stabilityIndex ^^xsd:integer}. **TOMian** {label}.

`110011110000` {=ch:110011110000 .ch:Set ch:binary}=`0o6360` {ch:octal} - [1295] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOMian** {label}.

`110100010111` {=ch:110100010111 .ch:Set ch:binary}=`0o6427` {ch:octal} - [1296] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +45** {label}. Also known as *Myptian* {ch:label#zeitler} *XOHian* {ch:label#dozenal} *Karian* {ch:label#zeitler} 

`111000011001` {=ch:111000011001 .ch:Set ch:binary}=`0o7031` {ch:octal} - [1297] {ch:chroma/stabilityIndex ^^xsd:integer}. **PAGian** {label}.

`111001100001` {=ch:111001100001 .ch:Set ch:binary}=`0o7141` {ch:octal} - [1298] {ch:chroma/stabilityIndex ^^xsd:integer}. **NATian** {label}.

`111010001011` {=ch:111010001011 .ch:Set ch:binary}=`0o7213` {ch:octal} - [1299] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7563** {label}. Also known as *Crater Scale* {ch:label#western} *Karian* {ch:label#zeitler} *VANian* {ch:label#dozenal} *Myptian* {ch:label#zeitler} 

`111100001100` {=ch:111100001100 .ch:Set ch:binary}=`0o7414` {ch:octal} - [1300] {ch:chroma/stabilityIndex ^^xsd:integer}. **ETUian** {label}.

`111100110000` {=ch:111100110000 .ch:Set ch:binary}=`0o7460` {ch:octal} - [1301] {ch:chroma/stabilityIndex ^^xsd:integer}. **BEQian** {label}.

`111101000101` {=ch:111101000101 .ch:Set ch:binary}=`0o7505` {ch:octal} - [1302] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 67345** {label}. Also known as *Mercurial minor* {ch:label#bedwell} *Aerolian* {ch:label#zeitler} *QAFian* {ch:label#dozenal} *Rydian* {ch:label#zeitler} 

`111110100010` {=ch:111110100010 .ch:Set ch:binary}=`0o7642` {ch:octal} - [1303] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 567** {label}. Also known as *Rarian* {ch:label#zeitler} *GUVian* {ch:label#dozenal} 

`100010011111` {=ch:100010011111 .ch:Set ch:binary}=`0o4237` {ch:octal} - [1304] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2534** {label}. Also known as *Thadian* {ch:label#zeitler} *ZEPian* {ch:label#dozenal} *Mygian* {ch:label#zeitler} 

`100011111100` {=ch:100011111100 .ch:Set ch:binary}=`0o4374` {ch:octal} - [1305] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydian 6327** {label}. Also known as *Katyptian* {ch:label#zeitler} *GEFian* {ch:label#dozenal} 

`100100011111` {=ch:100100011111 .ch:Set ch:binary}=`0o4437` {ch:octal} - [1306] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 534** {label}. Also known as *Kythian* {ch:label#zeitler} *ZEKian* {ch:label#dozenal} *Epydian* {ch:label#zeitler} 

`100111111000` {=ch:100111111000 .ch:Set ch:binary}=`0o4770` {ch:octal} - [1307] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Locrian 267** {label}. Also known as *Sanian* {ch:label#zeitler} *DAQian* {ch:label#dozenal} 

`110001001111` {=ch:110001001111 .ch:Set ch:binary}=`0o6117` {ch:octal} - [1308] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 254** {label}. Also known as *Aeryptian* {ch:label#zeitler} *YOZian* {ch:label#dozenal} *Pacrian* {ch:label#zeitler} 

`110010001111` {=ch:110010001111 .ch:Set ch:binary}=`0o6217` {ch:octal} - [1309] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2654** {label}. Also known as *Aeolarian* {ch:label#zeitler} *YOQian* {ch:label#dozenal} *Katydian* {ch:label#zeitler} 

`111000100111` {=ch:111000100111 .ch:Set ch:binary}=`0o7047` {ch:octal} - [1310] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +53** {label}. Also known as *Mathian* {ch:label#zeitler} *WUSian* {ch:label#dozenal} *Aerocrian* {ch:label#zeitler} 

`111001000111` {=ch:111001000111 .ch:Set ch:binary}=`0o7107` {ch:octal} - [1311] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionian 2635** {label}. Also known as *Aerocrian* {ch:label#zeitler} *WOYian* {ch:label#dozenal} *Mathian* {ch:label#zeitler} 

`111100010011` {=ch:111100010011 .ch:Set ch:binary}=`0o7423` {ch:octal} - [1312] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapoitan Major 634** {label}. Also known as *Katydian* {ch:label#zeitler} *UCLian* {ch:label#dozenal} *Aeolarian* {ch:label#zeitler} 

`111100100011` {=ch:111100100011 .ch:Set ch:binary}=`0o7443` {ch:octal} - [1313] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7634** {label}. Also known as *Pacrian* {ch:label#zeitler} *TODian* {ch:label#dozenal} *Aeryptian* {ch:label#zeitler} 

`111110001001` {=ch:111110001001 .ch:Set ch:binary}=`0o7611` {ch:octal} - [1314] {ch:chroma/stabilityIndex ^^xsd:integer}. **Byzantine** {label}. Also known as *Alt 7345* {ch:label#bedwell} *Epydian* {ch:label#zeitler} *OLFian* {ch:label#dozenal} *Kythian* {ch:label#zeitler} 

`111110010001` {=ch:111110010001 .ch:Set ch:binary}=`0o7621` {ch:octal} - [1315] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 73465** {label}. Also known as *Byzantine minor* {ch:label#bedwell} *Mygian* {ch:label#zeitler} *NICian* {ch:label#dozenal} *Thadian* {ch:label#zeitler} 

`111111000100` {=ch:111111000100 .ch:Set ch:binary}=`0o7704` {ch:octal} - [1316] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 56** {label}. Also known as *Ionydian* {ch:label#zeitler} *DIHian* {ch:label#dozenal} 

`111111001000` {=ch:111111001000 .ch:Set ch:binary}=`0o7710` {ch:octal} - [1317] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ultra-Alt 6** {label}. Also known as *Epodian* {ch:label#zeitler} *CAGian* {ch:label#dozenal} 

`100000110011` {=ch:100000110011 .ch:Set ch:binary}=`0o4063` {ch:octal} - [1318] {ch:chroma/stabilityIndex ^^xsd:integer}. **URRian** {label}.

`100000111001` {=ch:100000111001 .ch:Set ch:binary}=`0o4071` {ch:octal} - [1319] {ch:chroma/stabilityIndex ^^xsd:integer}. **PEQian** {label}.

`100110000011` {=ch:100110000011 .ch:Set ch:binary}=`0o4603` {ch:octal} - [1320] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIWian** {label}.

`100111000001` {=ch:100111000001 .ch:Set ch:binary}=`0o4701` {ch:octal} - [1321] {ch:chroma/stabilityIndex ^^xsd:integer}. **RIGian** {label}.

`110000011001` {=ch:110000011001 .ch:Set ch:binary}=`0o6031` {ch:octal} - [1322] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Deshgaur** {label}. Also known as *PADian* {ch:label#dozenal} 

`110000011100` {=ch:110000011100 .ch:Set ch:binary}=`0o6034` {ch:octal} - [1323] {ch:chroma/stabilityIndex ^^xsd:integer}. **FOQian** {label}.

`110011000001` {=ch:110011000001 .ch:Set ch:binary}=`0o6301` {ch:octal} - [1324] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Megharanji** {label}. Also known as *MUPian* {ch:label#dozenal} 

`110011100000` {=ch:110011100000 .ch:Set ch:binary}=`0o6340` {ch:octal} - [1325] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASHian** {label}.

`111000001100` {=ch:111000001100 .ch:Set ch:binary}=`0o7014` {ch:octal} - [1326] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Putrika** {label}. Also known as *ERMian* {ch:label#dozenal} 

`111001100000` {=ch:111001100000 .ch:Set ch:binary}=`0o7140` {ch:octal} - [1327] {ch:chroma/stabilityIndex ^^xsd:integer}. **APUian** {label}.

`100000101101` {=ch:100000101101 .ch:Set ch:binary}=`0o4055` {ch:octal} - [1328] {ch:chroma/stabilityIndex ^^xsd:integer}. **SATian** {label}.

`100000110110` {=ch:100000110110 .ch:Set ch:binary}=`0o4066` {ch:octal} - [1329] {ch:chroma/stabilityIndex ^^xsd:integer}. **KOWian** {label}.

`101000001101` {=ch:101000001101 .ch:Set ch:binary}=`0o5015` {ch:octal} - [1330] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUKian** {label}.

`101100000101` {=ch:101100000101 .ch:Set ch:binary}=`0o5405` {ch:octal} - [1331] {ch:chroma/stabilityIndex ^^xsd:integer}. **PULian** {label}.

`101101000001` {=ch:101101000001 .ch:Set ch:binary}=`0o5501` {ch:octal} - [1332] {ch:chroma/stabilityIndex ^^xsd:integer}. **MULian** {label}.

`101101100000` {=ch:101101100000 .ch:Set ch:binary}=`0o5540` {ch:octal} - [1333] {ch:chroma/stabilityIndex ^^xsd:integer}. **AMSian** {label}.

`110000010110` {=ch:110000010110 .ch:Set ch:binary}=`0o6026` {ch:octal} - [1334] {ch:chroma/stabilityIndex ^^xsd:integer}. **KEKian** {label}.

`110100000110` {=ch:110100000110 .ch:Set ch:binary}=`0o6406` {ch:octal} - [1335] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOPian** {label}.

`110110000010` {=ch:110110000010 .ch:Set ch:binary}=`0o6602` {ch:octal} - [1336] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIFian** {label}.

`110110100000` {=ch:110110100000 .ch:Set ch:binary}=`0o6640` {ch:octal} - [1337] {ch:chroma/stabilityIndex ^^xsd:integer}. **ANOian** {label}.

`100001101111` {=ch:100001101111 .ch:Set ch:binary}=`0o4157` {ch:octal} - [1338] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 3524** {label}. Also known as *ZALian* {ch:label#dozenal} 

`100001111101` {=ch:100001111101 .ch:Set ch:binary}=`0o4175` {ch:octal} - [1339] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 6342** {label}. Also known as *TANian* {ch:label#dozenal} 

`101100001111` {=ch:101100001111 .ch:Set ch:binary}=`0o5417` {ch:octal} - [1340] {ch:chroma/stabilityIndex ^^xsd:integer}. **Melodic 654** {label}. Also known as *YOMian* {ch:label#dozenal} 

`101111100001` {=ch:101111100001 .ch:Set ch:binary}=`0o5741` {ch:octal} - [1341] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2756** {label}. Also known as *Labyrinthine* {ch:label#bedwell} *NEHian* {ch:label#dozenal} 

`110000110111` {=ch:110000110111 .ch:Set ch:binary}=`0o6067` {ch:octal} - [1342] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2345** {label}. Also known as *YASian* {ch:label#dozenal} 

`110000111110` {=ch:110000111110 .ch:Set ch:binary}=`0o6076` {ch:octal} - [1343] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +234** {label}. Also known as *MEXian* {ch:label#dozenal} 

`110110000111` {=ch:110110000111 .ch:Set ch:binary}=`0o6607` {ch:octal} - [1344] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 765** {label}. Also known as *WORian* {ch:label#dozenal} 

`110111110000` {=ch:110111110000 .ch:Set ch:binary}=`0o6760` {ch:octal} - [1345] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 567** {label}. Also known as *BORian* {ch:label#dozenal} 

`111000011011` {=ch:111000011011 .ch:Set ch:binary}=`0o7033` {ch:octal} - [1346] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +34** {label}. Also known as *VOFian* {ch:label#dozenal} 

`111011000011` {=ch:111011000011 .ch:Set ch:binary}=`0o7303` {ch:octal} - [1347] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7635** {label}. Also known as *TOPian* {ch:label#dozenal} 

`111100001101` {=ch:111100001101 .ch:Set ch:binary}=`0o7415` {ch:octal} - [1348] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 67534** {label}. Also known as *RUQian* {ch:label#dozenal} 

`111101100001` {=ch:111101100001 .ch:Set ch:binary}=`0o7541` {ch:octal} - [1349] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 73456** {label}. Also known as *Quixotic minor* {ch:label#bedwell} *NEYian* {ch:label#dozenal} 

`111110000110` {=ch:111110000110 .ch:Set ch:binary}=`0o7606` {ch:octal} - [1350] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 6345** {label}. Also known as *JOBian* {ch:label#dozenal} 

`111110110000` {=ch:111110110000 .ch:Set ch:binary}=`0o7660` {ch:octal} - [1351] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ultra-Alt 7** {label}. Also known as *BIZian* {ch:label#dozenal} 

`100000101011` {=ch:100000101011 .ch:Set ch:binary}=`0o4053` {ch:octal} - [1352] {ch:chroma/stabilityIndex ^^xsd:integer}. **VENian** {label}.

`100000111010` {=ch:100000111010 .ch:Set ch:binary}=`0o4072` {ch:octal} - [1353] {ch:chroma/stabilityIndex ^^xsd:integer}. **JAVian** {label}.

`101000001110` {=ch:101000001110 .ch:Set ch:binary}=`0o5016` {ch:octal} - [1354] {ch:chroma/stabilityIndex ^^xsd:integer}. **LALian** {label}.

`101010000011` {=ch:101010000011 .ch:Set ch:binary}=`0o5203` {ch:octal} - [1355] {ch:chroma/stabilityIndex ^^xsd:integer}. **BUQian** {label}.

`101011100000` {=ch:101011100000 .ch:Set ch:binary}=`0o5340` {ch:octal} - [1356] {ch:chroma/stabilityIndex ^^xsd:integer}. **ANBian** {label}.

`101110000010` {=ch:101110000010 .ch:Set ch:binary}=`0o5602` {ch:octal} - [1357] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIGian** {label}.

`110000010101` {=ch:110000010101 .ch:Set ch:binary}=`0o6025` {ch:octal} - [1358] {ch:chroma/stabilityIndex ^^xsd:integer}. **RAHian** {label}.

`110101000001` {=ch:110101000001 .ch:Set ch:binary}=`0o6501` {ch:octal} - [1359] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUKian** {label}.

`111000001010` {=ch:111000001010 .ch:Set ch:binary}=`0o7012` {ch:octal} - [1360] {ch:chroma/stabilityIndex ^^xsd:integer}. **HUTian** {label}.

`111010100000` {=ch:111010100000 .ch:Set ch:binary}=`0o7240` {ch:octal} - [1361] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASRian** {label}.

`100001011111` {=ch:100001011111 .ch:Set ch:binary}=`0o4137` {ch:octal} - [1362] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 5234** {label}. Also known as *ZIYian* {ch:label#dozenal} 

`100001111110` {=ch:100001111110 .ch:Set ch:binary}=`0o4176` {ch:octal} - [1363] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant +342** {label}. Also known as *MEQian* {ch:label#dozenal} 

`101000011111` {=ch:101000011111 .ch:Set ch:binary}=`0o5037` {ch:octal} - [1364] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2534** {label}. Also known as *ZEHian* {ch:label#dozenal} 

`101111110000` {=ch:101111110000 .ch:Set ch:binary}=`0o5760` {ch:octal} - [1365] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 2567** {label}. Also known as *BOSian* {ch:label#dozenal} 

`110000101111` {=ch:110000101111 .ch:Set ch:binary}=`0o6057` {ch:octal} - [1366] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2354** {label}. Also known as *YUTian* {ch:label#dozenal} 

`110100001111` {=ch:110100001111 .ch:Set ch:binary}=`0o6417` {ch:octal} - [1367] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +54** {label}. Also known as *YILian* {ch:label#dozenal} 

`111000010111` {=ch:111000010111 .ch:Set ch:binary}=`0o7027` {ch:octal} - [1368] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian+345** {label}. Also known as *XOFian* {ch:label#dozenal} 

`111010000111` {=ch:111010000111 .ch:Set ch:binary}=`0o7207` {ch:octal} - [1369] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 7653** {label}. Also known as *WOPian* {ch:label#dozenal} 

`111100001011` {=ch:111100001011 .ch:Set ch:binary}=`0o7413` {ch:octal} - [1370] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygian +34** {label}. Also known as *VAJian* {ch:label#dozenal} 

`111101000011` {=ch:111101000011 .ch:Set ch:binary}=`0o7503` {ch:octal} - [1371] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 76345** {label}. Also known as *TIKian* {ch:label#dozenal} 

`111110000101` {=ch:111110000101 .ch:Set ch:binary}=`0o7605` {ch:octal} - [1372] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 67345** {label}. Also known as *Quixotic* {ch:label#bedwell} *PUWian* {ch:label#dozenal} 

`111110100001` {=ch:111110100001 .ch:Set ch:binary}=`0o7641` {ch:octal} - [1373] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 73456** {label}. Also known as *Arcane* {ch:label#bedwell} *NAPian* {ch:label#dozenal} 

`111111000010` {=ch:111111000010 .ch:Set ch:binary}=`0o7702` {ch:octal} - [1374] {ch:chroma/stabilityIndex ^^xsd:integer}. **Infra-Alt 576** {label}. Also known as *GOBian* {ch:label#dozenal} 

`111111010000` {=ch:111111010000 .ch:Set ch:binary}=`0o7720` {ch:octal} - [1375] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ultra-Alt 67** {label}. Also known as *BEGian* {ch:label#dozenal} 

`100000111011` {=ch:100000111011 .ch:Set ch:binary}=`0o4073` {ch:octal} - [1376] {ch:chroma/stabilityIndex ^^xsd:integer}. **WANian** {label}.

`100010001111` {=ch:100010001111 .ch:Set ch:binary}=`0o4217` {ch:octal} - [1377] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ponimic** {label}. Also known as *YOPian* {ch:label#dozenal} *Thydimic* {ch:label#zeitler} 

`100011111000` {=ch:100011111000 .ch:Set ch:binary}=`0o4370` {ch:octal} - [1378] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kadimic** {label}. Also known as *DALian* {ch:label#dozenal} 

`101110000011` {=ch:101110000011 .ch:Set ch:binary}=`0o5603` {ch:octal} - [1379] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIYian** {label}.

`110000011101` {=ch:110000011101 .ch:Set ch:binary}=`0o6035` {ch:octal} - [1380] {ch:chroma/stabilityIndex ^^xsd:integer}. **SIJian** {label}.

`110001000111` {=ch:110001000111 .ch:Set ch:binary}=`0o6107` {ch:octal} - [1381] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thanimic** {label}. Also known as *WOWian* {ch:label#dozenal} *Polimic* {ch:label#zeitler} 

`110111000001` {=ch:110111000001 .ch:Set ch:binary}=`0o6701` {ch:octal} - [1382] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUTian** {label}.

`111000001110` {=ch:111000001110 .ch:Set ch:binary}=`0o7016` {ch:octal} - [1383] {ch:chroma/stabilityIndex ^^xsd:integer}. **LAMian** {label}.

`111000100011` {=ch:111000100011 .ch:Set ch:binary}=`0o7043` {ch:octal} - [1384] {ch:chroma/stabilityIndex ^^xsd:integer}. **Polimic** {label}. Also known as *TOYian* {ch:label#dozenal} *Thanimic* {ch:label#zeitler} 

`111011100000` {=ch:111011100000 .ch:Set ch:binary}=`0o7340` {ch:octal} - [1385] {ch:chroma/stabilityIndex ^^xsd:integer}. **SMOian** {label}.

`111100010001` {=ch:111100010001 .ch:Set ch:binary}=`0o7421` {ch:octal} - [1386] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thydimic** {label}. Also known as *NISian* {ch:label#dozenal} *Ponimic* {ch:label#zeitler} 

`111110001000` {=ch:111110001000 .ch:Set ch:binary}=`0o7610` {ch:octal} - [1387] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gynimic** {label}. Also known as *BUNian* {ch:label#dozenal} 

`100000110111` {=ch:100000110111 .ch:Set ch:binary}=`0o4067` {ch:octal} - [1388] {ch:chroma/stabilityIndex ^^xsd:integer}. **YARian** {label}.

`100000111101` {=ch:100000111101 .ch:Set ch:binary}=`0o4075` {ch:octal} - [1389] {ch:chroma/stabilityIndex ^^xsd:integer}. **SUVian** {label}.

`100001001111` {=ch:100001001111 .ch:Set ch:binary}=`0o4117` {ch:octal} - [1390] {ch:chroma/stabilityIndex ^^xsd:integer}. **YOYian** {label}.

`100001111100` {=ch:100001111100 .ch:Set ch:binary}=`0o4174` {ch:octal} - [1391] {ch:chroma/stabilityIndex ^^xsd:integer}. **GAVian** {label}.

`100100001111` {=ch:100100001111 .ch:Set ch:binary}=`0o4417` {ch:octal} - [1392] {ch:chroma/stabilityIndex ^^xsd:integer}. **YIKian** {label}.

`100111110000` {=ch:100111110000 .ch:Set ch:binary}=`0o4760` {ch:octal} - [1393] {ch:chroma/stabilityIndex ^^xsd:integer}. **BOQian** {label}.

`101100000111` {=ch:101100000111 .ch:Set ch:binary}=`0o5407` {ch:octal} - [1394] {ch:chroma/stabilityIndex ^^xsd:integer}. **WIJian** {label}.

`101111000001` {=ch:101111000001 .ch:Set ch:binary}=`0o5701` {ch:octal} - [1395] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUVian** {label}.

`110000011011` {=ch:110000011011 .ch:Set ch:binary}=`0o6033` {ch:octal} - [1396] {ch:chroma/stabilityIndex ^^xsd:integer}. **VOCian** {label}.

`110000011110` {=ch:110000011110 .ch:Set ch:binary}=`0o6036` {ch:octal} - [1397] {ch:chroma/stabilityIndex ^^xsd:integer}. **LULian** {label}.

`110000100111` {=ch:110000100111 .ch:Set ch:binary}=`0o6047` {ch:octal} - [1398] {ch:chroma/stabilityIndex ^^xsd:integer}. **WUQian** {label}.

`110010000111` {=ch:110010000111 .ch:Set ch:binary}=`0o6207` {ch:octal} - [1399] {ch:chroma/stabilityIndex ^^xsd:integer}. **WOMian** {label}.

`110110000011` {=ch:110110000011 .ch:Set ch:binary}=`0o6603` {ch:octal} - [1400] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIXian** {label}.

`110111100000` {=ch:110111100000 .ch:Set ch:binary}=`0o6740` {ch:octal} - [1401] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASUian** {label}.

`111000001101` {=ch:111000001101 .ch:Set ch:binary}=`0o7015` {ch:octal} - [1402] {ch:chroma/stabilityIndex ^^xsd:integer}. **RULian** {label}.

`111000010011` {=ch:111000010011 .ch:Set ch:binary}=`0o7023` {ch:octal} - [1403] {ch:chroma/stabilityIndex ^^xsd:integer}. **UCOian** {label}.

`111001000011` {=ch:111001000011 .ch:Set ch:binary}=`0o7103` {ch:octal} - [1404] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIFian** {label}.

`111011000001` {=ch:111011000001 .ch:Set ch:binary}=`0o7301` {ch:octal} - [1405] {ch:chroma/stabilityIndex ^^xsd:integer}. **MURian** {label}.

`111100000110` {=ch:111100000110 .ch:Set ch:binary}=`0o7406` {ch:octal} - [1406] {ch:chroma/stabilityIndex ^^xsd:integer}. **JORian** {label}.

`111100001001` {=ch:111100001001 .ch:Set ch:binary}=`0o7411` {ch:octal} - [1407] {ch:chroma/stabilityIndex ^^xsd:integer}. **ODUian** {label}.

`111100100001` {=ch:111100100001 .ch:Set ch:binary}=`0o7441` {ch:octal} - [1408] {ch:chroma/stabilityIndex ^^xsd:integer}. **NAFian** {label}.

`111101100000` {=ch:111101100000 .ch:Set ch:binary}=`0o7540` {ch:octal} - [1409] {ch:chroma/stabilityIndex ^^xsd:integer}. **AROian** {label}.

`111110000100` {=ch:111110000100 .ch:Set ch:binary}=`0o7604` {ch:octal} - [1410] {ch:chroma/stabilityIndex ^^xsd:integer}. **DENian** {label}.

`111110010000` {=ch:111110010000 .ch:Set ch:binary}=`0o7620` {ch:octal} - [1411] {ch:chroma/stabilityIndex ^^xsd:integer}. **BAMian** {label}.

`100001000111` {=ch:100001000111 .ch:Set ch:binary}=`0o4107` {ch:octal} - [1412] {ch:chroma/stabilityIndex ^^xsd:integer}. **WOVian** {label}.

`100001111000` {=ch:100001111000 .ch:Set ch:binary}=`0o4170` {ch:octal} - [1413] {ch:chroma/stabilityIndex ^^xsd:integer}. **DABian** {label}.

`100010000111` {=ch:100010000111 .ch:Set ch:binary}=`0o4207` {ch:octal} - [1414] {ch:chroma/stabilityIndex ^^xsd:integer}. **WILian** {label}.

`100011110000` {=ch:100011110000 .ch:Set ch:binary}=`0o4360` {ch:octal} - [1415] {ch:chroma/stabilityIndex ^^xsd:integer}. **BILian** {label}.

`110000100011` {=ch:110000100011 .ch:Set ch:binary}=`0o6043` {ch:octal} - [1416] {ch:chroma/stabilityIndex ^^xsd:integer}. **TOWian** {label}.

`110001000011` {=ch:110001000011 .ch:Set ch:binary}=`0o6103` {ch:octal} - [1417] {ch:chroma/stabilityIndex ^^xsd:integer}. **TICian** {label}.

`111000010001` {=ch:111000010001 .ch:Set ch:binary}=`0o7021` {ch:octal} - [1418] {ch:chroma/stabilityIndex ^^xsd:integer}. **NENian** {label}.

`111000100001` {=ch:111000100001 .ch:Set ch:binary}=`0o7041` {ch:octal} - [1419] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUBian** {label}.

`111100001000` {=ch:111100001000 .ch:Set ch:binary}=`0o7410` {ch:octal} - [1420] {ch:chroma/stabilityIndex ^^xsd:integer}. **BODian** {label}.

`111100010000` {=ch:111100010000 .ch:Set ch:binary}=`0o7420` {ch:octal} - [1421] {ch:chroma/stabilityIndex ^^xsd:integer}. **BACian** {label}.

`100000101110` {=ch:100000101110 .ch:Set ch:binary}=`0o4056` {ch:octal} - [1422] {ch:chroma/stabilityIndex ^^xsd:integer}. **LIWian** {label}.

`101000001011` {=ch:101000001011 .ch:Set ch:binary}=`0o5013` {ch:octal} - [1423] {ch:chroma/stabilityIndex ^^xsd:integer}. **VACian** {label}.

`101110100000` {=ch:101110100000 .ch:Set ch:binary}=`0o5640` {ch:octal} - [1424] {ch:chroma/stabilityIndex ^^xsd:integer}. **ANUian** {label}.

`110100000101` {=ch:110100000101 .ch:Set ch:binary}=`0o6405` {ch:octal} - [1425] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUKian** {label}.

`111010000010` {=ch:111010000010 .ch:Set ch:binary}=`0o7202` {ch:octal} - [1426] {ch:chroma/stabilityIndex ^^xsd:integer}. **GICian** {label}.

`100000011011` {=ch:100000011011 .ch:Set ch:binary}=`0o4033` {ch:octal} - [1427] {ch:chroma/stabilityIndex ^^xsd:integer}. **VOBian** {label}.

`100000011101` {=ch:100000011101 .ch:Set ch:binary}=`0o4035` {ch:octal} - [1428] {ch:chroma/stabilityIndex ^^xsd:integer}. **SIHian** {label}.

`101100000011` {=ch:101100000011 .ch:Set ch:binary}=`0o5403` {ch:octal} - [1429] {ch:chroma/stabilityIndex ^^xsd:integer}. **TEPian** {label}.

`101110000001` {=ch:101110000001 .ch:Set ch:binary}=`0o5601` {ch:octal} - [1430] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOBian** {label}.

`110000001101` {=ch:110000001101 .ch:Set ch:binary}=`0o6015` {ch:octal} - [1431] {ch:chroma/stabilityIndex ^^xsd:integer}. **RUJian** {label}.

`110000001110` {=ch:110000001110 .ch:Set ch:binary}=`0o6016` {ch:octal} - [1432] {ch:chroma/stabilityIndex ^^xsd:integer}. **LAKian** {label}.

`110110000001` {=ch:110110000001 .ch:Set ch:binary}=`0o6601` {ch:octal} - [1433] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOZian** {label}.

`110111000000` {=ch:110111000000 .ch:Set ch:binary}=`0o6700` {ch:octal} - [1434] {ch:chroma/stabilityIndex ^^xsd:integer}. **AHUian** {label}.

`111000000110` {=ch:111000000110 .ch:Set ch:binary}=`0o7006` {ch:octal} - [1435] {ch:chroma/stabilityIndex ^^xsd:integer}. **JOMian** {label}.

`111011000000` {=ch:111011000000 .ch:Set ch:binary}=`0o7300` {ch:octal} - [1436] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASPian** {label}.

`100000111111` {=ch:100000111111 .ch:Set ch:binary}=`0o4077` {ch:octal} - [1437] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt-Maximus** {label}. Also known as *Chromatic Heptamode 1stRotation* {ch:label#western} *ZOSian* {ch:label#dozenal} 

`110000011111` {=ch:110000011111 .ch:Set ch:binary}=`0o6037` {ch:octal} - [1438] {ch:chroma/stabilityIndex ^^xsd:integer}. **Superlydian Augmented 2534** {label}. Also known as *Chromatic Heptamode 2nd Rotation* {ch:label#western} *ZEGian* {ch:label#dozenal} 

`111000001111` {=ch:111000001111 .ch:Set ch:binary}=`0o7017` {ch:octal} - [1439] {ch:chroma/stabilityIndex ^^xsd:integer}. **Heptatonic Chromatic 5** {label}. Also known as *Chromatic Heptamode 3rd Rotation* {ch:label#western} *Phrygian +534* {ch:label#bedwell} *YIJian* {ch:label#dozenal} 

`111100000111` {=ch:111100000111 .ch:Set ch:binary}=`0o7407` {ch:octal} - [1440] {ch:chroma/stabilityIndex ^^xsd:integer}. **Heptatonic Chromatic 4** {label}. Also known as *Chromatic Heptamode 4th Rotation* {ch:label#western} *Phrygian +534* {ch:label#bedwell} *WIKian* {ch:label#dozenal} 

`111110000011` {=ch:111110000011 .ch:Set ch:binary}=`0o7603` {ch:octal} - [1441] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 76345** {label}. Also known as *Chromatic Heptamode 5th Rotation* {ch:label#western} *ADRian* {ch:label#dozenal} 

`111111000001` {=ch:111111000001 .ch:Set ch:binary}=`0o7701` {ch:octal} - [1442] {ch:chroma/stabilityIndex ^^xsd:integer}. **Alt 73456** {label}. Also known as *Arcane minor* {ch:label#bedwell} *Chromatic Heptamode 6th Rotation* {ch:label#western} *MUWian* {ch:label#dozenal} 

`111111100000` {=ch:111111100000 .ch:Set ch:binary}=`0o7740` {ch:octal} - [1443] {ch:chroma/stabilityIndex ^^xsd:integer}. **Heptatonic Chromatic** {label}. Also known as *Alt-minimus* {ch:label#bedwell} *TIZian* {ch:label#dozenal} 

`100000100111` {=ch:100000100111 .ch:Set ch:binary}=`0o4047` {ch:octal} - [1444] {ch:chroma/stabilityIndex ^^xsd:integer}. **WUPian** {label}.

`100000111100` {=ch:100000111100 .ch:Set ch:binary}=`0o4074` {ch:octal} - [1445] {ch:chroma/stabilityIndex ^^xsd:integer}. **GABian** {label}.

`100100000111` {=ch:100100000111 .ch:Set ch:binary}=`0o4407` {ch:octal} - [1446] {ch:chroma/stabilityIndex ^^xsd:integer}. **WIGian** {label}.

`100111100000` {=ch:100111100000 .ch:Set ch:binary}=`0o4740` {ch:octal} - [1447] {ch:chroma/stabilityIndex ^^xsd:integer}. **ASOian** {label}.

`110000010011` {=ch:110000010011 .ch:Set ch:binary}=`0o6023` {ch:octal} - [1448] {ch:chroma/stabilityIndex ^^xsd:integer}. **ETRian** {label}.

`110010000011` {=ch:110010000011 .ch:Set ch:binary}=`0o6203` {ch:octal} - [1449] {ch:chroma/stabilityIndex ^^xsd:integer}. **TISian** {label}.

`111000001001` {=ch:111000001001 .ch:Set ch:binary}=`0o7011` {ch:octal} - [1450] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Kumarapriya** {label}. Also known as *OTRian* {ch:label#dozenal} 

`111001000001` {=ch:111001000001 .ch:Set ch:binary}=`0o7101` {ch:octal} - [1451] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUHian** {label}.

`111100000100` {=ch:111100000100 .ch:Set ch:binary}=`0o7404` {ch:octal} - [1452] {ch:chroma/stabilityIndex ^^xsd:integer}. **DEDian** {label}.

`111100100000` {=ch:111100100000 .ch:Set ch:binary}=`0o7440` {ch:octal} - [1453] {ch:chroma/stabilityIndex ^^xsd:integer}. **APPian** {label}.

`100000101111` {=ch:100000101111 .ch:Set ch:binary}=`0o4057` {ch:octal} - [1454] {ch:chroma/stabilityIndex ^^xsd:integer}. **YUSian** {label}.

`100000111110` {=ch:100000111110 .ch:Set ch:binary}=`0o4076` {ch:octal} - [1455] {ch:chroma/stabilityIndex ^^xsd:integer}. **MEWian** {label}.

`101000001111` {=ch:101000001111 .ch:Set ch:binary}=`0o5017` {ch:octal} - [1456] {ch:chroma/stabilityIndex ^^xsd:integer}. **YIHian** {label}.

`101111100000` {=ch:101111100000 .ch:Set ch:binary}=`0o5740` {ch:octal} - [1457] {ch:chroma/stabilityIndex ^^xsd:integer}. **ATWian** {label}.

`110000010111` {=ch:110000010111 .ch:Set ch:binary}=`0o6027` {ch:octal} - [1458] {ch:chroma/stabilityIndex ^^xsd:integer}. **XICian** {label}.

`110100000111` {=ch:110100000111 .ch:Set ch:binary}=`0o6407` {ch:octal} - [1459] {ch:chroma/stabilityIndex ^^xsd:integer}. **WIHian** {label}.

`111000001011` {=ch:111000001011 .ch:Set ch:binary}=`0o7013` {ch:octal} - [1460] {ch:chroma/stabilityIndex ^^xsd:integer}. **VADian** {label}.

`111010000011` {=ch:111010000011 .ch:Set ch:binary}=`0o7203` {ch:octal} - [1461] {ch:chroma/stabilityIndex ^^xsd:integer}. **TIVian** {label}.

`111100000101` {=ch:111100000101 .ch:Set ch:binary}=`0o7405` {ch:octal} - [1462] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUMian** {label}.

`111101000001` {=ch:111101000001 .ch:Set ch:binary}=`0o7501` {ch:octal} - [1463] {ch:chroma/stabilityIndex ^^xsd:integer}. **MUMian** {label}.

`111110000010` {=ch:111110000010 .ch:Set ch:binary}=`0o7602` {ch:octal} - [1464] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIHian** {label}.

`111110100000` {=ch:111110100000 .ch:Set ch:binary}=`0o7640` {ch:octal} - [1465] {ch:chroma/stabilityIndex ^^xsd:integer}. **ARKian** {label}.

`100000010111` {=ch:100000010111 .ch:Set ch:binary}=`0o4027` {ch:octal} - [1466] {ch:chroma/stabilityIndex ^^xsd:integer}. **XIBian** {label}.

`100000011110` {=ch:100000011110 .ch:Set ch:binary}=`0o4036` {ch:octal} - [1467] {ch:chroma/stabilityIndex ^^xsd:integer}. **LUKian** {label}.

`101000000111` {=ch:101000000111 .ch:Set ch:binary}=`0o5007` {ch:octal} - [1468] {ch:chroma/stabilityIndex ^^xsd:integer}. **WIDian** {label}.

`101111000000` {=ch:101111000000 .ch:Set ch:binary}=`0o5700` {ch:octal} - [1469] {ch:chroma/stabilityIndex ^^xsd:integer}. **AJUian** {label}.

`110000001011` {=ch:110000001011 .ch:Set ch:binary}=`0o6013` {ch:octal} - [1470] {ch:chroma/stabilityIndex ^^xsd:integer}. **VABian** {label}.

`110100000011` {=ch:110100000011 .ch:Set ch:binary}=`0o6403` {ch:octal} - [1471] {ch:chroma/stabilityIndex ^^xsd:integer}. **REHian** {label}.

`111000000101` {=ch:111000000101 .ch:Set ch:binary}=`0o7005` {ch:octal} - [1472] {ch:chroma/stabilityIndex ^^xsd:integer}. **PUHian** {label}.

`111010000001` {=ch:111010000001 .ch:Set ch:binary}=`0o7201` {ch:octal} - [1473] {ch:chroma/stabilityIndex ^^xsd:integer}. **MOXian** {label}.

`111100000010` {=ch:111100000010 .ch:Set ch:binary}=`0o7402` {ch:octal} - [1474] {ch:chroma/stabilityIndex ^^xsd:integer}. **GIXian** {label}.

`111101000000` {=ch:111101000000 .ch:Set ch:binary}=`0o7500` {ch:octal} - [1475] {ch:chroma/stabilityIndex ^^xsd:integer}. **AGOian** {label}.

`100000011111` {=ch:100000011111 .ch:Set ch:binary}=`0o4037` {ch:octal} - [1476] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Chromatic Descending** {label}. Also known as *ZEFian* {ch:label#dozenal} 

`110000001111` {=ch:110000001111 .ch:Set ch:binary}=`0o6017` {ch:octal} - [1477] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Chromatic 5** {label}. Also known as *YIGian* {ch:label#dozenal} 

`111000000111` {=ch:111000000111 .ch:Set ch:binary}=`0o7007` {ch:octal} - [1478] {ch:chroma/stabilityIndex ^^xsd:integer}. **WIFian** {label}.

`111100000011` {=ch:111100000011 .ch:Set ch:binary}=`0o7403` {ch:octal} - [1479] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Chromatic 3** {label}. Also known as *TEQian* {ch:label#dozenal} 

`111110000001` {=ch:111110000001 .ch:Set ch:binary}=`0o7601` {ch:octal} - [1480] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Chromatic 4** {label}. Also known as *MOCian* {ch:label#dozenal} 

`111111000000` {=ch:111111000000 .ch:Set ch:binary}=`0o7700` {ch:octal} - [1481] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hexatonic Chromatic** {label}. Also known as *ABLian* {ch:label#dozenal} 

`100000001111` {=ch:100000001111 .ch:Set ch:binary}=`0o4017` {ch:octal} - [1482] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pentatonic Chromatic Descending** {label}. Also known as *YIFian* {ch:label#dozenal} 

`110000000111` {=ch:110000000111 .ch:Set ch:binary}=`0o6007` {ch:octal} - [1483] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pentatonic Chromatic 4** {label}. Also known as *WICian* {ch:label#dozenal} 

`111000000011` {=ch:111000000011 .ch:Set ch:binary}=`0o7003` {ch:octal} - [1484] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pentatonic Chromatic 3** {label}. Also known as *TELian* {ch:label#dozenal} 

`111100000001` {=ch:111100000001 .ch:Set ch:binary}=`0o7401` {ch:octal} - [1485] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pentatonic Chromatic 2** {label}. Also known as *MOSian* {ch:label#dozenal} 

`111110000000` {=ch:111110000000 .ch:Set ch:binary}=`0o7600` {ch:octal} - [1486] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pentatonic Chromatic** {label}. Also known as *AFFian* {ch:label#dozenal} 

`101011011101` {=ch:101011011101 .ch:Set ch:binary}=`0o5335` {ch:octal} - [1487] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major Bebop** {label}. Also known as *Bebop Major* {ch:label#jazz} *Harris' Diminished 6th* {ch:label#composer} *Altered Mixolydian* {ch:label#western} *Ionoptyllic* {ch:label#zeitler} *SUNian* {ch:label#dozenal} *Gycryllic* {ch:label#zeitler} 

`101101011011` {=ch:101101011011 .ch:Set ch:binary}=`0o5533` {ch:octal} - [1488] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bebop Harmonic Minor** {label}. Also known as *Gregorian Nr.4* {ch:label#western} *Farahfaza* {ch:label#arabic} *Raga Suha* {ch:label#carnatic} *Raga Suha Kanada* {ch:label#carnatic} *Gregorian Number 4* {ch:label#gregorian_numbered} *Utility Minor* {ch:label#unknown} *Katodyllic* {ch:label#zeitler} *WABian* {ch:label#dozenal} *Mogyllic* {ch:label#zeitler} 

`101101110110` {=ch:101101110110 .ch:Set ch:binary}=`0o5566` {ch:octal} - [1489] {ch:chroma/stabilityIndex ^^xsd:integer}. **Blues Scale II** {label}. Also known as *Aeoloryllic* {ch:label#zeitler} *KUXian* {ch:label#dozenal} 

`101110110101` {=ch:101110110101 .ch:Set ch:binary}=`0o5665` {ch:octal} - [1490] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gycryllic** {label}. Also known as *RILian* {ch:label#dozenal} *Ionoptyllic* {ch:label#zeitler} 

`110101101110` {=ch:110101101110 .ch:Set ch:binary}=`0o6556` {ch:octal} - [1491] {ch:chroma/stabilityIndex ^^xsd:integer}. **Moptyllic** {label}. Also known as *LOWian* {ch:label#dozenal} 

`110110101101` {=ch:110110101101 .ch:Set ch:binary}=`0o6655` {ch:octal} - [1492] {ch:chroma/stabilityIndex ^^xsd:integer}. **Magen Abot 2** {label}. Also known as *Magen Abot II* {ch:label#jewish} *Mogyllic* {ch:label#zeitler} *SEKian* {ch:label#dozenal} *Katodyllic* {ch:label#zeitler} 

`110111011010` {=ch:110111011010 .ch:Set ch:binary}=`0o6732` {ch:octal} - [1493] {ch:chroma/stabilityIndex ^^xsd:integer}. **Spanish Phrygian** {label}. Also known as *Altered Dominant A* {ch:label#western_altered} *Thydyllic* {ch:label#zeitler} *JARian* {ch:label#dozenal} 

`111011010110` {=ch:111011010110 .ch:Set ch:binary}=`0o7326` {ch:octal} - [1494] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lyryllic** {label}. Also known as *KOQian* {ch:label#dozenal} 

`101011010111` {=ch:101011010111 .ch:Set ch:binary}=`0o5327` {ch:octal} - [1495] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dominant Bebop** {label}. Also known as *Bebop Dominant* {ch:label#jazz} *Gregorian Nr.6* {ch:label#western} *Quartal Octamode 8th Rotation* {ch:label#western} *Mixionian* {ch:label#western_mixed} *Major/Mixolydian Mixed* {ch:label#western_mixed} *Ionian/Mixolydian Mixed* {ch:label#western_mixed} *Genus Diatonicum* {ch:label#greek} *Raga Khamaj* {ch:label#carnatic} *Desh Malhar* {ch:label#unknown} *Devagandhari* {ch:label#unknown} *Bihagara* {ch:label#unknown} *Rast* {ch:label#unknown} *Alhaiya Bilaval* {ch:label#hindustani} *Gregorian Number 6* {ch:label#gregorian_numbered} *Chinese Eight-Tone* {ch:label#exoticisms} *Aerycryllic* {ch:label#zeitler} *YAKian* {ch:label#dozenal} *Godyllic* {ch:label#zeitler} 

`111010110101` {=ch:111010110101 .ch:Set ch:binary}=`0o7265` {ch:octal} - [1496] {ch:chroma/stabilityIndex ^^xsd:integer}. **Quartal Octamode 10th Rotation** {label}. Also known as *Godyllic* {ch:label#zeitler} *RIHian* {ch:label#dozenal} *Aerycryllic* {ch:label#zeitler} 

`101011110101` {=ch:101011110101 .ch:Set ch:binary}=`0o5365` {ch:octal} - [1497] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ichikotsuchô** {label}. Also known as *Ishikotsucho* {ch:label#japanese} *Sôjô* {ch:label#japanese} *Quartal Octamode 3rd Rotation* {ch:label#western} *Lydionian* {ch:label#western_mixed} *Major/Lydian Mixed* {ch:label#western_mixed} *Raga Yaman Kalyan* {ch:label#carnatic} *Chayanat* {ch:label#unknown} *Bihag* {ch:label#unknown} *Hamir Kalyani* {ch:label#unknown} *Kedar* {ch:label#unknown} *Gaud Sarang* {ch:label#unknown} *Genus Diatonicum Veterum Correctum* {ch:label#greek} *Gregorian Number 5* {ch:label#gregorian_numbered} *Kubilai's Mongol Scale* {ch:label#exoticisms} *Zylyllic* {ch:label#zeitler} *ROZian* {ch:label#dozenal} 

`101101011110` {=ch:101101011110 .ch:Set ch:binary}=`0o5536` {ch:octal} - [1498] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mukhari** {label}. Also known as *Gregorian Nr.1* {ch:label#western} *Quartal Octamode 6th Rotation* {ch:label#western} *Anandabhairavi* {ch:label#hindustani} *Deshi* {ch:label#unknown} *Manji* {ch:label#unknown} *Gregorian Number 1* {ch:label#gregorian_numbered} *Dorian/Aeolian Mixed* {ch:label#western_mixed} *Gadyllic* {ch:label#zeitler} *MAKian* {ch:label#dozenal} 

`101111010110` {=ch:101111010110 .ch:Set ch:binary}=`0o5726` {ch:octal} - [1499] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Bebop** {label}. Also known as *Dorian Bebop* {ch:label#jazz} *Bebop Dorian* {ch:label#jazz} *Mixodorian* {ch:label#western_mixed} *Mixolydian/Dorian Mixed* {ch:label#western_mixed} *Raga Zilla* {ch:label#carnatic} *Quartal Octamode 1st Rotation* {ch:label#western} *Mixodyllic* {ch:label#zeitler} *KOTian* {ch:label#dozenal} 

`110101101011` {=ch:110101101011 .ch:Set ch:binary}=`0o6553` {ch:octal} - [1500] {ch:chroma/stabilityIndex ^^xsd:integer}. **Prokofiev** {label}. Also known as *Mugham Segah* {ch:label#azerbaijan} *Quartal Octamode 9th Rotation* {ch:label#western} *Epiphyllic* {ch:label#zeitler} *VONian* {ch:label#dozenal} 

`110101111010` {=ch:110101111010 .ch:Set ch:binary}=`0o6572` {ch:octal} - [1501] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bebop Locrian** {label}. Also known as *Phrygian/Locrian Mixed* {ch:label#western_mixed} *Quartal Octamode 4th Rotation* {ch:label#western} *Solyllic* {ch:label#zeitler} *JIVian* {ch:label#dozenal} 

`111101011010` {=ch:111101011010 .ch:Set ch:binary}=`0o7532` {ch:octal} - [1502] {ch:chroma/stabilityIndex ^^xsd:integer}. **Quartal Octamode** {label}. Also known as *Phrygiolian* {ch:label#western_mixed} *Phrygian/Aeolian Mixed* {ch:label#western_mixed} *Soryllic* {ch:label#zeitler} *JAKian* {ch:label#dozenal} 

`100111011011` {=ch:100111011011 .ch:Set ch:binary}=`0o4733` {ch:octal} - [1503] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dydyllic** {label}. Also known as *WAJian* {ch:label#dozenal} *Rygyllic* {ch:label#zeitler} 

`101101110011` {=ch:101101110011 .ch:Set ch:binary}=`0o5563` {ch:octal} - [1504] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bycryllic** {label}. Also known as *UPPian* {ch:label#dozenal} *Zathyllic* {ch:label#zeitler} 

`101110011101` {=ch:101110011101 .ch:Set ch:binary}=`0o5635` {ch:octal} - [1505] {ch:chroma/stabilityIndex ^^xsd:integer}. **Panyllic** {label}. Also known as *SOYian* {ch:label#dozenal} 

`110011101101` {=ch:110011101101 .ch:Set ch:binary}=`0o6355` {ch:octal} - [1506] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zathyllic** {label}. Also known as *SIYian* {ch:label#dozenal} *Bycryllic* {ch:label#zeitler} 

`110110111001` {=ch:110110111001 .ch:Set ch:binary}=`0o6671` {ch:octal} - [1507] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mirage Scale** {label}. Also known as *Rygyllic* {ch:label#zeitler} *GITian* {ch:label#dozenal} *Dydyllic* {ch:label#zeitler} 

`110111001110` {=ch:110111001110 .ch:Set ch:binary}=`0o6716` {ch:octal} - [1508] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zacryllic** {label}. Also known as *LISian* {ch:label#dozenal} 

`111001110110` {=ch:111001110110 .ch:Set ch:binary}=`0o7166` {ch:octal} - [1509] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyryllic** {label}. Also known as *KUTian* {ch:label#dozenal} 

`111011011100` {=ch:111011011100 .ch:Set ch:binary}=`0o7334` {ch:octal} - [1510] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thogyllic** {label}. Also known as *FUWian* {ch:label#dozenal} 

`101010110111` {=ch:101010110111 .ch:Set ch:binary}=`0o5267` {ch:octal} - [1511] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bebop Lydian Dominant** {label}. Also known as *Spanish Octamode 8th Rotation* {ch:label#western} *Rocryllic* {ch:label#zeitler} *YEDian* {ch:label#dozenal} *Staptyllic* {ch:label#zeitler} 

`101010111101` {=ch:101010111101 .ch:Set ch:binary}=`0o5275` {ch:octal} - [1512] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionocryllic** {label}. Also known as *TAGian* {ch:label#dozenal} *Katagyllic* {ch:label#zeitler} 

`101011011110` {=ch:101011011110 .ch:Set ch:binary}=`0o5336` {ch:octal} - [1513] {ch:chroma/stabilityIndex ^^xsd:integer}. **Spanish Octamode 6th Rotation** {label}. Also known as *Zyryllic* {ch:label#zeitler} *MAPian* {ch:label#dozenal} 

`101011110110` {=ch:101011110110 .ch:Set ch:binary}=`0o5366` {ch:octal} - [1514] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gocryllic** {label}. Also known as *LABian* {ch:label#dozenal} 

`101101010111` {=ch:101101010111 .ch:Set ch:binary}=`0o5527` {ch:octal} - [1515] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Mian Ki Malhar** {label}. Also known as *Dorian Bebop Alternate* {ch:label#jazz} *Bahar* {ch:label#unknown} *Sindhura* {ch:label#unknown} *Goptyllic* {ch:label#zeitler} *YAFian* {ch:label#dozenal} *Gothyllic* {ch:label#zeitler} 

`101101111010` {=ch:101101111010 .ch:Set ch:binary}=`0o5572` {ch:octal} - [1516] {ch:chroma/stabilityIndex ^^xsd:integer}. **Spanish Octamode 4th Rotation** {label}. Also known as *Sagyllic* {ch:label#zeitler} *JIWian* {ch:label#dozenal} 

`101111010101` {=ch:101111010101 .ch:Set ch:binary}=`0o5725` {ch:octal} - [1517] {ch:chroma/stabilityIndex ^^xsd:integer}. **Spanish Octamode 1st Rotation** {label}. Also known as *Katagyllic* {ch:label#zeitler} *RIRian* {ch:label#dozenal} *Ionocryllic* {ch:label#zeitler} 

`101111011010` {=ch:101111011010 .ch:Set ch:binary}=`0o5732` {ch:octal} - [1518] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epiryllic** {label}. Also known as *JASian* {ch:label#dozenal} 

`110101011011` {=ch:110101011011 .ch:Set ch:binary}=`0o6533` {ch:octal} - [1519] {ch:chroma/stabilityIndex ^^xsd:integer}. **Hamel** {label}. Also known as *Peter Hamel Octatonic* {ch:label#composer} *Spanish Octamode 9th Rotation* {ch:label#western} *Lythyllic* {ch:label#zeitler} *VUBian* {ch:label#dozenal} *Danyllic* {ch:label#zeitler} 

`110101011110` {=ch:110101011110 .ch:Set ch:binary}=`0o6536` {ch:octal} - [1520] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epocryllic** {label}. Also known as *MAJian* {ch:label#dozenal} 

`110110101011` {=ch:110110101011 .ch:Set ch:binary}=`0o6653` {ch:octal} - [1521] {ch:chroma/stabilityIndex ^^xsd:integer}. **Magen Abot 1** {label}. Also known as *Magen Abot I* {ch:label#jewish} *Danyllic* {ch:label#zeitler} *VIDian* {ch:label#dozenal} *Lythyllic* {ch:label#zeitler} 

`110111101010` {=ch:110111101010 .ch:Set ch:binary}=`0o6752` {ch:octal} - [1522] {ch:chroma/stabilityIndex ^^xsd:integer}. **Espla's Scale** {label}. Also known as *Eight-tone Spanish* {ch:label#exoticisms} *Espla 8 Tone Spanish* {ch:label#western} *Spanish Octamode 2nd Rotation* {ch:label#western} *Ahava Rabba* {ch:label#jewish} *Epinyllic* {ch:label#zeitler} *IPUian* {ch:label#dozenal} 

`111010101101` {=ch:111010101101 .ch:Set ch:binary}=`0o7255` {ch:octal} - [1523] {ch:chroma/stabilityIndex ^^xsd:integer}. **Spanish Octamode 10th Rotation** {label}. Also known as *Gothyllic* {ch:label#zeitler} *SEHian* {ch:label#dozenal} *Goptyllic* {ch:label#zeitler} 

`111011010101` {=ch:111011010101 .ch:Set ch:binary}=`0o7325` {ch:octal} - [1524] {ch:chroma/stabilityIndex ^^xsd:integer}. **Staptyllic** {label}. Also known as *RENian* {ch:label#dozenal} *Rocryllic* {ch:label#zeitler} 

`111101010110` {=ch:111101010110 .ch:Set ch:binary}=`0o7526` {ch:octal} - [1525] {ch:chroma/stabilityIndex ^^xsd:integer}. **Adonai Malakh** {label}. Also known as *Adonai Malah* {ch:label#jewish} *Jewish* {ch:label#exoticisms} *Spanish Octamode* {ch:label#exoticisms} *Spanish Octamode Basic* {ch:label#western} *Ragyllic* {ch:label#zeitler} *KILian* {ch:label#dozenal} 

`111101101010` {=ch:111101101010 .ch:Set ch:binary}=`0o7552` {ch:octal} - [1526] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeradyllic** {label}. Also known as *INOian* {ch:label#dozenal} 

`101011011011` {=ch:101011011011 .ch:Set ch:binary}=`0o5333` {ch:octal} - [1527] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stogyllic** {label}. Also known as *WAGian* {ch:label#dozenal} *Garyllic* {ch:label#zeitler} 

`101011101101` {=ch:101011101101 .ch:Set ch:binary}=`0o5355` {ch:octal} - [1528] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dalyllic** {label}. Also known as *SIZian* {ch:label#dozenal} *Stalyllic* {ch:label#zeitler} 

`101101011101` {=ch:101101011101 .ch:Set ch:binary}=`0o5535` {ch:octal} - [1529] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bebop Minor** {label}. Also known as *Bebop Melodic Minor* {ch:label#jazz} *Melodic Minor Bebop* {ch:label#jazz} *Minor Bebop* {ch:label#jazz} *Zirafkend* {ch:label#arabic} *Ionacryllic* {ch:label#zeitler} *SUJian* {ch:label#dozenal} *Mocryllic* {ch:label#zeitler} 

`101101101011` {=ch:101101101011 .ch:Set ch:binary}=`0o5553` {ch:octal} - [1530] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gathyllic** {label}. Also known as *VOPian* {ch:label#dozenal} *Baryllic* {ch:label#zeitler} 

`101101101110` {=ch:101101101110 .ch:Set ch:binary}=`0o5556` {ch:octal} - [1531] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionidyllic** {label}. Also known as *LOXian* {ch:label#dozenal} 

`101101110101` {=ch:101101110101 .ch:Set ch:binary}=`0o5565` {ch:octal} - [1532] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stalyllic** {label}. Also known as *ROVian* {ch:label#dozenal} *Dalyllic* {ch:label#zeitler} 

`101110101101` {=ch:101110101101 .ch:Set ch:binary}=`0o5655` {ch:octal} - [1533] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mocryllic** {label}. Also known as *SELian* {ch:label#dozenal} *Ionacryllic* {ch:label#zeitler} 

`101110110110` {=ch:101110110110 .ch:Set ch:binary}=`0o5666` {ch:octal} - [1534] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyphyllic** {label}. Also known as *KUNian* {ch:label#dozenal} 

`110101101101` {=ch:110101101101 .ch:Set ch:binary}=`0o6555` {ch:octal} - [1535] {ch:chroma/stabilityIndex ^^xsd:integer}. **Baryllic** {label}. Also known as *SITian* {ch:label#dozenal} *Gathyllic* {ch:label#zeitler} 

`110101110110` {=ch:110101110110 .ch:Set ch:binary}=`0o6566` {ch:octal} - [1536] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stylyllic** {label}. Also known as *KUWian* {ch:label#dozenal} 

`110110101110` {=ch:110110101110 .ch:Set ch:binary}=`0o6656` {ch:octal} - [1537] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixopyryllic** {label}. Also known as *LOMian* {ch:label#dozenal} 

`110110110101` {=ch:110110110101 .ch:Set ch:binary}=`0o6665` {ch:octal} - [1538] {ch:chroma/stabilityIndex ^^xsd:integer}. **Shostakovich** {label}. Also known as *Garyllic* {ch:label#zeitler} *RIKian* {ch:label#dozenal} *Stogyllic* {ch:label#zeitler} 

`110110111010` {=ch:110110111010 .ch:Set ch:binary}=`0o6672` {ch:octal} - [1539] {ch:chroma/stabilityIndex ^^xsd:integer}. **Altered Dominant B** {label}. Also known as *Stonyllic* {ch:label#zeitler} *JELian* {ch:label#dozenal} 

`110111010110` {=ch:110111010110 .ch:Set ch:binary}=`0o6726` {ch:octal} - [1540] {ch:chroma/stabilityIndex ^^xsd:integer}. **JG Octatonic** {label}. Also known as *Poryllic* {ch:label#zeitler} *KOSian* {ch:label#dozenal} 

`111010110110` {=ch:111010110110 .ch:Set ch:binary}=`0o7266` {ch:octal} - [1541] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolyryllic** {label}. Also known as *KUKian* {ch:label#dozenal} 

`111011011010` {=ch:111011011010 .ch:Set ch:binary}=`0o7332` {ch:octal} - [1542] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zaptyllic** {label}. Also known as *UGRian* {ch:label#dozenal} 

`100110111011` {=ch:100110111011 .ch:Set ch:binary}=`0o4673` {ch:octal} - [1543] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyptyllic** {label}. Also known as *WECian* {ch:label#dozenal} *Layllic* {ch:label#zeitler} 

`100111011101` {=ch:100111011101 .ch:Set ch:binary}=`0o4735` {ch:octal} - [1544] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lonyllic** {label}. Also known as *SUQian* {ch:label#dozenal} *Aeolaryllic* {ch:label#zeitler} 

`101100111011` {=ch:101100111011 .ch:Set ch:binary}=`0o5473` {ch:octal} - [1545] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thadyllic** {label}. Also known as *WAVian* {ch:label#dozenal} *Ganyllic* {ch:label#zeitler} 

`101110011011` {=ch:101110011011 .ch:Set ch:binary}=`0o5633` {ch:octal} - [1546] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sabach** {label}. Also known as *Sambah* {ch:label#greek} *Kyptyllic* {ch:label#zeitler} *VUSian* {ch:label#dozenal} *Aeolynyllic* {ch:label#zeitler} 

`101110110011` {=ch:101110110011 .ch:Set ch:binary}=`0o5663` {ch:octal} - [1547] {ch:chroma/stabilityIndex ^^xsd:integer}. **Saryllic** {label}. Also known as *UPUian* {ch:label#dozenal} *Sanyllic* {ch:label#zeitler} 

`101110111001` {=ch:101110111001 .ch:Set ch:binary}=`0o5671` {ch:octal} - [1548] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolaryllic** {label}. Also known as *PIHian* {ch:label#dozenal} *Lonyllic* {ch:label#zeitler} 

`110011011101` {=ch:110011011101 .ch:Set ch:binary}=`0o6335` {ch:octal} - [1549] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Saurashtra** {label}. Also known as *Sanyllic* {ch:label#zeitler} *SUMian* {ch:label#dozenal} *Saryllic* {ch:label#zeitler} 

`110011101110` {=ch:110011101110 .ch:Set ch:binary}=`0o6356` {ch:octal} - [1550] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lynyllic** {label}. Also known as *LOBian* {ch:label#dozenal} 

`110110011101` {=ch:110110011101 .ch:Set ch:binary}=`0o6635` {ch:octal} - [1551] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolynyllic** {label}. Also known as *SOXian* {ch:label#dozenal} *Kyptyllic* {ch:label#zeitler} 

`110111001101` {=ch:110111001101 .ch:Set ch:binary}=`0o6715` {ch:octal} - [1552] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ganyllic** {label}. Also known as *SAQian* {ch:label#dozenal} *Thadyllic* {ch:label#zeitler} 

`110111011001` {=ch:110111011001 .ch:Set ch:binary}=`0o6731` {ch:octal} - [1553] {ch:chroma/stabilityIndex ^^xsd:integer}. **Layllic** {label}. Also known as *PEMian* {ch:label#dozenal} *Thyptyllic* {ch:label#zeitler} 

`110111011100` {=ch:110111011100 .ch:Set ch:binary}=`0o6734` {ch:octal} - [1554] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionogyllic** {label}. Also known as *FUYian* {ch:label#dozenal} 

`111001101110` {=ch:111001101110 .ch:Set ch:binary}=`0o7156` {ch:octal} - [1555] {ch:chroma/stabilityIndex ^^xsd:integer}. **Salyllic** {label}. Also known as *LOTian* {ch:label#dozenal} 

`111011001110` {=ch:111011001110 .ch:Set ch:binary}=`0o7316` {ch:octal} - [1556] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thacryllic** {label}. Also known as *LEQian* {ch:label#dozenal} 

`111011100110` {=ch:111011100110 .ch:Set ch:binary}=`0o7346` {ch:octal} - [1557] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katygyllic** {label}. Also known as *KECian* {ch:label#dozenal} 

`111011101100` {=ch:111011101100 .ch:Set ch:binary}=`0o7354` {ch:octal} - [1558] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sathyllic** {label}. Also known as *EBSian* {ch:label#dozenal} 

`101101110111` {=ch:101101110111 .ch:Set ch:binary}=`0o5567` {ch:octal} - [1559] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode 8th Rotation** {label}. Also known as *Epyrygic* {ch:label#zeitler} *YISian* {ch:label#dozenal} *Modygic* {ch:label#zeitler} 

`101101111011` {=ch:101101111011 .ch:Set ch:binary}=`0o5573` {ch:octal} - [1560] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolorygic** {label}. Also known as *WEPian* {ch:label#dozenal} *Goptygic* {ch:label#zeitler} 

`101110110111` {=ch:101110110111 .ch:Set ch:binary}=`0o5667` {ch:octal} - [1561] {ch:chroma/stabilityIndex ^^xsd:integer}. **Moptygic** {label}. Also known as *YEJian* {ch:label#dozenal} *Zyrygic* {ch:label#zeitler} 

`101110111101` {=ch:101110111101 .ch:Set ch:binary}=`0o5675` {ch:octal} - [1562] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nine Tone Scale** {label}. Also known as *Diminishing Nonamode 5th Rotation* {ch:label#western} *Staptygic* {ch:label#zeitler} *TALian* {ch:label#dozenal} *Gycrygic* {ch:label#zeitler} 

`101111011011` {=ch:101111011011 .ch:Set ch:binary}=`0o5733` {ch:octal} - [1563] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode 1st Rotation** {label}. Also known as *Epocrygic* {ch:label#zeitler} *WALian* {ch:label#dozenal} *Gocrygic* {ch:label#zeitler} 

`101111011101` {=ch:101111011101 .ch:Set ch:binary}=`0o5735` {ch:octal} - [1564] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gycrygic** {label}. Also known as *ASKian* {ch:label#dozenal} *Staptygic* {ch:label#zeitler} 

`110110111011` {=ch:110110111011 .ch:Set ch:binary}=`0o6673` {ch:octal} - [1565] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode 9th Rotation** {label}. Also known as *Sadygic* {ch:label#zeitler} *WEDian* {ch:label#dozenal} *Katodygic* {ch:label#zeitler} 

`110110111101` {=ch:110110111101 .ch:Set ch:binary}=`0o6675` {ch:octal} - [1566] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gocrygic** {label}. Also known as *TAKian* {ch:label#dozenal} *Epocrygic* {ch:label#zeitler} 

`110111011011` {=ch:110111011011 .ch:Set ch:binary}=`0o6733` {ch:octal} - [1567] {ch:chroma/stabilityIndex ^^xsd:integer}. **Moorish Phrygian** {label}. Also known as *Phrygian/Double Harmonic Major Mixed* {ch:label#western_mixed} *Katodygic* {ch:label#zeitler} *WAKian* {ch:label#dozenal} *Sadygic* {ch:label#zeitler} 

`110111011110` {=ch:110111011110 .ch:Set ch:binary}=`0o6736` {ch:octal} - [1568] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode 6th Rotation** {label}. Also known as *Aeradygic* {ch:label#zeitler} *MASian* {ch:label#dozenal} 

`110111101101` {=ch:110111101101 .ch:Set ch:binary}=`0o6755` {ch:octal} - [1569] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode 2nd Rotation** {label}. Also known as *Goptygic* {ch:label#zeitler} *SIDian* {ch:label#dozenal} *Aeolorygic* {ch:label#zeitler} 

`110111101110` {=ch:110111101110 .ch:Set ch:binary}=`0o6756` {ch:octal} - [1570] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thydygic** {label}. Also known as *LOGian* {ch:label#dozenal} 

`111011011101` {=ch:111011011101 .ch:Set ch:binary}=`0o7335` {ch:octal} - [1571] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode** {label}. Also known as *Mixed/Permuted Dorian Mode* {ch:label#western} *Diminishing Nonamode 10th Rotation* {ch:label#western} *Chromatic and Permuted Diatonic Dorian Mixed* {ch:label#western_mixed} *Zyrygic* {ch:label#zeitler} *SUPian* {ch:label#dozenal} *Moptygic* {ch:label#zeitler} 

`111011011110` {=ch:111011011110 .ch:Set ch:binary}=`0o7336` {ch:octal} - [1572] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionocrygic** {label}. Also known as *MAQian* {ch:label#dozenal} 

`111011101101` {=ch:111011101101 .ch:Set ch:binary}=`0o7355` {ch:octal} - [1573] {ch:chroma/stabilityIndex ^^xsd:integer}. **Modygic** {label}. Also known as *SIBian* {ch:label#dozenal} *Epyrygic* {ch:label#zeitler} 

`111011110110` {=ch:111011110110 .ch:Set ch:binary}=`0o7366` {ch:octal} - [1574] {ch:chroma/stabilityIndex ^^xsd:integer}. **Youlan** {label}. Also known as *Diminishing Nonamode 3rd Rotation* {ch:label#western} *In Descending* {ch:label#japanese} *Danygic* {ch:label#zeitler} *LACian* {ch:label#dozenal} 

`111101101110` {=ch:111101101110 .ch:Set ch:binary}=`0o7556` {ch:octal} - [1575] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminishing Nonamode Basic** {label}. Also known as *Rocrygic* {ch:label#zeitler} *LOYian* {ch:label#dozenal} 

`111101110110` {=ch:111101110110 .ch:Set ch:binary}=`0o7566` {ch:octal} - [1576] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lyrygic** {label}. Also known as *KUYian* {ch:label#dozenal} 

`101110111011` {=ch:101110111011 .ch:Set ch:binary}=`0o5673` {ch:octal} - [1577] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 3** {label}. Also known as *Messiaen 3rd Mode Inversed* {ch:label#messiaen} *Third Mode Of Limited Transposition* {ch:label#messiaen} *Tcherepnin Mode II* {ch:label#western} *Tcherepnin Mode 2* {ch:label#western} *Tcherepnin Nonatonic Mode 2* {ch:label#composer} *Phronygic* {ch:label#zeitler} *WEFian* {ch:label#dozenal} *Zydygic* {ch:label#zeitler} 

`110111011101` {=ch:110111011101 .ch:Set ch:binary}=`0o6735` {ch:octal} - [1578] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 3 Rotation 2** {label}. Also known as *Genus Chromaticum* {ch:label#greek} *Tcherepnin Mode I* {ch:label#western} *Tcherepnin Nonatonic Mode 1* {ch:label#composer} *Tcherepnin Mode 1* {ch:label#composer} *Augmented Nine* {ch:label#western_altered} *Zydygic* {ch:label#zeitler} *SURian* {ch:label#dozenal} *Phronygic* {ch:label#zeitler} 

`111011101110` {=ch:111011101110 .ch:Set ch:binary}=`0o7356` {ch:octal} - [1579] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 3 Rotation 1** {label}. Also known as *Messiaen Mode 3 Inverse* {ch:label#messiaen} *Tcherepnin Mode III* {ch:label#western} *Tcherepnin Mode 3* {ch:label#western} *Tcherepnin Nonatonic Mode 3* {ch:label#composer} *Stynygic* {ch:label#zeitler} *LODian* {ch:label#dozenal} 

`101101101101` {=ch:101101101101 .ch:Set ch:binary}=`0o5555` {ch:octal} - [1580] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diminished** {label}. Also known as *Octatonic 2* {ch:label#western} *Whole-Half Step Scale* {ch:label#western} *Auxiliary Diminished* {ch:label#western} *Altering Octatonic Mode Rotation* {ch:label#western} *Messiaen 2nd Mode Inversed* {ch:label#messiaen} *Messiaen Mode 2 Rotation 1* {ch:label#messiaen} *Messiaen Mode 2 Inverse* {ch:label#messiaen} *Modus Conjunctus* {ch:label#composer} *Pijper's Scale* {ch:label#composer} *Arabian A* {ch:label#exoticisms} *MajorDimin* {ch:label#zeitler} *VILian* {ch:label#dozenal} *MajorDimin.* {ch:label#zeitler} 

`110110110110` {=ch:110110110110 .ch:Set ch:binary}=`0o6666` {ch:octal} - [1581] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic** {label}. Also known as *Altering Octatonic Mode Basic* {ch:label#western} *Messiaen Mode 2* {ch:label#messiaen} *Second Mode Of Limited Transposition* {ch:label#messiaen} *Messiaen 2nd Mode* {ch:label#messiaen} *Diminished Blues* {ch:label#jazz} *Auxiliary Diminished Blues* {ch:label#jazz} *MinorDimin* {ch:label#zeitler} *JAMian* {ch:label#dozenal} 

`101100110111` {=ch:101100110111 .ch:Set ch:binary}=`0o5467` {ch:octal} - [1582] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eporyllic** {label}. Also known as *YEYian* {ch:label#dozenal} *Stanyllic* {ch:label#zeitler} 

`110011011110` {=ch:110011011110 .ch:Set ch:binary}=`0o6336` {ch:octal} - [1583] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerynyllic** {label}. Also known as *MANian* {ch:label#dozenal} 

`110110011011` {=ch:110110011011 .ch:Set ch:binary}=`0o6633` {ch:octal} - [1584] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mugham Shüshtär** {label}. Also known as *Mixotharyllic* {ch:label#zeitler} *VURian* {ch:label#dozenal} 

`110111101100` {=ch:110111101100 .ch:Set ch:binary}=`0o6754` {ch:octal} - [1585] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionilyllic** {label}. Also known as *FILian* {ch:label#dozenal} 

`111011001101` {=ch:111011001101 .ch:Set ch:binary}=`0o7315` {ch:octal} - [1586] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stanyllic** {label}. Also known as *SANian* {ch:label#dozenal} *Eporyllic* {ch:label#zeitler} 

`100110111101` {=ch:100110111101 .ch:Set ch:binary}=`0o4675` {ch:octal} - [1587] {ch:chroma/stabilityIndex ^^xsd:integer}. **Doptyllic** {label}. Also known as *TAJian* {ch:label#dozenal} *Manyllic* {ch:label#zeitler} 

`101111011001` {=ch:101111011001 .ch:Set ch:binary}=`0o5731` {ch:octal} - [1588] {ch:chroma/stabilityIndex ^^xsd:integer}. **Manyllic** {label}. Also known as *PENian* {ch:label#dozenal} *Doptyllic* {ch:label#zeitler} 

`111101100110` {=ch:111101100110 .ch:Set ch:binary}=`0o7546` {ch:octal} - [1589] {ch:chroma/stabilityIndex ^^xsd:integer}. **Polyllic** {label}. Also known as *KEXian* {ch:label#dozenal} 

`101011110111` {=ch:101011110111 .ch:Set ch:binary}=`0o5367` {ch:octal} - [1590] {ch:chroma/stabilityIndex ^^xsd:integer}. **Taishikichô** {label}. Also known as *Ryo* {ch:label#japanese} *Raga Chayanat* {ch:label#carnatic} *Lydian/Mixolydian Mixed* {ch:label#western_mixed} *Aerycrygic* {ch:label#zeitler} *YIXian* {ch:label#dozenal} *Zylygic* {ch:label#zeitler} 

`101111010111` {=ch:101111010111 .ch:Set ch:binary}=`0o5727` {ch:octal} - [1591] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Malgunji** {label}. Also known as *Ramdasi Malhar* {ch:label#unknown} *Major/Dorian Mixed* {ch:label#western_mixed} *Blues Enneatonic* {ch:label#jazz} *Sorygic* {ch:label#zeitler} *YAPian* {ch:label#dozenal} *Epithygic* {ch:label#zeitler} 

`101111011110` {=ch:101111011110 .ch:Set ch:binary}=`0o5736` {ch:octal} - [1592] {ch:chroma/stabilityIndex ^^xsd:integer}. **Houseini** {label}. Also known as *Drómos Houzeïni* {ch:label#greek} *Modes of Major Pentatonic Mixed* {ch:label#western_mixed} *Gadygic* {ch:label#zeitler} *MATian* {ch:label#dozenal} 

`110101111011` {=ch:110101111011 .ch:Set ch:binary}=`0o6573` {ch:octal} - [1593] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionoptygic** {label}. Also known as *WENian* {ch:label#dozenal} *Garygic* {ch:label#zeitler} 

`110111101011` {=ch:110111101011 .ch:Set ch:binary}=`0o6753` {ch:octal} - [1594] {ch:chroma/stabilityIndex ^^xsd:integer}. **Garygic** {label}. Also known as *VOXian* {ch:label#dozenal} *Ionoptygic* {ch:label#zeitler} 

`111010111101` {=ch:111010111101 .ch:Set ch:binary}=`0o7275` {ch:octal} - [1595] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epithygic** {label}. Also known as *TAHian* {ch:label#dozenal} *Sorygic* {ch:label#zeitler} 

`111011110101` {=ch:111011110101 .ch:Set ch:binary}=`0o7365` {ch:octal} - [1596] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zylygic** {label}. Also known as *ROBian* {ch:label#dozenal} *Aerycrygic* {ch:label#zeitler} 

`111101011110` {=ch:111101011110 .ch:Set ch:binary}=`0o7536` {ch:octal} - [1597] {ch:chroma/stabilityIndex ^^xsd:integer}. **Diatonic Dorian Mixed** {label}. Also known as *Mixed Chromatic Dorian* {ch:label#western_mixed} *Chromatic Dorian Mixed* {ch:label#western} *Godygic* {ch:label#zeitler} *MALian* {ch:label#dozenal} 

`111101111010` {=ch:111101111010 .ch:Set ch:binary}=`0o7572` {ch:octal} - [1598] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrian/Aeolian Mixed** {label}. Also known as *Solygic* {ch:label#zeitler} *JIXian* {ch:label#dozenal} 

`101010111011` {=ch:101010111011 .ch:Set ch:binary}=`0o5273` {ch:octal} - [1599] {ch:chroma/stabilityIndex ^^xsd:integer}. **Racryllic** {label}. Also known as *WEZian* {ch:label#dozenal} *Stythyllic* {ch:label#zeitler} 

`101011101110` {=ch:101011101110 .ch:Set ch:binary}=`0o5356` {ch:octal} - [1600] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epicryllic** {label}. Also known as *SIVian* {ch:label#dozenal} 

`101110101011` {=ch:101110101011 .ch:Set ch:binary}=`0o5653` {ch:octal} - [1601] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerothyllic** {label}. Also known as *VIFian* {ch:label#dozenal} *Thanyllic* {ch:label#zeitler} 

`101110111010` {=ch:101110111010 .ch:Set ch:binary}=`0o5672` {ch:octal} - [1602] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stygyllic** {label}. Also known as *MEVian* {ch:label#dozenal} 

`110101011101` {=ch:110101011101 .ch:Set ch:binary}=`0o6535` {ch:octal} - [1603] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neapolitan Major and Minor Mixed** {label}. Also known as *Thanyllic* {ch:label#zeitler} *SUHian* {ch:label#dozenal} *Aerothyllic* {ch:label#zeitler} 

`110111010101` {=ch:110111010101 .ch:Set ch:binary}=`0o6725` {ch:octal} - [1604] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stythyllic** {label}. Also known as *REQian* {ch:label#dozenal} *Racryllic* {ch:label#zeitler} 

`111010101110` {=ch:111010101110 .ch:Set ch:binary}=`0o7256` {ch:octal} - [1605] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixoryllic** {label}. Also known as *LIKian* {ch:label#dozenal} 

`111011101010` {=ch:111011101010 .ch:Set ch:binary}=`0o7352` {ch:octal} - [1606] {ch:chroma/stabilityIndex ^^xsd:integer}. **Syryllic** {label}. Also known as *ISPian* {ch:label#dozenal} 

`100101111011` {=ch:100101111011 .ch:Set ch:binary}=`0o4573` {ch:octal} - [1607] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pothyllic** {label}. Also known as *WEMian* {ch:label#dozenal} *Katoryllic* {ch:label#zeitler} 

`100111011110` {=ch:100111011110 .ch:Set ch:binary}=`0o4736` {ch:octal} - [1608] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dagyllic** {label}. Also known as *MARian* {ch:label#dozenal} 

`101001110111` {=ch:101001110111 .ch:Set ch:binary}=`0o5167` {ch:octal} - [1609] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeologyllic** {label}. Also known as *YENian* {ch:label#dozenal} *Rathyllic* {ch:label#zeitler} 

`101110010111` {=ch:101110010111 .ch:Set ch:binary}=`0o5627` {ch:octal} - [1610] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zydyllic** {label}. Also known as *XUSian* {ch:label#dozenal} *Madyllic* {ch:label#zeitler} 

`101111010011` {=ch:101111010011 .ch:Set ch:binary}=`0o5723` {ch:octal} - [1611] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dodyllic** {label}. Also known as *ULOian* {ch:label#dozenal} *Rythyllic* {ch:label#zeitler} 

`101111011100` {=ch:101111011100 .ch:Set ch:binary}=`0o5734` {ch:octal} - [1612] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phronyllic** {label}. Also known as *FUZian* {ch:label#dozenal} 

`110010111101` {=ch:110010111101 .ch:Set ch:binary}=`0o6275` {ch:octal} - [1613] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rythyllic** {label}. Also known as *TAFian* {ch:label#dozenal} *Dodyllic* {ch:label#zeitler} 

`110100111011` {=ch:110100111011 .ch:Set ch:binary}=`0o6473` {ch:octal} - [1614] {ch:chroma/stabilityIndex ^^xsd:integer}. **Neveseri** {label}. Also known as *Drómos Nevéseri* {ch:label#greek} *Dycryllic* {ch:label#zeitler} *WATian* {ch:label#dozenal} *Aeryptyllic* {ch:label#zeitler} 

`110111001011` {=ch:110111001011 .ch:Set ch:binary}=`0o6713` {ch:octal} - [1615] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeryptyllic** {label}. Also known as *VEKian* {ch:label#dozenal} *Dycryllic* {ch:label#zeitler} 

`110111101001` {=ch:110111101001 .ch:Set ch:binary}=`0o6751` {ch:octal} - [1616] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katoryllic** {label}. Also known as *ONSian* {ch:label#dozenal} *Pothyllic* {ch:label#zeitler} 

`111001011110` {=ch:111001011110 .ch:Set ch:binary}=`0o7136` {ch:octal} - [1617] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katolyllic** {label}. Also known as *MAGian* {ch:label#dozenal} 

`111010011101` {=ch:111010011101 .ch:Set ch:binary}=`0o7235` {ch:octal} - [1618] {ch:chroma/stabilityIndex ^^xsd:integer}. **Madyllic** {label}. Also known as *SOVian* {ch:label#dozenal} *Zydyllic* {ch:label#zeitler} 

`111011100101` {=ch:111011100101 .ch:Set ch:binary}=`0o7345` {ch:octal} - [1619] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rathyllic** {label}. Also known as *QUXian* {ch:label#dozenal} *Aeologyllic* {ch:label#zeitler} 

`111011110100` {=ch:111011110100 .ch:Set ch:binary}=`0o7364` {ch:octal} - [1620] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katalyllic** {label}. Also known as *ENKian* {ch:label#dozenal} 

`111101001110` {=ch:111101001110 .ch:Set ch:binary}=`0o7516` {ch:octal} - [1621] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zogyllic** {label}. Also known as *LELian* {ch:label#dozenal} 

`111101110010` {=ch:111101110010 .ch:Set ch:binary}=`0o7562` {ch:octal} - [1622] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stynyllic** {label}. Also known as *HOFian* {ch:label#dozenal} 

`100111010111` {=ch:100111010111 .ch:Set ch:binary}=`0o4727` {ch:octal} - [1623] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeracryllic** {label}. Also known as *YAMian* {ch:label#dozenal} *Dathyllic* {ch:label#zeitler} 

`100111101011` {=ch:100111101011 .ch:Set ch:binary}=`0o4753` {ch:octal} - [1624] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bacryllic** {label}. Also known as *VOWian* {ch:label#dozenal} *Thonyllic* {ch:label#zeitler} 

`101011100111` {=ch:101011100111 .ch:Set ch:binary}=`0o5347` {ch:octal} - [1625] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bagyllic** {label}. Also known as *XETian* {ch:label#dozenal} *Ionyptyllic* {ch:label#zeitler} 

`101011110011` {=ch:101011110011 .ch:Set ch:binary}=`0o5363` {ch:octal} - [1626] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lanyllic** {label}. Also known as *URGian* {ch:label#dozenal} *Zolyllic* {ch:label#zeitler} 

`101110011110` {=ch:101110011110 .ch:Set ch:binary}=`0o5636` {ch:octal} - [1627] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mathyllic** {label}. Also known as *LUBian* {ch:label#dozenal} 

`101111001110` {=ch:101111001110 .ch:Set ch:binary}=`0o5716` {ch:octal} - [1628] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrynyllic** {label}. Also known as *LITian* {ch:label#dozenal} 

`110011101011` {=ch:110011101011 .ch:Set ch:binary}=`0o6353` {ch:octal} - [1629] {ch:chroma/stabilityIndex ^^xsd:integer}. **Verdi's Scala Enigmatica** {label}. Also known as *Mugham Saränc* {ch:label#azerbaijan} *Epathyllic* {ch:label#zeitler} *VOSian* {ch:label#dozenal} *Boptyllic* {ch:label#zeitler} 

`110011110101` {=ch:110011110101 .ch:Set ch:binary}=`0o6365` {ch:octal} - [1630] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Bhatiyar** {label}. Also known as *Zolyllic* {ch:label#zeitler} *ROYian* {ch:label#dozenal} *Lanyllic* {ch:label#zeitler} 

`110101110011` {=ch:110101110011 .ch:Set ch:binary}=`0o6563` {ch:octal} - [1631] {ch:chroma/stabilityIndex ^^xsd:integer}. **Boptyllic** {label}. Also known as *ULKian* {ch:label#dozenal} *Epathyllic* {ch:label#zeitler} 

`110101111001` {=ch:110101111001 .ch:Set ch:binary}=`0o6571` {ch:octal} - [1632] {ch:chroma/stabilityIndex ^^xsd:integer}. **Half-Diminished Bebop** {label}. Also known as *Half Diminished Bebop* {ch:label#jazz} *Thonyllic* {ch:label#zeitler} *POQian* {ch:label#dozenal} *Bacryllic* {ch:label#zeitler} 

`111001110101` {=ch:111001110101 .ch:Set ch:binary}=`0o7165` {ch:octal} - [1633] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyptyllic** {label}. Also known as *RORian* {ch:label#dozenal} *Bagyllic* {ch:label#zeitler} 

`111001111010` {=ch:111001111010 .ch:Set ch:binary}=`0o7172` {ch:octal} - [1634] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styptyllic** {label}. Also known as *JISian* {ch:label#dozenal} 

`111010111001` {=ch:111010111001 .ch:Set ch:binary}=`0o7271` {ch:octal} - [1635] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dathyllic** {label}. Also known as *PIDian* {ch:label#dozenal} *Aeracryllic* {ch:label#zeitler} 

`111010111100` {=ch:111010111100 .ch:Set ch:binary}=`0o7274` {ch:octal} - [1636] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epygyllic** {label}. Also known as *GAPian* {ch:label#dozenal} 

`111100111010` {=ch:111100111010 .ch:Set ch:binary}=`0o7472` {ch:octal} - [1637] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lycryllic** {label}. Also known as *JEDian* {ch:label#dozenal} 

`111101011100` {=ch:111101011100 .ch:Set ch:binary}=`0o7534` {ch:octal} - [1638] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerygyllic** {label}. Also known as *FURian* {ch:label#dozenal} 

`100110110111` {=ch:100110110111 .ch:Set ch:binary}=`0o4667` {ch:octal} - [1639] {ch:chroma/stabilityIndex ^^xsd:integer}. **Maptyllic** {label}. Also known as *YEGian* {ch:label#dozenal} *Phroptyllic* {ch:label#zeitler} 

`100111101101` {=ch:100111101101 .ch:Set ch:binary}=`0o4755` {ch:octal} - [1640] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolathyllic** {label}. Also known as *SICian* {ch:label#dozenal} *Katadyllic* {ch:label#zeitler} 

`101100111101` {=ch:101100111101 .ch:Set ch:binary}=`0o5475` {ch:octal} - [1641] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gyptyllic** {label}. Also known as *TABian* {ch:label#dozenal} *Phrylyllic* {ch:label#zeitler} 

`101101100111` {=ch:101101100111 .ch:Set ch:binary}=`0o5547` {ch:octal} - [1642] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epaptyllic** {label}. Also known as *XEPian* {ch:label#dozenal} *Molyllic* {ch:label#zeitler} 

`101101111001` {=ch:101101111001 .ch:Set ch:binary}=`0o5571` {ch:octal} - [1643] {ch:chroma/stabilityIndex ^^xsd:integer}. **Algerian** {label}. Also known as *Sabiren* {ch:label#unknown} *Katadyllic* {ch:label#zeitler} *PORian* {ch:label#dozenal} *Aeolathyllic* {ch:label#zeitler} 

`101111001101` {=ch:101111001101 .ch:Set ch:binary}=`0o5715` {ch:octal} - [1644] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrylyllic** {label}. Also known as *SARian* {ch:label#dozenal} *Gyptyllic* {ch:label#zeitler} 

`110011011011` {=ch:110011011011 .ch:Set ch:binary}=`0o6333` {ch:octal} - [1645] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bebop Phrygian Dominant** {label}. Also known as *Altered Bebop* {ch:label#jazz} *Ponyllic* {ch:label#zeitler} *WAFian* {ch:label#dozenal} *Kodyllic* {ch:label#zeitler} 

`110011110110` {=ch:110011110110 .ch:Set ch:binary}=`0o6366` {ch:octal} - [1646] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerythyllic** {label}. Also known as *KUBian* {ch:label#dozenal} 

`110110011110` {=ch:110110011110 .ch:Set ch:binary}=`0o6636` {ch:octal} - [1647] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionoyllic** {label}. Also known as *LUZian* {ch:label#dozenal} 

`110110110011` {=ch:110110110011 .ch:Set ch:binary}=`0o6663` {ch:octal} - [1648] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kodyllic** {label}. Also known as *UPOian* {ch:label#dozenal} *Ponyllic* {ch:label#zeitler} 

`110110111100` {=ch:110110111100 .ch:Set ch:binary}=`0o6674` {ch:octal} - [1649] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeraptyllic** {label}. Also known as *GARian* {ch:label#dozenal} 

`110111100110` {=ch:110111100110 .ch:Set ch:binary}=`0o6746` {ch:octal} - [1650] {ch:chroma/stabilityIndex ^^xsd:integer}. **Magyllic** {label}. Also known as *KEFian* {ch:label#dozenal} 

`111001101101` {=ch:111001101101 .ch:Set ch:binary}=`0o7155` {ch:octal} - [1651] {ch:chroma/stabilityIndex ^^xsd:integer}. **Molyllic** {label}. Also known as *SIRian* {ch:label#dozenal} *Epaptyllic* {ch:label#zeitler} 

`111011011001` {=ch:111011011001 .ch:Set ch:binary}=`0o7331` {ch:octal} - [1652] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phroptyllic** {label}. Also known as *PEKian* {ch:label#dozenal} *Maptyllic* {ch:label#zeitler} 

`111100110110` {=ch:111100110110 .ch:Set ch:binary}=`0o7466` {ch:octal} - [1653] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epigyllic** {label}. Also known as *KOFian* {ch:label#dozenal} 

`111101101100` {=ch:111101101100 .ch:Set ch:binary}=`0o7554` {ch:octal} - [1654] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolocryllic** {label}. Also known as *FIDian* {ch:label#dozenal} 

`101011011111` {=ch:101011011111 .ch:Set ch:binary}=`0o5337` {ch:octal} - [1655] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Pahadi** {label}. Also known as *Bagygic* {ch:label#zeitler} *ZILian* {ch:label#dozenal} *Gothygic* {ch:label#zeitler} 

`101011111101` {=ch:101011111101 .ch:Set ch:binary}=`0o5375` {ch:octal} - [1656] {ch:chroma/stabilityIndex ^^xsd:integer}. **Apinygic** {label}. Also known as *TEZian* {ch:label#dozenal} *Zolygic* {ch:label#zeitler} 

`101101011111` {=ch:101101011111 .ch:Set ch:binary}=`0o5537` {ch:octal} - [1657] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Pilu** {label}. Also known as *Full Minor* {ch:label#western} *Dathygic* {ch:label#zeitler} *ZIGian* {ch:label#dozenal} *Katygic* {ch:label#zeitler} 

`101101111110` {=ch:101101111110 .ch:Set ch:binary}=`0o5576` {ch:octal} - [1658] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kiourdi** {label}. Also known as *Mathygic* {ch:label#zeitler} *ISHian* {ch:label#dozenal} 

`101111011111` {=ch:101111011111 .ch:Set ch:binary}=`0o5737` {ch:octal} - [1659] {ch:chroma/stabilityIndex ^^xsd:integer}. **Major/Minor Mixed** {label}. Also known as *Aerycryllian* {ch:label#zeitler} *ZOQian* {ch:label#dozenal} *Godyllian* {ch:label#zeitler} 

`101111110101` {=ch:101111110101 .ch:Set ch:binary}=`0o5765` {ch:octal} - [1660] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zolygic** {label}. Also known as *ROFian* {ch:label#dozenal} *Apinygic* {ch:label#zeitler} 

`101111110110` {=ch:101111110110 .ch:Set ch:binary}=`0o5766` {ch:octal} - [1661] {ch:chroma/stabilityIndex ^^xsd:integer}. **Blues Enneatonic II** {label}. Also known as *Nine Note Blues* {ch:label#western} *Katagygic* {ch:label#zeitler} *LAGian* {ch:label#dozenal} 

`101111110111` {=ch:101111110111 .ch:Set ch:binary}=`0o5767` {ch:octal} - [1662] {ch:chroma/stabilityIndex ^^xsd:integer}. **Minor Pentatonic With Leading Tones** {label}. Also known as *Garyllian* {ch:label#zeitler} *YICian* {ch:label#dozenal} *Solyllian* {ch:label#zeitler} 

`110101101111` {=ch:110101101111 .ch:Set ch:binary}=`0o6557` {ch:octal} - [1663] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ryptygic** {label}. Also known as *GIRian* {ch:label#dozenal} *Lythygic* {ch:label#zeitler} 

`110101111110` {=ch:110101111110 .ch:Set ch:binary}=`0o6576` {ch:octal} - [1664] {ch:chroma/stabilityIndex ^^xsd:integer}. **Boptygic** {label}. Also known as *MIWian* {ch:label#dozenal} 

`110110101111` {=ch:110110101111 .ch:Set ch:binary}=`0o6657` {ch:octal} - [1665] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerygic** {label}. Also known as *ZAHian* {ch:label#dozenal} *Zyphygic* {ch:label#zeitler} 

`110111101111` {=ch:110111101111 .ch:Set ch:binary}=`0o6757` {ch:octal} - [1666] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoryllian** {label}. Also known as *ZEBian* {ch:label#dozenal} *Epityllian* {ch:label#zeitler} 

`110111111010` {=ch:110111111010 .ch:Set ch:binary}=`0o6772` {ch:octal} - [1667] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styptygic** {label}. Also known as *JIFian* {ch:label#dozenal} 

`110111111011` {=ch:110111111011 .ch:Set ch:binary}=`0o6773` {ch:octal} - [1668] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyphyllian** {label}. Also known as *WIXian* {ch:label#dozenal} 

`111010110111` {=ch:111010110111 .ch:Set ch:binary}=`0o7267` {ch:octal} - [1669] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeralygic** {label}. Also known as *YEFian* {ch:label#dozenal} *Bacrygic* {ch:label#zeitler} 

`111011010111` {=ch:111011010111 .ch:Set ch:binary}=`0o7327` {ch:octal} - [1670] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Bebop** {label}. Also known as *Bacrygic* {ch:label#zeitler} *YALian* {ch:label#dozenal} *Aeralygic* {ch:label#zeitler} 

`111011110111` {=ch:111011110111 .ch:Set ch:binary}=`0o7367` {ch:octal} - [1671] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyllian** {label}. Also known as *YIYian* {ch:label#dozenal} 

`111011111101` {=ch:111011111101 .ch:Set ch:binary}=`0o7375` {ch:octal} - [1672] {ch:chroma/stabilityIndex ^^xsd:integer}. **Solyllian** {label}. Also known as *TEBian* {ch:label#dozenal} *Garyllian* {ch:label#zeitler} 

`111101011011` {=ch:111101011011 .ch:Set ch:binary}=`0o7533` {ch:octal} - [1673] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyphygic** {label}. Also known as *WACian* {ch:label#dozenal} *Aerygic* {ch:label#zeitler} 

`111101101011` {=ch:111101101011 .ch:Set ch:binary}=`0o7553` {ch:octal} - [1674] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lythygic** {label}. Also known as *VOQian* {ch:label#dozenal} *Ryptygic* {ch:label#zeitler} 

`111101111011` {=ch:111101111011 .ch:Set ch:binary}=`0o7573` {ch:octal} - [1675] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epityllian** {label}. Also known as *WEQian* {ch:label#dozenal} *Aeoryllian* {ch:label#zeitler} 

`111101111110` {=ch:111101111110 .ch:Set ch:binary}=`0o7576` {ch:octal} - [1676] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gadyllian** {label}. Also known as *MIYian* {ch:label#dozenal} 

`111110101101` {=ch:111110101101 .ch:Set ch:binary}=`0o7655` {ch:octal} - [1677] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katygic** {label}. Also known as *SEMian* {ch:label#dozenal} *Dathygic* {ch:label#zeitler} 

`111110110101` {=ch:111110110101 .ch:Set ch:binary}=`0o7665` {ch:octal} - [1678] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gothygic** {label}. Also known as *ROMian* {ch:label#dozenal} *Bagygic* {ch:label#zeitler} 

`111110111101` {=ch:111110111101 .ch:Set ch:binary}=`0o7675` {ch:octal} - [1679] {ch:chroma/stabilityIndex ^^xsd:integer}. **Godyllian** {label}. Also known as *TAMian* {ch:label#dozenal} *Aerycryllian* {ch:label#zeitler} 

`111111010110` {=ch:111111010110 .ch:Set ch:binary}=`0o7726` {ch:octal} - [1680] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sydygic** {label}. Also known as *KOVian* {ch:label#dozenal} 

`111111011010` {=ch:111111011010 .ch:Set ch:binary}=`0o7732` {ch:octal} - [1681] {ch:chroma/stabilityIndex ^^xsd:integer}. **Radygic** {label}. Also known as *JATian* {ch:label#dozenal} 

`111111011110` {=ch:111111011110 .ch:Set ch:binary}=`0o7736` {ch:octal} - [1682] {ch:chroma/stabilityIndex ^^xsd:integer}. **Soryllian** {label}. Also known as *MAVian* {ch:label#dozenal} 

`101011101011` {=ch:101011101011 .ch:Set ch:binary}=`0o5353` {ch:octal} - [1683] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 6** {label}. Also known as *Sixth Mode Of Limited Transposition* {ch:label#messiaen} *Bebop Altered* {ch:label#jazz} *Roryllic* {ch:label#zeitler} *VOTian* {ch:label#dozenal} *Kaptyllic* {ch:label#zeitler} 

`101101101111` {=ch:101101101111 .ch:Set ch:binary}=`0o5557` {ch:octal} - [1684] {ch:chroma/stabilityIndex ^^xsd:integer}. **Koptygic** {label}. Also known as *ZASian* {ch:label#dozenal} *Rodygic* {ch:label#zeitler} 

`101101111101` {=ch:101101111101 .ch:Set ch:binary}=`0o5575` {ch:octal} - [1685] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zycrygic** {label}. Also known as *TAVian* {ch:label#dozenal} *Laptygic* {ch:label#zeitler} 

`101110101110` {=ch:101110101110 .ch:Set ch:binary}=`0o5656` {ch:octal} - [1686] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 6 Rotation 1** {label}. Also known as *Epotyllic* {ch:label#zeitler} *LONian* {ch:label#dozenal} 

`101111101101` {=ch:101111101101 .ch:Set ch:binary}=`0o5755` {ch:octal} - [1687] {ch:chroma/stabilityIndex ^^xsd:integer}. **Laptygic** {label}. Also known as *SIFian* {ch:label#dozenal} *Zycrygic* {ch:label#zeitler} 

`110101110101` {=ch:110101110101 .ch:Set ch:binary}=`0o6565` {ch:octal} - [1688] {ch:chroma/stabilityIndex ^^xsd:integer}. **Van der Horst Octatonic** {label}. Also known as *Messiaen Mode 6 Rotation 3* {ch:label#messiaen} *Locrian Modified* {ch:label#western} *Van der Horst* {ch:label#western} *Kaptyllic* {ch:label#zeitler} *ROTian* {ch:label#dozenal} *Roryllic* {ch:label#zeitler} 

`110110110111` {=ch:110110110111 .ch:Set ch:binary}=`0o6667` {ch:octal} - [1689] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epidygic** {label}. Also known as *YEHian* {ch:label#dozenal} *Epolygic* {ch:label#zeitler} 

`110110111110` {=ch:110110111110 .ch:Set ch:binary}=`0o6676` {ch:octal} - [1690] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raphygic** {label}. Also known as *MEMian* {ch:label#dozenal} 

`110111110110` {=ch:110111110110 .ch:Set ch:binary}=`0o6766` {ch:octal} - [1691] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mycrygic** {label}. Also known as *LAFian* {ch:label#dozenal} 

`111010111010` {=ch:111010111010 .ch:Set ch:binary}=`0o7272` {ch:octal} - [1692] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 6 Rotation 2** {label}. Also known as *Messiaen Mode 6 Inverse* {ch:label#messiaen} *Epidyllic* {ch:label#zeitler} *JEJian* {ch:label#dozenal} 

`111011011011` {=ch:111011011011 .ch:Set ch:binary}=`0o7333` {ch:octal} - [1693] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epolygic** {label}. Also known as *WAHian* {ch:label#dozenal} *Epidygic* {ch:label#zeitler} 

`111101101101` {=ch:111101101101 .ch:Set ch:binary}=`0o7555` {ch:octal} - [1694] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rodygic** {label}. Also known as *SIWian* {ch:label#dozenal} *Koptygic* {ch:label#zeitler} 

`111110110110` {=ch:111110110110 .ch:Set ch:binary}=`0o7666` {ch:octal} - [1695] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pylygic** {label}. Also known as *KUPian* {ch:label#dozenal} 

`101110111111` {=ch:101110111111 .ch:Set ch:binary}=`0o5677` {ch:octal} - [1696] {ch:chroma/stabilityIndex ^^xsd:integer}. **Staptyllian** {label}. Also known as *ZUKian* {ch:label#dozenal} *Zyryllian* {ch:label#zeitler} 

`101111111011` {=ch:101111111011 .ch:Set ch:binary}=`0o5773` {ch:octal} - [1697] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epocryllian** {label}. Also known as *WIYian* {ch:label#dozenal} *Goptyllian* {ch:label#zeitler} 

`110111011111` {=ch:110111011111 .ch:Set ch:binary}=`0o6737` {ch:octal} - [1698] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ragyllian** {label}. Also known as *ZOPian* {ch:label#dozenal} *Sagyllian* {ch:label#zeitler} 

`110111111101` {=ch:110111111101 .ch:Set ch:binary}=`0o6775` {ch:octal} - [1699] {ch:chroma/stabilityIndex ^^xsd:integer}. **Goptyllian** {label}. Also known as *TEDian* {ch:label#dozenal} *Epocryllian* {ch:label#zeitler} 

`111011101111` {=ch:111011101111 .ch:Set ch:binary}=`0o7357` {ch:octal} - [1700] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katagyllian** {label}. Also known as *ZEYian* {ch:label#dozenal} *Epinyllian* {ch:label#zeitler} 

`111011111110` {=ch:111011111110 .ch:Set ch:binary}=`0o7376` {ch:octal} - [1701] {ch:chroma/stabilityIndex ^^xsd:integer}. **Danyllian** {label}. Also known as *MIDian* {ch:label#dozenal} 

`111101110111` {=ch:111101110111 .ch:Set ch:binary}=`0o7567` {ch:octal} - [1702] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epinyllian** {label}. Also known as *YITian* {ch:label#dozenal} *Katagyllian* {ch:label#zeitler} 

`111110111011` {=ch:111110111011 .ch:Set ch:binary}=`0o7673` {ch:octal} - [1703] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sagyllian** {label}. Also known as *WEGian* {ch:label#dozenal} *Ragyllian* {ch:label#zeitler} 

`111111011101` {=ch:111111011101 .ch:Set ch:binary}=`0o7735` {ch:octal} - [1704] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyryllian** {label}. Also known as *SUTian* {ch:label#dozenal} *Staptyllian* {ch:label#zeitler} 

`111111101110` {=ch:111111101110 .ch:Set ch:binary}=`0o7756` {ch:octal} - [1705] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rocryllian** {label}. Also known as *LUJian* {ch:label#dozenal} 

`101011101111` {=ch:101011101111 .ch:Set ch:binary}=`0o5357` {ch:octal} - [1706] {ch:chroma/stabilityIndex ^^xsd:integer}. **Porygic** {label}. Also known as *ZEXian* {ch:label#dozenal} *Epilygic* {ch:label#zeitler} 

`101011111011` {=ch:101011111011 .ch:Set ch:binary}=`0o5373` {ch:octal} - [1707] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kaptygic** {label}. Also known as *WITian* {ch:label#dozenal} *Barygic* {ch:label#zeitler} 

`101110101111` {=ch:101110101111 .ch:Set ch:binary}=`0o5657` {ch:octal} - [1708] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionidygic** {label}. Also known as *ZAJian* {ch:label#dozenal} *Zanygic* {ch:label#zeitler} 

`101110111110` {=ch:101110111110 .ch:Set ch:binary}=`0o5676` {ch:octal} - [1709] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mocrygic** {label}. Also known as *MENian* {ch:label#dozenal} 

`101111101011` {=ch:101111101011 .ch:Set ch:binary}=`0o5753` {ch:octal} - [1710] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katarygic** {label}. Also known as *VOYian* {ch:label#dozenal} *Stalygic* {ch:label#zeitler} 

`101111101110` {=ch:101111101110 .ch:Set ch:binary}=`0o5756` {ch:octal} - [1711] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sacrygic** {label}. Also known as *LUHian* {ch:label#dozenal} 

`110101110111` {=ch:110101110111 .ch:Set ch:binary}=`0o6567` {ch:octal} - [1712] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolanygic** {label}. Also known as *YIRian* {ch:label#dozenal} *Kynygic* {ch:label#zeitler} 

`110101111101` {=ch:110101111101 .ch:Set ch:binary}=`0o6575` {ch:octal} - [1713] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stalygic** {label}. Also known as *TATian* {ch:label#dozenal} *Katarygic* {ch:label#zeitler} 

`110111010111` {=ch:110111010111 .ch:Set ch:binary}=`0o6727` {ch:octal} - [1714] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stophygic** {label}. Also known as *YANian* {ch:label#dozenal} *Aeolonygic* {ch:label#zeitler} 

`110111110101` {=ch:110111110101 .ch:Set ch:binary}=`0o6765` {ch:octal} - [1715] {ch:chroma/stabilityIndex ^^xsd:integer}. **Barygic** {label}. Also known as *RODian* {ch:label#dozenal} *Kaptygic* {ch:label#zeitler} 

`111010111011` {=ch:111010111011 .ch:Set ch:binary}=`0o7273` {ch:octal} - [1716] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolonygic** {label}. Also known as *WEBian* {ch:label#dozenal} *Stophygic* {ch:label#zeitler} 

`111010111110` {=ch:111010111110 .ch:Set ch:binary}=`0o7276` {ch:octal} - [1717] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stonygic** {label}. Also known as *MEKian* {ch:label#dozenal} 

`111011101011` {=ch:111011101011 .ch:Set ch:binary}=`0o7353` {ch:octal} - [1718] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kynygic** {label}. Also known as *VOVian* {ch:label#dozenal} *Aeolanygic* {ch:label#zeitler} 

`111011111010` {=ch:111011111010 .ch:Set ch:binary}=`0o7372` {ch:octal} - [1719] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolyrygic** {label}. Also known as *JICian* {ch:label#dozenal} 

`111101011101` {=ch:111101011101 .ch:Set ch:binary}=`0o7535` {ch:octal} - [1720] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zanygic** {label}. Also known as *SUKian* {ch:label#dozenal} *Ionidygic* {ch:label#zeitler} 

`111101110101` {=ch:111101110101 .ch:Set ch:binary}=`0o7565` {ch:octal} - [1721] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epilygic** {label}. Also known as *ROWian* {ch:label#dozenal} *Porygic* {ch:label#zeitler} 

`111110101110` {=ch:111110101110 .ch:Set ch:binary}=`0o7656` {ch:octal} - [1722] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerocrygic** {label}. Also known as *LOPian* {ch:label#dozenal} 

`111110111010` {=ch:111110111010 .ch:Set ch:binary}=`0o7672` {ch:octal} - [1723] {ch:chroma/stabilityIndex ^^xsd:integer}. **Padygic** {label}. Also known as *JENian* {ch:label#dozenal} 

`101101111111` {=ch:101101111111 .ch:Set ch:binary}=`0o5577` {ch:octal} - [1724] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gothyllian** {label}. Also known as *ZUTian* {ch:label#dozenal} *Dathyllian* {ch:label#zeitler} 

`101111111101` {=ch:101111111101 .ch:Set ch:binary}=`0o5775` {ch:octal} - [1725] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bacryllian** {label}. Also known as *TEFian* {ch:label#dozenal} 

`110110111111` {=ch:110110111111 .ch:Set ch:binary}=`0o6677` {ch:octal} - [1726] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zolyllian** {label}. Also known as *ZUJian* {ch:label#dozenal} *Boptyllian* {ch:label#zeitler} 

`110111111110` {=ch:110111111110 .ch:Set ch:binary}=`0o6776` {ch:octal} - [1727] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lythyllian** {label}. Also known as *MIGian* {ch:label#dozenal} 

`111011011111` {=ch:111011011111 .ch:Set ch:binary}=`0o7337` {ch:octal} - [1728] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styptyllian** {label}. Also known as *ZOMian* {ch:label#dozenal} *Bagyllian* {ch:label#zeitler} 

`111101101111` {=ch:111101101111 .ch:Set ch:binary}=`0o7557` {ch:octal} - [1729] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mathyllian** {label}. Also known as *ZATian* {ch:label#dozenal} 

`111110110111` {=ch:111110110111 .ch:Set ch:binary}=`0o7667` {ch:octal} - [1730] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bagyllian** {label}. Also known as *YEKian* {ch:label#dozenal} *Styptyllian* {ch:label#zeitler} 

`111111011011` {=ch:111111011011 .ch:Set ch:binary}=`0o7733` {ch:octal} - [1731] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Sindhi-Bhairavi** {label}. Also known as *Boptyllian* {ch:label#zeitler} *WAMian* {ch:label#dozenal} *Zolyllian* {ch:label#zeitler} 

`111111101101` {=ch:111111101101 .ch:Set ch:binary}=`0o7755` {ch:octal} - [1732] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dathyllian** {label}. Also known as *SIGian* {ch:label#dozenal} *Gothyllian* {ch:label#zeitler} 

`111111110110` {=ch:111111110110 .ch:Set ch:binary}=`0o7766` {ch:octal} - [1733] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerygyllian** {label}. Also known as *LAHian* {ch:label#dozenal} 

`100111011111` {=ch:100111011111 .ch:Set ch:binary}=`0o4737` {ch:octal} - [1734] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kalygic** {label}. Also known as *ZONian* {ch:label#dozenal} *Phradygic* {ch:label#zeitler} 

`100111111011` {=ch:100111111011 .ch:Set ch:binary}=`0o4773` {ch:octal} - [1735] {ch:chroma/stabilityIndex ^^xsd:integer}. **Loptygic** {label}. Also known as *WIWian* {ch:label#dozenal} *Bythygic* {ch:label#zeitler} 

`101110011111` {=ch:101110011111 .ch:Set ch:binary}=`0o5637` {ch:octal} - [1736] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dogygic** {label}. Also known as *ZIWian* {ch:label#dozenal} *Gaptygic* {ch:label#zeitler} 

`101111110011` {=ch:101111110011 .ch:Set ch:binary}=`0o5763` {ch:octal} - [1737] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epygic** {label}. Also known as *USSian* {ch:label#dozenal} *Madygic* {ch:label#zeitler} 

`110011101111` {=ch:110011101111 .ch:Set ch:binary}=`0o6357` {ch:octal} - [1738] {ch:chroma/stabilityIndex ^^xsd:integer}. **Galygic** {label}. Also known as *ZEWian* {ch:label#dozenal} *Mixodygic* {ch:label#zeitler} 

`110011111101` {=ch:110011111101 .ch:Set ch:binary}=`0o6375` {ch:octal} - [1739] {ch:chroma/stabilityIndex ^^xsd:integer}. **Madygic** {label}. Also known as *TEYian* {ch:label#dozenal} *Epygic* {ch:label#zeitler} 

`110111001111` {=ch:110111001111 .ch:Set ch:binary}=`0o6717` {ch:octal} - [1740] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katorygic** {label}. Also known as *YUPian* {ch:label#dozenal} *Aeroptygic* {ch:label#zeitler} 

`110111111001` {=ch:110111111001 .ch:Set ch:binary}=`0o6771` {ch:octal} - [1741] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bythygic** {label}. Also known as *POZian* {ch:label#dozenal} *Loptygic* {ch:label#zeitler} 

`111001110111` {=ch:111001110111 .ch:Set ch:binary}=`0o7167` {ch:octal} - [1742] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mylygic** {label}. Also known as *YEPian* {ch:label#dozenal} *Katalygic* {ch:label#zeitler} 

`111001111110` {=ch:111001111110 .ch:Set ch:binary}=`0o7176` {ch:octal} - [1743] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zodygic** {label}. Also known as *MITian* {ch:label#dozenal} 

`111011100111` {=ch:111011100111 .ch:Set ch:binary}=`0o7347` {ch:octal} - [1744] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katalygic** {label}. Also known as *XIVian* {ch:label#dozenal} *Mylygic* {ch:label#zeitler} 

`111011111100` {=ch:111011111100 .ch:Set ch:binary}=`0o7374` {ch:octal} - [1745] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionodygic** {label}. Also known as *GEJian* {ch:label#dozenal} 

`111100111011` {=ch:111100111011 .ch:Set ch:binary}=`0o7473` {ch:octal} - [1746] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeroptygic** {label}. Also known as *WEWian* {ch:label#dozenal} *Katorygic* {ch:label#zeitler} 

`111101110011` {=ch:111101110011 .ch:Set ch:binary}=`0o7563` {ch:octal} - [1747] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixodygic** {label}. Also known as *USOian* {ch:label#dozenal} *Galygic* {ch:label#zeitler} 

`111110011101` {=ch:111110011101 .ch:Set ch:binary}=`0o7635` {ch:octal} - [1748] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gaptygic** {label}. Also known as *SOZian* {ch:label#dozenal} *Dogygic* {ch:label#zeitler} 

`111110111001` {=ch:111110111001 .ch:Set ch:binary}=`0o7671` {ch:octal} - [1749] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phradygic** {label}. Also known as *PIJian* {ch:label#dozenal} *Kalygic* {ch:label#zeitler} 

`111111001110` {=ch:111111001110 .ch:Set ch:binary}=`0o7716` {ch:octal} - [1750] {ch:chroma/stabilityIndex ^^xsd:integer}. **Marygic** {label}. Also known as *LIVian* {ch:label#dozenal} 

`111111011100` {=ch:111111011100 .ch:Set ch:binary}=`0o7734` {ch:octal} - [1751] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katylygic** {label}. Also known as *FUBian* {ch:label#dozenal} 

`101111101111` {=ch:101111101111 .ch:Set ch:binary}=`0o5757` {ch:octal} - [1752] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 7 Rotation 3** {label}. Also known as *Messiaen 7th Mode Inversed* {ch:label#messiaen} *Thydyllian* {ch:label#zeitler} *ZECian* {ch:label#dozenal} *Lyryllian* {ch:label#zeitler} 

`110111110111` {=ch:110111110111 .ch:Set ch:binary}=`0o6767` {ch:octal} - [1753] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 7 Rotation 2** {label}. Also known as *Messiaen Mode 7 Inverse* {ch:label#messiaen} *Katodyllian* {ch:label#zeitler} *YIBian* {ch:label#dozenal} *Mogyllian* {ch:label#zeitler} 

`111011111011` {=ch:111011111011 .ch:Set ch:binary}=`0o7373` {ch:octal} - [1754] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 7 Rotation 1** {label}. Also known as *Symmetrical Decatonic* {ch:label#western} *Mogyllian* {ch:label#zeitler} *WIVian* {ch:label#dozenal} *Katodyllian* {ch:label#zeitler} 

`111101111101` {=ch:111101111101 .ch:Set ch:binary}=`0o7575` {ch:octal} - [1755] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 7** {label}. Also known as *Seventh Mode Of Limited Transposition* {ch:label#messiaen} *Lyryllian* {ch:label#zeitler} *TEWian* {ch:label#dozenal} *Thydyllian* {ch:label#zeitler} 

`111110111110` {=ch:111110111110 .ch:Set ch:binary}=`0o7676` {ch:octal} - [1756] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 7 Rotation 4** {label}. Also known as *Epiryllian* {ch:label#zeitler} *MEPian* {ch:label#dozenal} 

`100101110111` {=ch:100101110111 .ch:Set ch:binary}=`0o4567` {ch:octal} - [1757] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zoryllic** {label}. Also known as *YEQian* {ch:label#dozenal} *Thorcryllic* {ch:label#zeitler} 

`100110101111` {=ch:100110101111 .ch:Set ch:binary}=`0o4657` {ch:octal} - [1758] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolothyllic** {label}. Also known as *ZAGian* {ch:label#dozenal} *Rycryllic* {ch:label#zeitler} 

`100111101110` {=ch:100111101110 .ch:Set ch:binary}=`0o4756` {ch:octal} - [1759] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zagyllic** {label}. Also known as *LOFian* {ch:label#dozenal} 

`100111110101` {=ch:100111110101 .ch:Set ch:binary}=`0o4765` {ch:octal} - [1760] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gythyllic** {label}. Also known as *ROCian* {ch:label#dozenal} *Rydyllic* {ch:label#zeitler} 

`101001111011` {=ch:101001111011 .ch:Set ch:binary}=`0o5173` {ch:octal} - [1761] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thycryllic** {label}. Also known as *WEKian* {ch:label#dozenal} *Thodyllic* {ch:label#zeitler} 

`101011001111` {=ch:101011001111 .ch:Set ch:binary}=`0o5317` {ch:octal} - [1762] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrocryllic** {label}. Also known as *YULian* {ch:label#dozenal} *Katydyllic* {ch:label#zeitler} 

`101011111001` {=ch:101011111001 .ch:Set ch:binary}=`0o5371` {ch:octal} - [1763] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rydyllic** {label}. Also known as *UFRian* {ch:label#dozenal} *Gythyllic* {ch:label#zeitler} 

`101100111110` {=ch:101100111110 .ch:Set ch:binary}=`0o5476` {ch:octal} - [1764] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Cintamani** {label}. Also known as *Staryllic* {ch:label#zeitler} *MEDian* {ch:label#dozenal} 

`101110100111` {=ch:101110100111 .ch:Set ch:binary}=`0o5647` {ch:octal} - [1765] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katylyllic** {label}. Also known as *XAFian* {ch:label#dozenal} *Zythyllic* {ch:label#zeitler} 

`101110111100` {=ch:101110111100 .ch:Set ch:binary}=`0o5674` {ch:octal} - [1766] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrolyllic** {label}. Also known as *GASian* {ch:label#dozenal} 

`101111001011` {=ch:101111001011 .ch:Set ch:binary}=`0o5713` {ch:octal} - [1767] {ch:chroma/stabilityIndex ^^xsd:integer}. **Socryllic** {label}. Also known as *VELian* {ch:label#dozenal} *Mydyllic* {ch:label#zeitler} 

`101111100110` {=ch:101111100110 .ch:Set ch:binary}=`0o5746` {ch:octal} - [1768] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gonyllic** {label}. Also known as *KEGian* {ch:label#dozenal} 

`110010111011` {=ch:110010111011 .ch:Set ch:binary}=`0o6273` {ch:octal} - [1769] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoryllic** {label}. Also known as *WEYian* {ch:label#dozenal} *Loptyllic* {ch:label#zeitler} 

`110011010111` {=ch:110011010111 .ch:Set ch:binary}=`0o6327` {ch:octal} - [1770] {ch:chroma/stabilityIndex ^^xsd:integer}. **Modyllic** {label}. Also known as *YAJian* {ch:label#dozenal} *Phrathyllic* {ch:label#zeitler} 

`110011111010` {=ch:110011111010 .ch:Set ch:binary}=`0o6372` {ch:octal} - [1771] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zothyllic** {label}. Also known as *THUian* {ch:label#dozenal} 

`110100111101` {=ch:110100111101 .ch:Set ch:binary}=`0o6475` {ch:octal} - [1772] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mydyllic** {label}. Also known as *SUBian* {ch:label#dozenal} *Socryllic* {ch:label#zeitler} 

`110101100111` {=ch:110101100111 .ch:Set ch:binary}=`0o6547` {ch:octal} - [1773] {ch:chroma/stabilityIndex ^^xsd:integer}. **Badyllic** {label}. Also known as *XENian* {ch:label#dozenal} *Zyptyllic* {ch:label#zeitler} 

`110101111100` {=ch:110101111100 .ch:Set ch:binary}=`0o6574` {ch:octal} - [1774] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyryllic** {label}. Also known as *GEBian* {ch:label#dozenal} 

`110111010011` {=ch:110111010011 .ch:Set ch:binary}=`0o6723` {ch:octal} - [1775] {ch:chroma/stabilityIndex ^^xsd:integer}. **Loptyllic** {label}. Also known as *CHOian* {ch:label#dozenal} *Aeoryllic* {ch:label#zeitler} 

`110111100101` {=ch:110111100101 .ch:Set ch:binary}=`0o6745` {ch:octal} - [1776] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thodyllic** {label}. Also known as *RACian* {ch:label#dozenal} *Thycryllic* {ch:label#zeitler} 

`111001011101` {=ch:111001011101 .ch:Set ch:binary}=`0o7135` {ch:octal} - [1777] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zythyllic** {label}. Also known as *SOFian* {ch:label#dozenal} *Katylyllic* {ch:label#zeitler} 

`111001101011` {=ch:111001101011 .ch:Set ch:binary}=`0o7153` {ch:octal} - [1778] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zyptyllic** {label}. Also known as *UGGian* {ch:label#dozenal} *Badyllic* {ch:label#zeitler} 

`111010011110` {=ch:111010011110 .ch:Set ch:binary}=`0o7236` {ch:octal} - [1779] {ch:chroma/stabilityIndex ^^xsd:integer}. **Malyllic** {label}. Also known as *LUXian* {ch:label#dozenal} 

`111010110011` {=ch:111010110011 .ch:Set ch:binary}=`0o7263` {ch:octal} - [1780] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrathyllic** {label}. Also known as *UPHian* {ch:label#dozenal} *Modyllic* {ch:label#zeitler} 

`111011101001` {=ch:111011101001 .ch:Set ch:binary}=`0o7351` {ch:octal} - [1781] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thorcryllic** {label}. Also known as *OTUian* {ch:label#dozenal} *Zoryllic* {ch:label#zeitler} 

`111011110010` {=ch:111011110010 .ch:Set ch:binary}=`0o7362` {ch:octal} - [1782] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kolyllic** {label}. Also known as *HUKian* {ch:label#dozenal} 

`111100101110` {=ch:111100101110 .ch:Set ch:binary}=`0o7456` {ch:octal} - [1783] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolyllic** {label}. Also known as *LIFian* {ch:label#dozenal} 

`111100110101` {=ch:111100110101 .ch:Set ch:binary}=`0o7465` {ch:octal} - [1784] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katydyllic** {label}. Also known as *RICian* {ch:label#dozenal} *Phrocryllic* {ch:label#zeitler} 

`111101011001` {=ch:111101011001 .ch:Set ch:binary}=`0o7531` {ch:octal} - [1785] {ch:chroma/stabilityIndex ^^xsd:integer}. **Harmonic and Neapolitan Minor Mixed** {label}. Also known as *Rycryllic* {ch:label#zeitler} *PEFian* {ch:label#dozenal} *Aeolothyllic* {ch:label#zeitler} 

`111101110100` {=ch:111101110100 .ch:Set ch:binary}=`0o7564` {ch:octal} - [1786] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epacryllic** {label}. Also known as *EPOian* {ch:label#dozenal} 

`111110011010` {=ch:111110011010 .ch:Set ch:binary}=`0o7632` {ch:octal} - [1787] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rolyllic** {label}. Also known as *IYOian* {ch:label#dozenal} 

`111110101100` {=ch:111110101100 .ch:Set ch:binary}=`0o7654` {ch:octal} - [1788] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyryllic** {label}. Also known as *FITian* {ch:label#dozenal} 

`101111111111` {=ch:101111111111 .ch:Set ch:binary}=`0o5777` {ch:octal} - [1789] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 11** {label}. Also known as *Chromatic Undecamode 1st Rotation* {ch:label#western} *Aerycratic* {ch:label#zeitler} *FLYian* {ch:label#dozenal} *Solatic* {ch:label#zeitler} 

`110111111111` {=ch:110111111111 .ch:Set ch:binary}=`0o6777` {ch:octal} - [1790] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 10** {label}. Also known as *Chromatic Undecamode 2nd Rotation* {ch:label#western} *Thydatic* {ch:label#zeitler} *EELian* {ch:label#dozenal} *Zylatic* {ch:label#zeitler} 

`111011111111` {=ch:111011111111 .ch:Set ch:binary}=`0o7377` {ch:octal} - [1791] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 9** {label}. Also known as *Chromatic Undecamode 3rd Rotation* {ch:label#western} *Aeolatic* {ch:label#zeitler} *YAKian* {ch:label#dozenal} *Mixolatic* {ch:label#zeitler} 

`111101111111` {=ch:111101111111 .ch:Set ch:binary}=`0o7577` {ch:octal} - [1792] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 8** {label}. Also known as *Chromatic Undecamode 4th Rotation* {ch:label#western} *Ionatic* {ch:label#zeitler} *PIGian* {ch:label#dozenal} *Soratic* {ch:label#zeitler} 

`111110111111` {=ch:111110111111 .ch:Set ch:binary}=`0o7677` {ch:octal} - [1793] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 7** {label}. Also known as *Chromatic Undecamode Basic* {ch:label#western} *Chromatic Undecamode 5th Rotation* {ch:label#western} *Eptatic* {ch:label#zeitler} *DOGian* {ch:label#dozenal} *Godatic* {ch:label#zeitler} 

`111111011111` {=ch:111111011111 .ch:Set ch:binary}=`0o7737` {ch:octal} - [1794] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 6** {label}. Also known as *Chromatic Undecamode 6th Rotation* {ch:label#western} *Godatic* {ch:label#zeitler} *BATian* {ch:label#dozenal} *Eptatic* {ch:label#zeitler} 

`111111101111` {=ch:111111101111 .ch:Set ch:binary}=`0o7757` {ch:octal} - [1795] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 5** {label}. Also known as *Chromatic Undecamode 7th Rotation* {ch:label#western} *Soratic* {ch:label#zeitler} *CATian* {ch:label#dozenal} *Ionatic* {ch:label#zeitler} 

`111111110111` {=ch:111111110111 .ch:Set ch:binary}=`0o7767` {ch:octal} - [1796] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 4** {label}. Also known as *Chromatic Undecamode 8th Rotation* {ch:label#western} *Mixolatic* {ch:label#zeitler} *COWian* {ch:label#dozenal} *Aeolatic* {ch:label#zeitler} 

`111111111011` {=ch:111111111011 .ch:Set ch:binary}=`0o7773` {ch:octal} - [1797] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 3** {label}. Also known as *Chromatic Undecamode 9th Rotation* {ch:label#western} *Zylatic* {ch:label#zeitler} *RAMian* {ch:label#dozenal} *Thydatic* {ch:label#zeitler} 

`111111111101` {=ch:111111111101 .ch:Set ch:binary}=`0o7775` {ch:octal} - [1798] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode 2** {label}. Also known as *Undecatonic Chromatic 2* {ch:label#western} *Chromatic Undecamode 10th Rotation* {ch:label#western} *Solatic* {ch:label#zeitler} *RAYian* {ch:label#dozenal} *Aerycratic* {ch:label#zeitler} 

`111111111110` {=ch:111111111110 .ch:Set ch:binary}=`0o7776` {ch:octal} - [1799] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Undecamode** {label}. Also known as *Undecatonic Chromatic* {ch:label#western} *Monatic* {ch:label#zeitler} *ANTian* {ch:label#dozenal} 

`111111111111` {=ch:111111111111 .ch:Set ch:binary}=`0o7777` {ch:octal} - [1800] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic** {label}. Also known as *Twelve-tone Chromatic* {ch:label#western} *CROMian* {ch:label#dozenal} 

`101010101111` {=ch:101010101111 .ch:Set ch:binary}=`0o5257` {ch:octal} - [1801] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyryllic** {label}. Also known as *ZADian* {ch:label#dozenal} *Gynyllic* {ch:label#zeitler} 

`101010111110` {=ch:101010111110 .ch:Set ch:binary}=`0o5276` {ch:octal} - [1802] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gygyllic** {label}. Also known as *MEJian* {ch:label#dozenal} 

`101011111010` {=ch:101011111010 .ch:Set ch:binary}=`0o5372` {ch:octal} - [1803] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sodyllic** {label}. Also known as *JIBian* {ch:label#dozenal} 

`101111101010` {=ch:101111101010 .ch:Set ch:binary}=`0o5752` {ch:octal} - [1804] {ch:chroma/stabilityIndex ^^xsd:integer}. **Goryllic** {label}. Also known as *ITLian* {ch:label#dozenal} 

`110101010111` {=ch:110101010111 .ch:Set ch:binary}=`0o6527` {ch:octal} - [1805] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phryryllic** {label}. Also known as *YADian* {ch:label#dozenal} *Ionaptyllic* {ch:label#zeitler} 

`111010101011` {=ch:111010101011 .ch:Set ch:binary}=`0o7253` {ch:octal} - [1806] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionaptyllic** {label}. Also known as *VIBian* {ch:label#dozenal} *Phryryllic* {ch:label#zeitler} 

`111101010101` {=ch:111101010101 .ch:Set ch:binary}=`0o7525` {ch:octal} - [1807] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gynyllic** {label}. Also known as *REJian* {ch:label#dozenal} *Thyryllic* {ch:label#zeitler} 

`111110101010` {=ch:111110101010 .ch:Set ch:binary}=`0o7652` {ch:octal} - [1808] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bothyllic** {label}. Also known as *INTian* {ch:label#dozenal} 

`100111001111` {=ch:100111001111 .ch:Set ch:binary}=`0o4717` {ch:octal} - [1809] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locryllic** {label}. Also known as *YUNian* {ch:label#dozenal} *Epyryllic* {ch:label#zeitler} 

`100111110011` {=ch:100111110011 .ch:Set ch:binary}=`0o4763` {ch:octal} - [1810] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionycryllic** {label}. Also known as *UTOian* {ch:label#dozenal} *Sogyllic* {ch:label#zeitler} 

`110011100111` {=ch:110011100111 .ch:Set ch:binary}=`0o6347` {ch:octal} - [1811] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolylyllic** {label}. Also known as *XESian* {ch:label#dozenal} *Soptyllic* {ch:label#zeitler} 

`110011111001` {=ch:110011111001 .ch:Set ch:binary}=`0o6371` {ch:octal} - [1812] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raga Ramkali** {label}. Also known as *Raga Ramakri* {ch:label#carnatic} *Sogyllic* {ch:label#zeitler} *POVian* {ch:label#dozenal} *Ionycryllic* {ch:label#zeitler} 

`111001110011` {=ch:111001110011 .ch:Set ch:binary}=`0o7163` {ch:octal} - [1813] {ch:chroma/stabilityIndex ^^xsd:integer}. **Soptyllic** {label}. Also known as *URUian* {ch:label#dozenal} *Aeolylyllic* {ch:label#zeitler} 

`111001111100` {=ch:111001111100 .ch:Set ch:binary}=`0o7174` {ch:octal} - [1814] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bylyllic** {label}. Also known as *GEYian* {ch:label#dozenal} 

`111100111001` {=ch:111100111001 .ch:Set ch:binary}=`0o7471` {ch:octal} - [1815] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epyryllic** {label}. Also known as *PIYian* {ch:label#dozenal} *Locryllic* {ch:label#zeitler} 

`111110011100` {=ch:111110011100 .ch:Set ch:binary}=`0o7634` {ch:octal} - [1816] {ch:chroma/stabilityIndex ^^xsd:integer}. **Koptyllic** {label}. Also known as *FUHian* {ch:label#dozenal} 

`100111101111` {=ch:100111101111 .ch:Set ch:binary}=`0o4757` {ch:octal} - [1817] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydygic** {label}. Also known as *ZEZian* {ch:label#dozenal} *Dydygic* {ch:label#zeitler} 

`100111110111` {=ch:100111110111 .ch:Set ch:binary}=`0o4767` {ch:octal} - [1818] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dycrygic** {label}. Also known as *YIZian* {ch:label#dozenal} *Zoptygic* {ch:label#zeitler} 

`101111001111` {=ch:101111001111 .ch:Set ch:binary}=`0o5717` {ch:octal} - [1819] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bycrygic** {label}. Also known as *YUQian* {ch:label#dozenal} *Aeracrygic* {ch:label#zeitler} 

`101111100111` {=ch:101111100111 .ch:Set ch:binary}=`0o5747` {ch:octal} - [1820] {ch:chroma/stabilityIndex ^^xsd:integer}. **Locrygic** {label}. Also known as *XIYian* {ch:label#dozenal} *Panygic* {ch:label#zeitler} 

`110011110111` {=ch:110011110111 .ch:Set ch:binary}=`0o6367` {ch:octal} - [1821] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dorygic** {label}. Also known as *YIWian* {ch:label#dozenal} *Tholygic* {ch:label#zeitler} 

`110011111011` {=ch:110011111011 .ch:Set ch:binary}=`0o6373` {ch:octal} - [1822] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dyrygic** {label}. Also known as *WISian* {ch:label#dozenal} *Phrygygic* {ch:label#zeitler} 

`110111100111` {=ch:110111100111 .ch:Set ch:binary}=`0o6747` {ch:octal} - [1823] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rynygic** {label}. Also known as *XIXian* {ch:label#dozenal} *Aerathygic* {ch:label#zeitler} 

`110111110011` {=ch:110111110011 .ch:Set ch:binary}=`0o6763` {ch:octal} - [1824] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygygic** {label}. Also known as *UTUian* {ch:label#dozenal} *Dyrygic* {ch:label#zeitler} 

`111001111011` {=ch:111001111011 .ch:Set ch:binary}=`0o7173` {ch:octal} - [1825] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerathygic** {label}. Also known as *WELian* {ch:label#dozenal} *Rynygic* {ch:label#zeitler} 

`111001111101` {=ch:111001111101 .ch:Set ch:binary}=`0o7175` {ch:octal} - [1826] {ch:chroma/stabilityIndex ^^xsd:integer}. **Panygic** {label}. Also known as *TARian* {ch:label#dozenal} *Locrygic* {ch:label#zeitler} 

`111011110011` {=ch:111011110011 .ch:Set ch:binary}=`0o7363` {ch:octal} - [1827] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tholygic** {label}. Also known as *UTTian* {ch:label#dozenal} *Dorygic* {ch:label#zeitler} 

`111011111001` {=ch:111011111001 .ch:Set ch:binary}=`0o7371` {ch:octal} - [1828] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zoptygic** {label}. Also known as *POXian* {ch:label#dozenal} *Dycrygic* {ch:label#zeitler} 

`111100111101` {=ch:111100111101 .ch:Set ch:binary}=`0o7475` {ch:octal} - [1829] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeracrygic** {label}. Also known as *TACian* {ch:label#dozenal} *Bycrygic* {ch:label#zeitler} 

`111100111110` {=ch:111100111110 .ch:Set ch:binary}=`0o7476` {ch:octal} - [1830] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zacrygic** {label}. Also known as *MEFian* {ch:label#dozenal} 

`111101111001` {=ch:111101111001 .ch:Set ch:binary}=`0o7571` {ch:octal} - [1831] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dydygic** {label}. Also known as *POSian* {ch:label#dozenal} *Mixolydygic* {ch:label#zeitler} 

`111101111100` {=ch:111101111100 .ch:Set ch:binary}=`0o7574` {ch:octal} - [1832] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionycrygic** {label}. Also known as *GEDian* {ch:label#dozenal} 

`111110011110` {=ch:111110011110 .ch:Set ch:binary}=`0o7636` {ch:octal} - [1833] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gonygic** {label}. Also known as *MABian* {ch:label#dozenal} 

`111110111100` {=ch:111110111100 .ch:Set ch:binary}=`0o7674` {ch:octal} - [1834] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolygic** {label}. Also known as *GATian* {ch:label#dozenal} 

`100101101111` {=ch:100101101111 .ch:Set ch:binary}=`0o4557` {ch:octal} - [1835] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydyllic** {label}. Also known as *ZAQian* {ch:label#dozenal} *Lothyllic* {ch:label#zeitler} 

`100111110110` {=ch:100111110110 .ch:Set ch:binary}=`0o4766` {ch:octal} - [1836] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tharyllic** {label}. Also known as *LADian* {ch:label#dozenal} 

`101001111101` {=ch:101001111101 .ch:Set ch:binary}=`0o5175` {ch:octal} - [1837] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raptyllic** {label}. Also known as *TAQian* {ch:label#dozenal} *Ionoryllic* {ch:label#zeitler} 

`101010111111` {=ch:101010111111 .ch:Set ch:binary}=`0o5277` {ch:octal} - [1838] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kyrygic** {label}. Also known as *ZOFian* {ch:label#dozenal} *Sylygic* {ch:label#zeitler} 

`101011111110` {=ch:101011111110 .ch:Set ch:binary}=`0o5376` {ch:octal} - [1839] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sythygic** {label}. Also known as *MICian* {ch:label#dozenal} 

`101101001111` {=ch:101101001111 .ch:Set ch:binary}=`0o5517` {ch:octal} - [1840] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styryllic** {label}. Also known as *YOGian* {ch:label#dozenal} *Aeragyllic* {ch:label#zeitler} 

`101101111100` {=ch:101101111100 .ch:Set ch:binary}=`0o5574` {ch:octal} - [1841] {ch:chroma/stabilityIndex ^^xsd:integer}. **Radyllic** {label}. Also known as *GECian* {ch:label#dozenal} 

`101111100101` {=ch:101111100101 .ch:Set ch:binary}=`0o5745` {ch:octal} - [1842] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionoryllic** {label}. Also known as *KUMian* {ch:label#dozenal} *Raptyllic* {ch:label#zeitler} 

`101111111010` {=ch:101111111010 .ch:Set ch:binary}=`0o5772` {ch:octal} - [1843] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katycrygic** {label}. Also known as *JIGian* {ch:label#dozenal} 

`110010110111` {=ch:110010110111 .ch:Set ch:binary}=`0o6267` {ch:octal} - [1844] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epothyllic** {label}. Also known as *YECian* {ch:label#dozenal} *Daryllic* {ch:label#zeitler} 

`110100111110` {=ch:110100111110 .ch:Set ch:binary}=`0o6476` {ch:octal} - [1845] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sideways Scale** {label}. Also known as *Dimygian* {ch:label#western} *Aeolacryllic* {ch:label#zeitler} *MECian* {ch:label#dozenal} 

`110101011111` {=ch:110101011111 .ch:Set ch:binary}=`0o6537` {ch:octal} - [1846] {ch:chroma/stabilityIndex ^^xsd:integer}. **Styrygic** {label}. Also known as *ZIFian* {ch:label#dozenal} *Lothygic* {ch:label#zeitler} 

`110110100111` {=ch:110110100111 .ch:Set ch:binary}=`0o6647` {ch:octal} - [1847] {ch:chroma/stabilityIndex ^^xsd:integer}. **Monyllic** {label}. Also known as *XADian* {ch:label#dozenal} *Banyllic* {ch:label#zeitler} 

`110111110010` {=ch:110111110010 .ch:Set ch:binary}=`0o6762` {ch:octal} - [1848] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stagyllic** {label}. Also known as *HUMian* {ch:label#dozenal} 

`111001011011` {=ch:111001011011 .ch:Set ch:binary}=`0o7133` {ch:octal} - [1849] {ch:chroma/stabilityIndex ^^xsd:integer}. **Banyllic** {label}. Also known as *VUYian* {ch:label#dozenal} *Monyllic* {ch:label#zeitler} 

`111010101111` {=ch:111010101111 .ch:Set ch:binary}=`0o7257` {ch:octal} - [1850] {ch:chroma/stabilityIndex ^^xsd:integer}. **Monygic** {label}. Also known as *ZAFian* {ch:label#dozenal} *Darygic* {ch:label#zeitler} 

`111011010011` {=ch:111011010011 .ch:Set ch:binary}=`0o7323` {ch:octal} - [1851] {ch:chroma/stabilityIndex ^^xsd:integer}. **Daryllic** {label}. Also known as *UTRian* {ch:label#dozenal} *Epothyllic* {ch:label#zeitler} 

`111100101101` {=ch:111100101101 .ch:Set ch:binary}=`0o7455` {ch:octal} - [1852] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeragyllic** {label}. Also known as *SECian* {ch:label#dozenal} *Styryllic* {ch:label#zeitler} 

`111101010111` {=ch:111101010111 .ch:Set ch:binary}=`0o7527` {ch:octal} - [1853] {ch:chroma/stabilityIndex ^^xsd:integer}. **Darygic** {label}. Also known as *YAGian* {ch:label#dozenal} *Monygic* {ch:label#zeitler} 

`111101101001` {=ch:111101101001 .ch:Set ch:binary}=`0o7551` {ch:octal} - [1854] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lothyllic** {label}. Also known as *ONTian* {ch:label#dozenal} *Lydyllic* {ch:label#zeitler} 

`111110010110` {=ch:111110010110 .ch:Set ch:binary}=`0o7626` {ch:octal} - [1855] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrodyllic** {label}. Also known as *KIBian* {ch:label#dozenal} 

`111110101011` {=ch:111110101011 .ch:Set ch:binary}=`0o7653` {ch:octal} - [1856] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lothygic** {label}. Also known as *VIGian* {ch:label#dozenal} *Styrygic* {ch:label#zeitler} 

`111110110100` {=ch:111110110100 .ch:Set ch:binary}=`0o7664` {ch:octal} - [1857] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sylyllic** {label}. Also known as *ECLian* {ch:label#dozenal} 

`111111010101` {=ch:111111010101 .ch:Set ch:binary}=`0o7725` {ch:octal} - [1858] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sylygic** {label}. Also known as *RISian* {ch:label#dozenal} *Kyrygic* {ch:label#zeitler} 

`111111101010` {=ch:111111101010 .ch:Set ch:binary}=`0o7752` {ch:octal} - [1859] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tharygic** {label}. Also known as *IRRian* {ch:label#dozenal} 

`101011111111` {=ch:101011111111 .ch:Set ch:binary}=`0o5377` {ch:octal} - [1860] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sydyllian** {label}. Also known as *ZUYian* {ch:label#dozenal} *Aeradyllian* {ch:label#zeitler} 

`101111111110` {=ch:101111111110 .ch:Set ch:binary}=`0o5776` {ch:octal} - [1861] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katogyllian** {label}. Also known as *MIHian* {ch:label#dozenal} 

`110101111111` {=ch:110101111111 .ch:Set ch:binary}=`0o6577` {ch:octal} - [1862] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katyllian** {label}. Also known as *ZUSian* {ch:label#dozenal} *Ryptyllian* {ch:label#zeitler} 

`111010111111` {=ch:111010111111 .ch:Set ch:binary}=`0o7277` {ch:octal} - [1863] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dagyllian** {label}. Also known as *ZOGian* {ch:label#dozenal} *Loptyllian* {ch:label#zeitler} 

`111101011111` {=ch:111101011111 .ch:Set ch:binary}=`0o7537` {ch:octal} - [1864] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phradyllian** {label}. Also known as *ZIHian* {ch:label#dozenal} *Kataphyllian* {ch:label#zeitler} 

`111110101111` {=ch:111110101111 .ch:Set ch:binary}=`0o7657` {ch:octal} - [1865] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kataphyllian** {label}. Also known as *ZAKian* {ch:label#dozenal} *Phradyllian* {ch:label#zeitler} 

`111111010111` {=ch:111111010111 .ch:Set ch:binary}=`0o7727` {ch:octal} - [1866] {ch:chroma/stabilityIndex ^^xsd:integer}. **Loptyllian** {label}. Also known as *YAQian* {ch:label#dozenal} *Dagyllian* {ch:label#zeitler} 

`111111101011` {=ch:111111101011 .ch:Set ch:binary}=`0o7753` {ch:octal} - [1867] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ryptyllian** {label}. Also known as *VOZian* {ch:label#dozenal} *Katyllian* {ch:label#zeitler} 

`111111110101` {=ch:111111110101 .ch:Set ch:binary}=`0o7765` {ch:octal} - [1868] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeradyllian** {label}. Also known as *ROGian* {ch:label#dozenal} *Sydyllian* {ch:label#zeitler} 

`111111111010` {=ch:111111111010 .ch:Set ch:binary}=`0o7772` {ch:octal} - [1869] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixodyllian** {label}. Also known as *JIHian* {ch:label#dozenal} 

`100110011111` {=ch:100110011111 .ch:Set ch:binary}=`0o4637` {ch:octal} - [1870] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ioniptyllic** {label}. Also known as *ZITian* {ch:label#dozenal} *Ionathyllic* {ch:label#zeitler} 

`100110111111` {=ch:100110111111 .ch:Set ch:binary}=`0o4677` {ch:octal} - [1871] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygic** {label}. Also known as *ZUHian* {ch:label#dozenal} *Aeolocrygic* {ch:label#zeitler} 

`100111111001` {=ch:100111111001 .ch:Set ch:binary}=`0o4771` {ch:octal} - [1872] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolaptyllic** {label}. Also known as *POYian* {ch:label#dozenal} 

`100111111101` {=ch:100111111101 .ch:Set ch:binary}=`0o4775` {ch:octal} - [1873] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zothygic** {label}. Also known as *TECian* {ch:label#dozenal} *Dothygic* {ch:label#zeitler} 

`101100111111` {=ch:101100111111 .ch:Set ch:binary}=`0o5477` {ch:octal} - [1874] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gyptygic** {label}. Also known as *ZOZian* {ch:label#dozenal} *Stadygic* {ch:label#zeitler} 

`101111111001` {=ch:101111111001 .ch:Set ch:binary}=`0o5771` {ch:octal} - [1875] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dothygic** {label}. Also known as *POBian* {ch:label#dozenal} *Zothygic* {ch:label#zeitler} 

`110011001111` {=ch:110011001111 .ch:Set ch:binary}=`0o6317` {ch:octal} - [1876] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ryryllic** {label}. Also known as *YUKian* {ch:label#dozenal} *Pythyllic* {ch:label#zeitler} 

`110011011111` {=ch:110011011111 .ch:Set ch:binary}=`0o6337` {ch:octal} - [1877] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lonygic** {label}. Also known as *ZIKian* {ch:label#dozenal} *Phroptygic* {ch:label#zeitler} 

`110011111100` {=ch:110011111100 .ch:Set ch:binary}=`0o6374` {ch:octal} - [1878] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kycryllic** {label}. Also known as *GEGian* {ch:label#dozenal} 

`110011111110` {=ch:110011111110 .ch:Set ch:binary}=`0o6376` {ch:octal} - [1879] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerythygic** {label}. Also known as *MIBian* {ch:label#dozenal} 

`110110011111` {=ch:110110011111 .ch:Set ch:binary}=`0o6637` {ch:octal} - [1880] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionygic** {label}. Also known as *ZIVian* {ch:label#dozenal} *Byptygic* {ch:label#zeitler} 

`110111111100` {=ch:110111111100 .ch:Set ch:binary}=`0o6774` {ch:octal} - [1881] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeranygic** {label}. Also known as *GELian* {ch:label#dozenal} 

`111001100111` {=ch:111001100111 .ch:Set ch:binary}=`0o7147` {ch:octal} - [1882] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zonyllic** {label}. Also known as *XELian* {ch:label#dozenal} 

`111001101111` {=ch:111001101111 .ch:Set ch:binary}=`0o7157` {ch:octal} - [1883] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zynygic** {label}. Also known as *ZAPian* {ch:label#dozenal} *Kodygic* {ch:label#zeitler} 

`111011001111` {=ch:111011001111 .ch:Set ch:binary}=`0o7317` {ch:octal} - [1884] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eparygic** {label}. Also known as *YUMian* {ch:label#dozenal} *Stodygic* {ch:label#zeitler} 

`111100110011` {=ch:111100110011 .ch:Set ch:binary}=`0o7463` {ch:octal} - [1885] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pythyllic** {label}. Also known as *USKian* {ch:label#dozenal} *Ryryllic* {ch:label#zeitler} 

`111100110111` {=ch:111100110111 .ch:Set ch:binary}=`0o7467` {ch:octal} - [1886] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stodygic** {label}. Also known as *YEZian* {ch:label#dozenal} *Eparygic* {ch:label#zeitler} 

`111101100111` {=ch:111101100111 .ch:Set ch:binary}=`0o7547` {ch:octal} - [1887] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kodygic** {label}. Also known as *XEQian* {ch:label#dozenal} *Zynygic* {ch:label#zeitler} 

`111110011001` {=ch:111110011001 .ch:Set ch:binary}=`0o7631` {ch:octal} - [1888] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionathyllic** {label}. Also known as *PAVian* {ch:label#dozenal} *Ioniptyllic* {ch:label#zeitler} 

`111110011011` {=ch:111110011011 .ch:Set ch:binary}=`0o7633` {ch:octal} - [1889] {ch:chroma/stabilityIndex ^^xsd:integer}. **Byptygic** {label}. Also known as *VUTian* {ch:label#dozenal} *Ionygic* {ch:label#zeitler} 

`111110110011` {=ch:111110110011 .ch:Set ch:binary}=`0o7663` {ch:octal} - [1890] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phroptygic** {label}. Also known as *URAian* {ch:label#dozenal} *Lonygic* {ch:label#zeitler} 

`111111001100` {=ch:111111001100 .ch:Set ch:binary}=`0o7714` {ch:octal} - [1891] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rodyllic** {label}. Also known as *FEZian* {ch:label#dozenal} 

`111111001101` {=ch:111111001101 .ch:Set ch:binary}=`0o7715` {ch:octal} - [1892] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stadygic** {label}. Also known as *SASian* {ch:label#dozenal} *Gyptygic* {ch:label#zeitler} 

`111111011001` {=ch:111111011001 .ch:Set ch:binary}=`0o7731` {ch:octal} - [1893] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolocrygic** {label}. Also known as *PEPian* {ch:label#dozenal} *Phrygic* {ch:label#zeitler} 

`111111100110` {=ch:111111100110 .ch:Set ch:binary}=`0o7746` {ch:octal} - [1894] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lydygic** {label}. Also known as *KEHian* {ch:label#dozenal} 

`111111101100` {=ch:111111101100 .ch:Set ch:binary}=`0o7754` {ch:octal} - [1895] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolathygic** {label}. Also known as *FONian* {ch:label#dozenal} 

`100101011111` {=ch:100101011111 .ch:Set ch:binary}=`0o4537` {ch:octal} - [1896] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phranyllic** {label}. Also known as *ZIDian* {ch:label#dozenal} *Zanyllic* {ch:label#zeitler} 

`100111111010` {=ch:100111111010 .ch:Set ch:binary}=`0o4772` {ch:octal} - [1897] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kataryllic** {label}. Also known as *JIDian* {ch:label#dozenal} 

`101001111110` {=ch:101001111110 .ch:Set ch:binary}=`0o5176` {ch:octal} - [1898] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katycryllic** {label}. Also known as *MISian* {ch:label#dozenal} 

`101010011111` {=ch:101010011111 .ch:Set ch:binary}=`0o5237` {ch:octal} - [1899] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sythyllic** {label}. Also known as *KODian* {ch:label#dozenal} *Zocryllic* {ch:label#zeitler} 

`101011111100` {=ch:101011111100 .ch:Set ch:binary}=`0o5374` {ch:octal} - [1900] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stydyllic** {label}. Also known as *GEHian* {ch:label#dozenal} 

`101111110010` {=ch:101111110010 .ch:Set ch:binary}=`0o5762` {ch:octal} - [1901] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zadyllic** {label}. Also known as *HUNian* {ch:label#dozenal} 

`110010101111` {=ch:110010101111 .ch:Set ch:binary}=`0o6257` {ch:octal} - [1902] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stoptyllic** {label}. Also known as *ZACian* {ch:label#dozenal} *Aeolonyllic* {ch:label#zeitler} 

`110101001111` {=ch:110101001111 .ch:Set ch:binary}=`0o6517` {ch:octal} - [1903] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kyryllic** {label}. Also known as *YOFian* {ch:label#dozenal} *Katocryllic* {ch:label#zeitler} 

`111001010111` {=ch:111001010111 .ch:Set ch:binary}=`0o7127` {ch:octal} - [1904] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerathyllic** {label}. Also known as *YABian* {ch:label#dozenal} *Aeonyllic* {ch:label#zeitler} 

`111010100111` {=ch:111010100111 .ch:Set ch:binary}=`0o7247` {ch:octal} - [1905] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeonyllic** {label}. Also known as *XABian* {ch:label#dozenal} *Aerathyllic* {ch:label#zeitler} 

`111100101011` {=ch:111100101011 .ch:Set ch:binary}=`0o7453` {ch:octal} - [1906] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katocryllic** {label}. Also known as *VIWian* {ch:label#dozenal} *Kyryllic* {ch:label#zeitler} 

`111101010011` {=ch:111101010011 .ch:Set ch:binary}=`0o7523` {ch:octal} - [1907] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolonyllic** {label}. Also known as *UHOian* {ch:label#dozenal} *Stoptyllic* {ch:label#zeitler} 

`111110010101` {=ch:111110010101 .ch:Set ch:binary}=`0o7625` {ch:octal} - [1908] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zocryllic** {label}. Also known as *REYian* {ch:label#dozenal} *Sythyllic* {ch:label#zeitler} 

`111110101001` {=ch:111110101001 .ch:Set ch:binary}=`0o7651` {ch:octal} - [1909] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zanyllic** {label}. Also known as *KIJian* {ch:label#dozenal} *Phranyllic* {ch:label#zeitler} 

`111111001010` {=ch:111111001010 .ch:Set ch:binary}=`0o7712` {ch:octal} - [1910] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zalyllic** {label}. Also known as *IRTian* {ch:label#dozenal} 

`111111010100` {=ch:111111010100 .ch:Set ch:binary}=`0o7724` {ch:octal} - [1911] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerocryllic** {label}. Also known as *EFFian* {ch:label#dozenal} 

`100111100111` {=ch:100111100111 .ch:Set ch:binary}=`0o4747` {ch:octal} - [1912] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 4 Rotation 2** {label}. Also known as *Tcherepnin Octatonic Mode 4* {ch:label#composer} *Sydyllic* {ch:label#zeitler} *XIWian* {ch:label#dozenal} *Zygyllic* {ch:label#zeitler} 

`110011110011` {=ch:110011110011 .ch:Set ch:binary}=`0o6363` {ch:octal} - [1913] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tcherepnin Octatonic Mode 1** {label}. Also known as *Messiaen Mode 4 Inverse* {ch:label#messiaen} *Messiaen Mode 4 Rotation 1* {ch:label#messiaen} *Aeralyllic* {ch:label#zeitler} *UBBian* {ch:label#dozenal} 

`111001111001` {=ch:111001111001 .ch:Set ch:binary}=`0o7171` {ch:octal} - [1914] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 4** {label}. Also known as *Fourth Mode Of Limited Transposition* {ch:label#messiaen} *Messiaen 4th Mode* {ch:label#messiaen} *Tcherepnin Octatonic Mode 2* {ch:label#composer} *Zygyllic* {ch:label#zeitler} *PONian* {ch:label#dozenal} *Sydyllic* {ch:label#zeitler} 

`111100111100` {=ch:111100111100 .ch:Set ch:binary}=`0o7474` {ch:octal} - [1915] {ch:chroma/stabilityIndex ^^xsd:integer}. **Messiaen Mode 4 Rotation 3** {label}. Also known as *Tcherepnin Octatonic Mode 3* {ch:label#composer} *Katogyllic* {ch:label#zeitler} *GAKian* {ch:label#dozenal} 

`100101111101` {=ch:100101111101 .ch:Set ch:binary}=`0o4575` {ch:octal} - [1916] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeronyllic** {label}. Also known as *TASian* {ch:label#dozenal} *Kadyllic* {ch:label#zeitler} 

`100110111110` {=ch:100110111110 .ch:Set ch:binary}=`0o4676` {ch:octal} - [1917] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stacryllic** {label}. Also known as *EGGian* {ch:label#dozenal} 

`101001101111` {=ch:101001101111 .ch:Set ch:binary}=`0o5157` {ch:octal} - [1918] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stathyllic** {label}. Also known as *ZANian* {ch:label#dozenal} *Lylyllic* {ch:label#zeitler} 

`101100101111` {=ch:101100101111 .ch:Set ch:binary}=`0o5457` {ch:octal} - [1919] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epaphyllic** {label}. Also known as *YUZian* {ch:label#dozenal} *Aerogyllic* {ch:label#zeitler} 

`101111101001` {=ch:101111101001 .ch:Set ch:binary}=`0o5751` {ch:octal} - [1920] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kadyllic** {label}. Also known as *OYOian* {ch:label#dozenal} *Aeronyllic* {ch:label#zeitler} 

`101111101100` {=ch:101111101100 .ch:Set ch:binary}=`0o5754` {ch:octal} - [1921] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pycryllic** {label}. Also known as *FOMian* {ch:label#dozenal} 

`110010111110` {=ch:110010111110 .ch:Set ch:binary}=`0o6276` {ch:octal} - [1922] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lolyllic** {label}. Also known as *MEHian* {ch:label#dozenal} 

`110100110111` {=ch:110100110111 .ch:Set ch:binary}=`0o6467` {ch:octal} - [1923] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kagyllic** {label}. Also known as *YEXian* {ch:label#dozenal} *Daptyllic* {ch:label#zeitler} 

`110110010111` {=ch:110110010111 .ch:Set ch:binary}=`0o6627` {ch:octal} - [1924] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ioninyllic** {label}. Also known as *XURian* {ch:label#dozenal} *Rothyllic* {ch:label#zeitler} 

`110111110100` {=ch:110111110100 .ch:Set ch:binary}=`0o6764` {ch:octal} - [1925] {ch:chroma/stabilityIndex ^^xsd:integer}. **Doryllic** {label}. Also known as *ERUian* {ch:label#dozenal} 

`111010011011` {=ch:111010011011 .ch:Set ch:binary}=`0o7233` {ch:octal} - [1926] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rothyllic** {label}. Also known as *VUPian* {ch:label#dozenal} *Ioninyllic* {ch:label#zeitler} 

`111011001011` {=ch:111011001011 .ch:Set ch:binary}=`0o7313` {ch:octal} - [1927] {ch:chroma/stabilityIndex ^^xsd:integer}. **Daptyllic** {label}. Also known as *VEHian* {ch:label#dozenal} *Kagyllic* {ch:label#zeitler} 

`111101001101` {=ch:111101001101 .ch:Set ch:binary}=`0o7515` {ch:octal} - [1928] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerogyllic** {label}. Also known as *SAJian* {ch:label#dozenal} *Epaphyllic* {ch:label#zeitler} 

`111101100101` {=ch:111101100101 .ch:Set ch:binary}=`0o7545` {ch:octal} - [1929] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lylyllic** {label}. Also known as *QUSian* {ch:label#dozenal} *Stathyllic* {ch:label#zeitler} 

`111110100110` {=ch:111110100110 .ch:Set ch:binary}=`0o7646` {ch:octal} - [1930] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rynyllic** {label}. Also known as *KANian* {ch:label#dozenal} 

`111110110010` {=ch:111110110010 .ch:Set ch:binary}=`0o7662` {ch:octal} - [1931] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mygyllic** {label}. Also known as *HOVian* {ch:label#dozenal} 

`100101111110` {=ch:100101111110 .ch:Set ch:binary}=`0o4576` {ch:octal} - [1932] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixolydyllic** {label}. Also known as *MIVian* {ch:label#dozenal} 

`101001011111` {=ch:101001011111 .ch:Set ch:binary}=`0o5137` {ch:octal} - [1933] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phradyllic** {label}. Also known as *ZIBian* {ch:label#dozenal} *Thocryllic* {ch:label#zeitler} 

`101111110100` {=ch:101111110100 .ch:Set ch:binary}=`0o5764` {ch:octal} - [1934] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixonyphyllic** {label}. Also known as *ERKian* {ch:label#dozenal} 

`110100101111` {=ch:110100101111 .ch:Set ch:binary}=`0o6457` {ch:octal} - [1935] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gogyllic** {label}. Also known as *YUYian* {ch:label#dozenal} *Kygyllic* {ch:label#zeitler} 

`111010010111` {=ch:111010010111 .ch:Set ch:binary}=`0o7227` {ch:octal} - [1936] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionagyllic** {label}. Also known as *XUPian* {ch:label#dozenal} 

`111101001011` {=ch:111101001011 .ch:Set ch:binary}=`0o7513` {ch:octal} - [1937] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kygyllic** {label}. Also known as *VECian* {ch:label#dozenal} *Gogyllic* {ch:label#zeitler} 

`111110100101` {=ch:111110100101 .ch:Set ch:binary}=`0o7645` {ch:octal} - [1938] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thocryllic** {label}. Also known as *QOJian* {ch:label#dozenal} *Phradyllic* {ch:label#zeitler} 

`111111010010` {=ch:111111010010 .ch:Set ch:binary}=`0o7722` {ch:octal} - [1939] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolanyllic** {label}. Also known as *HIBian* {ch:label#dozenal} 

`100111111111` {=ch:100111111111 .ch:Set ch:binary}=`0o4777` {ch:octal} - [1940] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic Descending** {label}. Also known as *Katoryllian* {ch:label#zeitler} *ZUBian* {ch:label#dozenal} *Zogyllian* {ch:label#zeitler} 

`110011111111` {=ch:110011111111 .ch:Set ch:binary}=`0o6377` {ch:octal} - [1941] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 9** {label}. Also known as *Chromatic Decamode 2nd Rotation* {ch:label#western} *Bathyllian* {ch:label#zeitler} *ZUXian* {ch:label#dozenal} *Madyllian* {ch:label#zeitler} 

`111001111111` {=ch:111001111111 .ch:Set ch:binary}=`0o7177` {ch:octal} - [1942] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 8** {label}. Also known as *Chromatic Decamode 3rd Rotation* {ch:label#western} *Rygyllian* {ch:label#zeitler} *ZUQian* {ch:label#dozenal} *Dycryllian* {ch:label#zeitler} 

`111100111111` {=ch:111100111111 .ch:Set ch:binary}=`0o7477` {ch:octal} - [1943] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 7** {label}. Also known as *Chromatic Decamode 4th Rotation* {ch:label#western} *Thogyllian* {ch:label#zeitler} *ZOBian* {ch:label#dozenal} *Aeogyllian* {ch:label#zeitler} 

`111110011111` {=ch:111110011111 .ch:Set ch:binary}=`0o7637` {ch:octal} - [1944] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 6** {label}. Also known as *Chromatic Decamode 5th Rotation* {ch:label#western} *Dydyllian* {ch:label#zeitler} *ZIXian* {ch:label#dozenal} 

`111111001111` {=ch:111111001111 .ch:Set ch:binary}=`0o7717` {ch:octal} - [1945] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 5** {label}. Also known as *Chromatic Decamode 6th Rotation* {ch:label#western} *Aeogyllian* {ch:label#zeitler} *YURian* {ch:label#dozenal} *Thogyllian* {ch:label#zeitler} 

`111111100111` {=ch:111111100111 .ch:Set ch:binary}=`0o7747` {ch:octal} - [1946] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 4** {label}. Also known as *Chromatic Decamode 7th Rotation* {ch:label#western} *Dycryllian* {ch:label#zeitler} *XIZian* {ch:label#dozenal} *Rygyllian* {ch:label#zeitler} 

`111111110011` {=ch:111111110011 .ch:Set ch:binary}=`0o7763` {ch:octal} - [1947] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 3** {label}. Also known as *Chromatic Decamode 8th Rotation* {ch:label#western} *Madyllian* {ch:label#zeitler} *KUJian* {ch:label#dozenal} *Bathyllian* {ch:label#zeitler} 

`111111111001` {=ch:111111111001 .ch:Set ch:binary}=`0o7771` {ch:octal} - [1948] {ch:chroma/stabilityIndex ^^xsd:integer}. **Decatonic Chromatic 2** {label}. Also known as *Chromatic Decamode 9th Rotation* {ch:label#western} *Zogyllian* {ch:label#zeitler} *POCian* {ch:label#dozenal} *Katoryllian* {ch:label#zeitler} 

`111111111100` {=ch:111111111100 .ch:Set ch:binary}=`0o7774` {ch:octal} - [1949] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Decamode** {label}. Also known as *Decatonic Chromatic* {ch:label#western} *Dodyllian* {ch:label#zeitler} *GENian* {ch:label#dozenal} 

`100011110111` {=ch:100011110111 .ch:Set ch:binary}=`0o4367` {ch:octal} - [1950] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pynyllic** {label}. Also known as *YIVian* {ch:label#dozenal} *Kogyllic* {ch:label#zeitler} 

`101111000111` {=ch:101111000111 .ch:Set ch:binary}=`0o5707` {ch:octal} - [1951] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zycryllic** {label}. Also known as *WUMian* {ch:label#dozenal} *Laptyllic* {ch:label#zeitler} 

`110001111011` {=ch:110001111011 .ch:Set ch:binary}=`0o6173` {ch:octal} - [1952] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pylyllic** {label}. Also known as *WEJian* {ch:label#dozenal} *Raryllic* {ch:label#zeitler} 

`110111100011` {=ch:110111100011 .ch:Set ch:binary}=`0o6743` {ch:octal} - [1953] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raryllic** {label}. Also known as *SCRian* {ch:label#dozenal} *Pylyllic* {ch:label#zeitler} 

`111000111101` {=ch:111000111101 .ch:Set ch:binary}=`0o7075` {ch:octal} - [1954] {ch:chroma/stabilityIndex ^^xsd:integer}. **Laptyllic** {label}. Also known as *SUYian* {ch:label#dozenal} *Zycryllic* {ch:label#zeitler} 

`111011110001` {=ch:111011110001 .ch:Set ch:binary}=`0o7361` {ch:octal} - [1955] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kogyllic** {label}. Also known as *PHLian* {ch:label#dozenal} *Pynyllic* {ch:label#zeitler} 

`111100011110` {=ch:111100011110 .ch:Set ch:binary}=`0o7436` {ch:octal} - [1956] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mycryllic** {label}. Also known as *LUSian* {ch:label#dozenal} 

`111101111000` {=ch:111101111000 .ch:Set ch:binary}=`0o7570` {ch:octal} - [1957] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bocryllic** {label}. Also known as *DAKian* {ch:label#dozenal} 

`100101111111` {=ch:100101111111 .ch:Set ch:binary}=`0o4577` {ch:octal} - [1958] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sathygic** {label}. Also known as *ZURian* {ch:label#dozenal} *Gythygic* {ch:label#zeitler} 

`100111111110` {=ch:100111111110 .ch:Set ch:binary}=`0o4776` {ch:octal} - [1959] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolacrygic** {label}. Also known as *MIFian* {ch:label#dozenal} 

`101001111111` {=ch:101001111111 .ch:Set ch:binary}=`0o5177` {ch:octal} - [1960] {ch:chroma/stabilityIndex ^^xsd:integer}. **Starygic** {label}. Also known as *ZUPian* {ch:label#dozenal} *Thacrygic* {ch:label#zeitler} 

`101111111100` {=ch:101111111100 .ch:Set ch:binary}=`0o5774` {ch:octal} - [1961] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ladygic** {label}. Also known as *GEMian* {ch:label#dozenal} 

`110010111111` {=ch:110010111111 .ch:Set ch:binary}=`0o6277` {ch:octal} - [1962] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionilygic** {label}. Also known as *ZODian* {ch:label#dozenal} *Pyrygic* {ch:label#zeitler} 

`110100111111` {=ch:110100111111 .ch:Set ch:binary}=`0o6477` {ch:octal} - [1963] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrocrygic** {label}. Also known as *ZOYian* {ch:label#dozenal} *Aeolynygic* {ch:label#zeitler} 

`111001011111` {=ch:111001011111 .ch:Set ch:binary}=`0o7137` {ch:octal} - [1964] {ch:chroma/stabilityIndex ^^xsd:integer}. **Doptygic** {label}. Also known as *ZICian* {ch:label#dozenal} *Rycrygic* {ch:label#zeitler} 

`111010011111` {=ch:111010011111 .ch:Set ch:binary}=`0o7237` {ch:octal} - [1965] {ch:chroma/stabilityIndex ^^xsd:integer}. **Badygic** {label}. Also known as *ZISian* {ch:label#dozenal} *Thadygic* {ch:label#zeitler} 

`111100101111` {=ch:111100101111 .ch:Set ch:binary}=`0o7457` {ch:octal} - [1966] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lynygic** {label}. Also known as *YUBian* {ch:label#dozenal} *Phrathygic* {ch:label#zeitler} 

`111101001111` {=ch:111101001111 .ch:Set ch:binary}=`0o7517` {ch:octal} - [1967] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrathygic** {label}. Also known as *YUHian* {ch:label#dozenal} *Lynygic* {ch:label#zeitler} 

`111110010111` {=ch:111110010111 .ch:Set ch:binary}=`0o7627` {ch:octal} - [1968] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thadygic** {label}. Also known as *XUTian* {ch:label#dozenal} *Badygic* {ch:label#zeitler} 

`111110100111` {=ch:111110100111 .ch:Set ch:binary}=`0o7647` {ch:octal} - [1969] {ch:chroma/stabilityIndex ^^xsd:integer}. **Rycrygic** {label}. Also known as *XAGian* {ch:label#dozenal} *Doptygic* {ch:label#zeitler} 

`111111001011` {=ch:111111001011 .ch:Set ch:binary}=`0o7713` {ch:octal} - [1970] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeolynygic** {label}. Also known as *VEMian* {ch:label#dozenal} *Phrocrygic* {ch:label#zeitler} 

`111111010011` {=ch:111111010011 .ch:Set ch:binary}=`0o7723` {ch:octal} - [1971] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pyrygic** {label}. Also known as *ULUian* {ch:label#dozenal} *Ionilygic* {ch:label#zeitler} 

`111111100101` {=ch:111111100101 .ch:Set ch:binary}=`0o7745` {ch:octal} - [1972] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thacrygic** {label}. Also known as *RAFian* {ch:label#dozenal} *Starygic* {ch:label#zeitler} 

`111111101001` {=ch:111111101001 .ch:Set ch:binary}=`0o7751` {ch:octal} - [1973] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gythygic** {label}. Also known as *PABian* {ch:label#dozenal} *Sathygic* {ch:label#zeitler} 

`111111110010` {=ch:111111110010 .ch:Set ch:binary}=`0o7762` {ch:octal} - [1974] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sarygic** {label}. Also known as *HUPian* {ch:label#dozenal} 

`111111110100` {=ch:111111110100 .ch:Set ch:binary}=`0o7764` {ch:octal} - [1975] {ch:chroma/stabilityIndex ^^xsd:integer}. **Raptygic** {label}. Also known as *ELVian* {ch:label#dozenal} 

`100011011111` {=ch:100011011111 .ch:Set ch:binary}=`0o4337` {ch:octal} - [1976] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dolyllic** {label}. Also known as *ZIJian* {ch:label#dozenal} *Poptyllic* {ch:label#zeitler} 

`100011111101` {=ch:100011111101 .ch:Set ch:binary}=`0o4375` {ch:octal} - [1977] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phroryllic** {label}. Also known as *TEXian* {ch:label#dozenal} *Bydyllic* {ch:label#zeitler} 

`101100011111` {=ch:101100011111 .ch:Set ch:binary}=`0o5437` {ch:octal} - [1978] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrycryllic** {label}. Also known as *ZEMian* {ch:label#dozenal} *Phracryllic* {ch:label#zeitler} 

`101111110001` {=ch:101111110001 .ch:Set ch:binary}=`0o5761` {ch:octal} - [1979] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bydyllic** {label}. Also known as *STRian* {ch:label#dozenal} *Phroryllic* {ch:label#zeitler} 

`110001101111` {=ch:110001101111 .ch:Set ch:binary}=`0o6157` {ch:octal} - [1980] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dogyllic** {label}. Also known as *ZAMian* {ch:label#dozenal} *Mixonyllic* {ch:label#zeitler} 

`110001111110` {=ch:110001111110 .ch:Set ch:binary}=`0o6176` {ch:octal} - [1981] {ch:chroma/stabilityIndex ^^xsd:integer}. **Palyllic** {label}. Also known as *MIRian* {ch:label#dozenal} 

`110110001111` {=ch:110110001111 .ch:Set ch:binary}=`0o6617` {ch:octal} - [1982] {ch:chroma/stabilityIndex ^^xsd:integer}. **Storyllic** {label}. Also known as *YOVian* {ch:label#dozenal} *Gyryllic* {ch:label#zeitler} 

`110111111000` {=ch:110111111000 .ch:Set ch:binary}=`0o6770` {ch:octal} - [1983] {ch:chroma/stabilityIndex ^^xsd:integer}. **Moryllic** {label}. Also known as *DARian* {ch:label#dozenal} 

`111000110111` {=ch:111000110111 .ch:Set ch:binary}=`0o7067` {ch:octal} - [1984] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phrygyllic** {label}. Also known as *YAVian* {ch:label#dozenal} *Paptyllic* {ch:label#zeitler} 

`111011000111` {=ch:111011000111 .ch:Set ch:binary}=`0o7307` {ch:octal} - [1985] {ch:chroma/stabilityIndex ^^xsd:integer}. **Paptyllic** {label}. Also known as *WUJian* {ch:label#dozenal} *Phrygyllic* {ch:label#zeitler} 

`111100011011` {=ch:111100011011 .ch:Set ch:binary}=`0o7433` {ch:octal} - [1986] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gyryllic** {label}. Also known as *VUKian* {ch:label#dozenal} *Storyllic* {ch:label#zeitler} 

`111101100011` {=ch:111101100011 .ch:Set ch:binary}=`0o7543` {ch:octal} - [1987] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mixonyllic** {label}. Also known as *TUXian* {ch:label#dozenal} *Dogyllic* {ch:label#zeitler} 

`111110001101` {=ch:111110001101 .ch:Set ch:binary}=`0o7615` {ch:octal} - [1988] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phracryllic** {label}. Also known as *RUZian* {ch:label#dozenal} *Phrycryllic* {ch:label#zeitler} 

`111110110001` {=ch:111110110001 .ch:Set ch:binary}=`0o7661` {ch:octal} - [1989] {ch:chroma/stabilityIndex ^^xsd:integer}. **Poptyllic** {label}. Also known as *NUQian* {ch:label#dozenal} *Dolyllic* {ch:label#zeitler} 

`111111000110` {=ch:111111000110 .ch:Set ch:binary}=`0o7706` {ch:octal} - [1990] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pocryllic** {label}. Also known as *JUVian* {ch:label#dozenal} 

`111111011000` {=ch:111111011000 .ch:Set ch:binary}=`0o7730` {ch:octal} - [1991] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thyphyllic** {label}. Also known as *CUHian* {ch:label#dozenal} 

`100011101111` {=ch:100011101111 .ch:Set ch:binary}=`0o4357` {ch:octal} - [1992] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thagyllic** {label}. Also known as *ZAVian* {ch:label#dozenal} *Lodyllic* {ch:label#zeitler} 

`100011111011` {=ch:100011111011 .ch:Set ch:binary}=`0o4373` {ch:octal} - [1993] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aeoladyllic** {label}. Also known as *WIRian* {ch:label#dozenal} *Phraptyllic* {ch:label#zeitler} 

`101110001111` {=ch:101110001111 .ch:Set ch:binary}=`0o5617` {ch:octal} - [1994] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bygyllic** {label}. Also known as *YOWian* {ch:label#dozenal} *Dygyllic* {ch:label#zeitler} 

`101111100011` {=ch:101111100011 .ch:Set ch:binary}=`0o5743` {ch:octal} - [1995] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gylyllic** {label}. Also known as *UBOian* {ch:label#dozenal} *Ionayllic* {ch:label#zeitler} 

`110001110111` {=ch:110001110111 .ch:Set ch:binary}=`0o6167` {ch:octal} - [1996] {ch:chroma/stabilityIndex ^^xsd:integer}. **Epogyllic** {label}. Also known as *YEMian* {ch:label#dozenal} *Bynyllic* {ch:label#zeitler} 

`110001111101` {=ch:110001111101 .ch:Set ch:binary}=`0o6175` {ch:octal} - [1997] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionayllic** {label}. Also known as *TAPian* {ch:label#dozenal} *Gylyllic* {ch:label#zeitler} 

`110111000111` {=ch:110111000111 .ch:Set ch:binary}=`0o6707` {ch:octal} - [1998] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kydyllic** {label}. Also known as *WULian* {ch:label#dozenal} *Ronyllic* {ch:label#zeitler} 

`110111110001` {=ch:110111110001 .ch:Set ch:binary}=`0o6761` {ch:octal} - [1999] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phraptyllic** {label}. Also known as *OBUian* {ch:label#dozenal} *Aeoladyllic* {ch:label#zeitler} 

`111000111011` {=ch:111000111011 .ch:Set ch:binary}=`0o7073` {ch:octal} - [2000] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ronyllic** {label}. Also known as *SHOian* {ch:label#dozenal} *Kydyllic* {ch:label#zeitler} 

`111000111110` {=ch:111000111110 .ch:Set ch:binary}=`0o7076` {ch:octal} - [2001] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phryptyllic** {label}. Also known as *MEZian* {ch:label#dozenal} 

`111011100011` {=ch:111011100011 .ch:Set ch:binary}=`0o7343` {ch:octal} - [2002] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bynyllic** {label}. Also known as *URMian* {ch:label#dozenal} *Epogyllic* {ch:label#zeitler} 

`111011111000` {=ch:111011111000 .ch:Set ch:binary}=`0o7370` {ch:octal} - [2003] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thoptyllic** {label}. Also known as *DAPian* {ch:label#dozenal} 

`111100011101` {=ch:111100011101 .ch:Set ch:binary}=`0o7435` {ch:octal} - [2004] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dygyllic** {label}. Also known as *SOQian* {ch:label#dozenal} *Bygyllic* {ch:label#zeitler} 

`111101110001` {=ch:111101110001 .ch:Set ch:binary}=`0o7561` {ch:octal} - [2005] {ch:chroma/stabilityIndex ^^xsd:integer}. **Lodyllic** {label}. Also known as *NUZian* {ch:label#dozenal} *Thagyllic* {ch:label#zeitler} 

`111110001110` {=ch:111110001110 .ch:Set ch:binary}=`0o7616` {ch:octal} - [2006] {ch:chroma/stabilityIndex ^^xsd:integer}. **Phralyllic** {label}. Also known as *LEBian* {ch:label#dozenal} 

`111110111000` {=ch:111110111000 .ch:Set ch:binary}=`0o7670` {ch:octal} - [2007] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kocryllic** {label}. Also known as *UPRian* {ch:label#dozenal} 

`100100111111` {=ch:100100111111 .ch:Set ch:binary}=`0o4477` {ch:octal} - [2008] {ch:chroma/stabilityIndex ^^xsd:integer}. **Zaryllic** {label}. Also known as *ZOXian* {ch:label#dozenal} *Laryllic* {ch:label#zeitler} 

`100111111100` {=ch:100111111100 .ch:Set ch:binary}=`0o4774` {ch:octal} - [2009] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dythyllic** {label}. Also known as *GEKian* {ch:label#dozenal} 

`110010011111` {=ch:110010011111 .ch:Set ch:binary}=`0o6237` {ch:octal} - [2010] {ch:chroma/stabilityIndex ^^xsd:integer}. **Loryllic** {label}. Also known as *ZEQian* {ch:label#dozenal} *Kataptyllic* {ch:label#zeitler} 

`111001001111` {=ch:111001001111 .ch:Set ch:binary}=`0o7117` {ch:octal} - [2011] {ch:chroma/stabilityIndex ^^xsd:integer}. **Pathyllic** {label}. Also known as *YOCian* {ch:label#dozenal} *Sonyllic* {ch:label#zeitler} 

`111100100111` {=ch:111100100111 .ch:Set ch:binary}=`0o7447` {ch:octal} - [2012] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sonyllic** {label}. Also known as *WUXian* {ch:label#dozenal} *Pathyllic* {ch:label#zeitler} 

`111110010011` {=ch:111110010011 .ch:Set ch:binary}=`0o7623` {ch:octal} - [2013] {ch:chroma/stabilityIndex ^^xsd:integer}. **Kataptyllic** {label}. Also known as *USHian* {ch:label#dozenal} *Loryllic* {ch:label#zeitler} 

`111111001001` {=ch:111111001001 .ch:Set ch:binary}=`0o7711` {ch:octal} - [2014] {ch:chroma/stabilityIndex ^^xsd:integer}. **Laryllic** {label}. Also known as *MOMian* {ch:label#dozenal} *Zaryllic* {ch:label#zeitler} 

`111111100100` {=ch:111111100100 .ch:Set ch:binary}=`0o7744` {ch:octal} - [2015] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionaryllic** {label}. Also known as *DUVian* {ch:label#dozenal} 

`100011111111` {=ch:100011111111 .ch:Set ch:binary}=`0o4377` {ch:octal} - [2016] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic Descending** {label}. Also known as *Chromatic Nonamode Ist Rotation* {ch:label#western} *Manygic* {ch:label#zeitler} *ZUWian* {ch:label#dozenal} *Stanygic* {ch:label#zeitler} 

`110001111111` {=ch:110001111111 .ch:Set ch:binary}=`0o6177` {ch:octal} - [2017] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 8** {label}. Also known as *Chromatic Nonamode 2nd Rotation* {ch:label#western} *Aeolarygic* {ch:label#zeitler} *ZUNian* {ch:label#dozenal} *Thaptygic* {ch:label#zeitler} 

`111000111111` {=ch:111000111111 .ch:Set ch:binary}=`0o7077` {ch:octal} - [2018] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 7** {label}. Also known as *Chromatic Nonamode 3rd Rotation* {ch:label#western} *Ionogygic* {ch:label#zeitler} *ZOWian* {ch:label#dozenal} *Eporygic* {ch:label#zeitler} 

`111100011111` {=ch:111100011111 .ch:Set ch:binary}=`0o7437` {ch:octal} - [2019] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 6** {label}. Also known as *Chromatic Nonamode 4th Rotation* {ch:label#western} *Thyptygic* {ch:label#zeitler} *ZENian* {ch:label#dozenal} *Aerynygic* {ch:label#zeitler} 

`111110001111` {=ch:111110001111 .ch:Set ch:binary}=`0o7617` {ch:octal} - [2020] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 5** {label}. Also known as *Chromatic Nonamode 5th Rotation* {ch:label#western} *Aerynygic* {ch:label#zeitler} *YOXian* {ch:label#dozenal} *Thyptygic* {ch:label#zeitler} 

`111111000111` {=ch:111111000111 .ch:Set ch:binary}=`0o7707` {ch:octal} - [2021] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 4** {label}. Also known as *Chromatic Nonamode 6th Rotation* {ch:label#western} *Eporygic* {ch:label#zeitler} *SHUian* {ch:label#dozenal} *Ionogygic* {ch:label#zeitler} 

`111111100011` {=ch:111111100011 .ch:Set ch:binary}=`0o7743` {ch:octal} - [2022] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 3** {label}. Also known as *Chromatic Nonamode 7th Rotation* {ch:label#western} *Thaptygic* {ch:label#zeitler} *UBUian* {ch:label#dozenal} *Aeolarygic* {ch:label#zeitler} 

`111111110001` {=ch:111111110001 .ch:Set ch:binary}=`0o7761` {ch:octal} - [2023] {ch:chroma/stabilityIndex ^^xsd:integer}. **Nonatonic Chromatic 2** {label}. Also known as *Chromatic Nonamode 8th Rotation* {ch:label#western} *Stanygic* {ch:label#zeitler} *OTHian* {ch:label#dozenal} *Manygic* {ch:label#zeitler} 

`111111111000` {=ch:111111111000 .ch:Set ch:binary}=`0o7770` {ch:octal} - [2024] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Nonamode** {label}. Also known as *Chromatic Nonamode Basic* {ch:label#western} *Polygic* {ch:label#zeitler} *DATian* {ch:label#dozenal} 

`100010111111` {=ch:100010111111 .ch:Set ch:binary}=`0o4277` {ch:octal} - [2025] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stycryllic** {label}. Also known as *ZOCian* {ch:label#dozenal} *Dacryllic* {ch:label#zeitler} 

`100011111110` {=ch:100011111110 .ch:Set ch:binary}=`0o4376` {ch:octal} - [2026] {ch:chroma/stabilityIndex ^^xsd:integer}. **Stolyllic** {label}. Also known as *MIZian* {ch:label#dozenal} 

`101000111111` {=ch:101000111111 .ch:Set ch:binary}=`0o5077` {ch:octal} - [2027] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionyllic** {label}. Also known as *ZOVian* {ch:label#dozenal} *Aerylyllic* {ch:label#zeitler} 

`101111111000` {=ch:101111111000 .ch:Set ch:binary}=`0o5770` {ch:octal} - [2028] {ch:chroma/stabilityIndex ^^xsd:integer}. **Ionothyllic** {label}. Also known as *DASian* {ch:label#dozenal} 

`110001011111` {=ch:110001011111 .ch:Set ch:binary}=`0o6137` {ch:octal} - [2029] {ch:chroma/stabilityIndex ^^xsd:integer}. **Sadyllic** {label}. Also known as *ZIZian* {ch:label#dozenal} *Thynyllic* {ch:label#zeitler} 

`110100011111` {=ch:110100011111 .ch:Set ch:binary}=`0o6437` {ch:octal} - [2030] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dynyllic** {label}. Also known as *ZELian* {ch:label#dozenal} *Bonyllic* {ch:label#zeitler} 

`111000101111` {=ch:111000101111 .ch:Set ch:binary}=`0o7057` {ch:octal} - [2031] {ch:chroma/stabilityIndex ^^xsd:integer}. **Katyryllic** {label}. Also known as *YUWian* {ch:label#dozenal} *Gydyllic* {ch:label#zeitler} 

`111010001111` {=ch:111010001111 .ch:Set ch:binary}=`0o7217` {ch:octal} - [2032] {ch:chroma/stabilityIndex ^^xsd:integer}. **Eparyllic** {label}. Also known as *YOSian* {ch:label#dozenal} *Tholyllic* {ch:label#zeitler} 

`111100010111` {=ch:111100010111 .ch:Set ch:binary}=`0o7427` {ch:octal} - [2033] {ch:chroma/stabilityIndex ^^xsd:integer}. **Tholyllic** {label}. Also known as *XOKian* {ch:label#dozenal} *Eparyllic* {ch:label#zeitler} 

`111101000111` {=ch:111101000111 .ch:Set ch:binary}=`0o7507` {ch:octal} - [2034] {ch:chroma/stabilityIndex ^^xsd:integer}. **Gydyllic** {label}. Also known as *WODian* {ch:label#dozenal} *Katyryllic* {ch:label#zeitler} 

`111110001011` {=ch:111110001011 .ch:Set ch:binary}=`0o7613` {ch:octal} - [2035] {ch:chroma/stabilityIndex ^^xsd:integer}. **Bonyllic** {label}. Also known as *VASian* {ch:label#dozenal} *Dynyllic* {ch:label#zeitler} 

`111110100011` {=ch:111110100011 .ch:Set ch:binary}=`0o7643` {ch:octal} - [2036] {ch:chroma/stabilityIndex ^^xsd:integer}. **Thynyllic** {label}. Also known as *TUNian* {ch:label#dozenal} *Sadyllic* {ch:label#zeitler} 

`111111000101` {=ch:111111000101 .ch:Set ch:binary}=`0o7705` {ch:octal} - [2037] {ch:chroma/stabilityIndex ^^xsd:integer}. **Aerylyllic** {label}. Also known as *QEPian* {ch:label#dozenal} *Ionyllic* {ch:label#zeitler} 

`111111010001` {=ch:111111010001 .ch:Set ch:binary}=`0o7721` {ch:octal} - [2038] {ch:chroma/stabilityIndex ^^xsd:integer}. **Dacryllic** {label}. Also known as *NOWian* {ch:label#dozenal} *Stycryllic* {ch:label#zeitler} 

`111111100010` {=ch:111111100010 .ch:Set ch:binary}=`0o7742` {ch:octal} - [2039] {ch:chroma/stabilityIndex ^^xsd:integer}. **Mythyllic** {label}. Also known as *HANian* {ch:label#dozenal} 

`111111101000` {=ch:111111101000 .ch:Set ch:binary}=`0o7750` {ch:octal} - [2040] {ch:chroma/stabilityIndex ^^xsd:integer}. **Logyllic** {label}. Also known as *CITian* {ch:label#dozenal} 

`100001111111` {=ch:100001111111 .ch:Set ch:binary}=`0o4177` {ch:octal} - [2041] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic Descending** {label}. Also known as *Chromatic Octamode 1st Rotation* {ch:label#western} *APLian* {ch:label#dozenal} 

`110000111111` {=ch:110000111111 .ch:Set ch:binary}=`0o6077` {ch:octal} - [2042] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 7** {label}. Also known as *Chromatic Octamode 2nd Rotation* {ch:label#western} *ZOTian* {ch:label#dozenal} 

`111000011111` {=ch:111000011111 .ch:Set ch:binary}=`0o7037` {ch:octal} - [2043] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 6** {label}. Also known as *Chromatic Octamode 3rd Rotation* {ch:label#western} *ZEJian* {ch:label#dozenal} 

`111100001111` {=ch:111100001111 .ch:Set ch:binary}=`0o7417` {ch:octal} - [2044] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 5** {label}. Also known as *Chromatic Octamode 4th Rotation* {ch:label#western} *YONian* {ch:label#dozenal} 

`111110000111` {=ch:111110000111 .ch:Set ch:binary}=`0o7607` {ch:octal} - [2045] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 4** {label}. Also known as *Chromatic Octamode 5th Rotation* {ch:label#western} *WOTian* {ch:label#dozenal} 

`111111000011` {=ch:111111000011 .ch:Set ch:binary}=`0o7703` {ch:octal} - [2046] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 3** {label}. Also known as *Chromatic Octamode 6th Rotation* {ch:label#western} *TOTian* {ch:label#dozenal} 

`111111100001` {=ch:111111100001 .ch:Set ch:binary}=`0o7741` {ch:octal} - [2047] {ch:chroma/stabilityIndex ^^xsd:integer}. **Octatonic Chromatic 2** {label}. Also known as *Chromatic Octamode 7th Rotation* {ch:label#western} *NEJian* {ch:label#dozenal} 

`111111110000` {=ch:111111110000 .ch:Set ch:binary}=`0o7760` {ch:octal} - [2048] {ch:chroma/stabilityIndex ^^xsd:integer}. **Chromatic Octamode** {label}. Also known as *Octatonic Chromatic* {ch:label#western} *BOTian* {ch:label#dozenal} 