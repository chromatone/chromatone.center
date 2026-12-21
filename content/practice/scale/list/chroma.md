[cc] <https://chromatone.center/>
[ch] <cc:chroma/>

# Chroma Sets {=ch:Sets .sh:NodeShape label}

We collect [scales] {+ch:Set ?sh:targetClass} with a [decimal] {+#num ?sh:property sh:name}, [title] {+#label ?sh:property sh:name}, [chroma] {+#chroma ?sh:property sh:name}, [western] {+#western ?sh:property sh:name}, [dozenal] {+#dozenal ?sh:property sh:name}, [southeast_asia] {+#southeastAsia ?sh:property sh:name}, [zeitler] {+#zeitler ?sh:property sh:name}, [carnatic] {+#carnatic ?sh:property sh:name}, [chords] {+#chords ?sh:property sh:name}, [exoticism] {+#exoticism ?sh:property sh:name}, [african] {+#african ?sh:property sh:name}, [bedwell] {+#bedwell ?sh:property sh:name}, [messiaen] {+#messiaen ?sh:property sh:name}, [greek] {+#greek ?sh:property sh:name}, [chinese] {+#chinese ?sh:property sh:name}, [korean] {+#korean ?sh:property sh:name}, [japanese] {+#japanese ?sh:property sh:name}, [vietnamese] {+#vietnamese ?sh:property sh:name}, [myanmar] {+#myanmar ?sh:property sh:name}, [composer] {+#composer ?sh:property sh:name}, [thailand] {+#thailand ?sh:property sh:name}, [arabic] {+#arabic ?sh:property sh:name}, [hindustani] {+#hindustani ?sh:property sh:name}, [melakarta] {+#melakarta ?sh:property sh:name}, [ethiopian] {+#ethiopian ?sh:property sh:name}

**Number** {=#num .sh:PropertyShape label} comes from [num] {+ch:decimal ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} [integer] {+xsd:integer ?sh:datatype} value. **Label** {=#label .sh:PropertyShape label} comes from [label] {+label ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} value. **Chroma** {=#chroma .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chroma] {+ch:value ?sh:path}.

**Western Label** {=#western .sh:PropertyShape label} comes from [western label] {+ch:label#western ?sh:path}, **Dozenal Label** {=#dozenal .sh:PropertyShape label} comes from [dozenal label] {+ch:label#dozenal ?sh:path}, **Southeast Asia Label** {=#southeastAsia .sh:PropertyShape label} comes from [southeast asia label] {+ch:label#southeast_asia ?sh:path}, **Zeitler Label** {=#zeitler .sh:PropertyShape label} comes from [zeitler label] {+ch:label#zeitler ?sh:path}, **Carnatic Label** {=#carnatic .sh:PropertyShape label} comes from [carnatic label] {+ch:label#carnatic ?sh:path}, **Chords** {=#chords .sh:PropertyShape label} comes from [chords] {+ch:label#chords ?sh:path}, **Exoticism** {=#exoticism .sh:PropertyShape label} comes from [exoticism] {+ch:label#exoticism ?sh:path}, **African** {=#african .sh:PropertyShape label} comes from [african] {+ch:label#african ?sh:path}, **Bedwell** {=#bedwell .sh:PropertyShape label} comes from [bedwell] {+ch:label#bedwell ?sh:path}, **Messiaen** {=#messiaen .sh:PropertyShape label} comes from [messiaen] {+ch:label#messiaen ?sh:path}, **Greek** {=#greek .sh:PropertyShape label} comes from [greek] {+ch:label#greek ?sh:path}, **Chinese** {=#chinese .sh:PropertyShape label} comes from [chinese] {+ch:label#chinese ?sh:path}, **Korean** {=#korean .sh:PropertyShape label} comes from [korean] {+ch:label#korean ?sh:path}, **Japanese** {=#japanese .sh:PropertyShape label} comes from [japanese] {+ch:label#japanese ?sh:path}, **Vietnamese** {=#vietnamese .sh:PropertyShape label} comes from [vietnamese] {+ch:label#vietnamese ?sh:path}, **Myanmar** {=#myanmar .sh:PropertyShape label} comes from [myanmar] {+ch:label#myanmar ?sh:path}, **Composer** {=#composer .sh:PropertyShape label} comes from [composer] {+ch:label#composer ?sh:path}, **Thailand** {=#thailand .sh:PropertyShape label} comes from [thailand] {+ch:label#thailand ?sh:path}, **Arabic** {=#arabic .sh:PropertyShape label} comes from [arabic] {+ch:label#arabic ?sh:path}, **Hindustani** {=#hindustani .sh:PropertyShape label} comes from [hindustani] {+ch:label#hindustani ?sh:path}, **Melakarta** {=#melakarta .sh:PropertyShape label} comes from [melakarta] {+ch:label#melakarta ?sh:path}, **Ethiopian** {=#ethiopian .sh:PropertyShape label} comes from [ethiopian] {+ch:label#ethiopian ?sh:path}
 
## Set Class Cardinality {=ch:SetClassCardinalityShape .sh:NodeShape label}
Targets [Set] {+ch:Set ?sh:targetNode} for [inverse type count] {=#inverseTypeProp .sh:PropertyShape ?sh:property label}
Has [type] {sh:name} with exactly [2048] {sh:minCount sh:maxCount ^^xsd:integer} [inverseTypePath] {=cc:hasInstance ?sh:path} values as an inverse of [rdf:type] {+rdf:type ?sh:inversePath}.

We have [2048] pitch class collections in our list.

`100000000000` {=ch:100000000000 .ch:Set ch:value}=`2048` {ch:decimal ^^xsd:integer} -  **Unison** {label}. Also known as *Monotonic* {ch:label#western} *0ian* {ch:label#dozenal} 

`110000000000` {=ch:110000000000 .ch:Set ch:value}=`3072` {ch:decimal ^^xsd:integer} -  **Minor Second Ditone** {label}. Also known as *Semitone* {ch:label#western} *Hemitone Prime* {ch:label#western} *Duotonic Chromatic* {ch:label#western} *1ian* {ch:label#dozenal} 

`101000000000` {=ch:101000000000 .ch:Set ch:value}=`2560` {ch:decimal ^^xsd:integer} -  **Vietnamese Ditonic** {label}. Also known as *Whole Tone Ditone* {ch:label#intervals} *Karen 2 Tone* {ch:label#southeast_asia} *Kmhmu 2 Tone Type 2* {ch:label#southeast_asia} *2ian* {ch:label#dozenal} 

`111000000000` {=ch:111000000000 .ch:Set ch:value}=`3584` {ch:decimal ^^xsd:integer} -  **Tritonic Chromatic** {label}. Also known as *Chromatic Trichord* {ch:label#western} *ABOian* {ch:label#dozenal} 

`100100000000` {=ch:100100000000 .ch:Set ch:value}=`2304` {ch:decimal ^^xsd:integer} -  **Minor Third Ditone** {label}. Also known as *3ian* {ch:label#dozenal} 

`110100000000` {=ch:110100000000 .ch:Set ch:value}=`3328` {ch:decimal ^^xsd:integer} -  **Octatonic Trichord** {label}. Also known as *ANKian* {ch:label#dozenal} 

`101100000000` {=ch:101100000000 .ch:Set ch:value}=`2816` {ch:decimal ^^xsd:integer} -  **DIJian** {label}.

`111100000000` {=ch:111100000000 .ch:Set ch:value}=`3840` {ch:decimal ^^xsd:integer} -  **Tetratonic Chromatic** {label}. Also known as *TEJian* {ch:label#dozenal} 

`100010000000` {=ch:100010000000 .ch:Set ch:value}=`2176` {ch:decimal ^^xsd:integer} -  **Major Third Ditone** {label}. Also known as *4ian* {ch:label#dozenal} 

`110010000000` {=ch:110010000000 .ch:Set ch:value}=`3200` {ch:decimal ^^xsd:integer} -  **Hexatonic Trichord** {label}. Also known as *ACUian* {ch:label#dozenal} 

`101010000000` {=ch:101010000000 .ch:Set ch:value}=`2688` {ch:decimal ^^xsd:integer} -  **Wholetone Trichord** {label}. Also known as *ACLian* {ch:label#dozenal} 

`111010000000` {=ch:111010000000 .ch:Set ch:value}=`3712` {ch:decimal ^^xsd:integer} -  **APHian** {label}.

`100110000000` {=ch:100110000000 .ch:Set ch:value}=`2432` {ch:decimal ^^xsd:integer} -  **ACKian** {label}.

`110110000000` {=ch:110110000000 .ch:Set ch:value}=`3456` {ch:decimal ^^xsd:integer} -  **ADOian** {label}.

`101110000000` {=ch:101110000000 .ch:Set ch:value}=`2944` {ch:decimal ^^xsd:integer} -  **ADUian** {label}.

`111110000000` {=ch:111110000000 .ch:Set ch:value}=`3968` {ch:decimal ^^xsd:integer} -  **Pentatonic Chromatic** {label}. Also known as *AFFian* {ch:label#dozenal} 

`100001000000` {=ch:100001000000 .ch:Set ch:value}=`2112` {ch:decimal ^^xsd:integer} -  **Perfect Fourth** {label}. Also known as *MiaoYao 2 Tone* {ch:label#southeast_asia} *5ian* {ch:label#dozenal} 

`110001000000` {=ch:110001000000 .ch:Set ch:value}=`3136` {ch:decimal ^^xsd:integer} -  **Major Seventh Trichord** {label}. Also known as *ABBian* {ch:label#dozenal} 

`101001000000` {=ch:101001000000 .ch:Set ch:value}=`2624` {ch:decimal ^^xsd:integer} -  **Akha 3 Tone** {label}. Also known as *Karen 3 Tone Type 1* {ch:label#southeast_asia} *Lahuzu 3 Tone Type 2* {ch:label#southeast_asia} *AFOian* {ch:label#dozenal} *Minor Seventh Trichord* {ch:label#western} 

`111001000000` {=ch:111001000000 .ch:Set ch:value}=`3648` {ch:decimal ^^xsd:integer} -  **AFUian** {label}.

`100101000000` {=ch:100101000000 .ch:Set ch:value}=`2368` {ch:decimal ^^xsd:integer} -  **Vietnamese Tritonic** {label}. Also known as *Karen 3 Tone Type 2* {ch:label#southeast_asia} *ACHian* {ch:label#dozenal} 

`110101000000` {=ch:110101000000 .ch:Set ch:value}=`3392` {ch:decimal ^^xsd:integer} -  **ALFian** {label}.

`101101000000` {=ch:101101000000 .ch:Set ch:value}=`2880` {ch:decimal ^^xsd:integer} -  **APRian** {label}.

`111101000000` {=ch:111101000000 .ch:Set ch:value}=`3904` {ch:decimal ^^xsd:integer} -  **AGOian** {label}.

`100011000000` {=ch:100011000000 .ch:Set ch:value}=`2240` {ch:decimal ^^xsd:integer} -  **AGUian** {label}.

`110011000000` {=ch:110011000000 .ch:Set ch:value}=`3264` {ch:decimal ^^xsd:integer} -  **ARFian** {label}.

`101011000000` {=ch:101011000000 .ch:Set ch:value}=`2752` {ch:decimal ^^xsd:integer} -  **ABSian** {label}.

`111011000000` {=ch:111011000000 .ch:Set ch:value}=`3776` {ch:decimal ^^xsd:integer} -  **ASPian** {label}.

`100111000000` {=ch:100111000000 .ch:Set ch:value}=`2496` {ch:decimal ^^xsd:integer} -  **AHOian** {label}.

`110111000000` {=ch:110111000000 .ch:Set ch:value}=`3520` {ch:decimal ^^xsd:integer} -  **AHUian** {label}.

`101111000000` {=ch:101111000000 .ch:Set ch:value}=`3008` {ch:decimal ^^xsd:integer} -  **AJUian** {label}.

`111111000000` {=ch:111111000000 .ch:Set ch:value}=`4032` {ch:decimal ^^xsd:integer} -  **Hexatonic Chromatic** {label}. Also known as *ABLian* {ch:label#dozenal} 

`100000100000` {=ch:100000100000 .ch:Set ch:value}=`2080` {ch:decimal ^^xsd:integer} -  **Tritone** {label}. Also known as *Diminished Fifth* {ch:label#western} *Augmented Fourth* {ch:label#western} *6ian* {ch:label#dozenal} 

`110000100000` {=ch:110000100000 .ch:Set ch:value}=`3104` {ch:decimal ^^xsd:integer} -  **Viennese Trichord** {label}. Also known as *ABRian* {ch:label#dozenal} 

`101000100000` {=ch:101000100000 .ch:Set ch:value}=`2592` {ch:decimal ^^xsd:integer} -  **DEZian** {label}.

`111000100000` {=ch:111000100000 .ch:Set ch:value}=`3616` {ch:decimal ^^xsd:integer} -  **ALOian** {label}.

`100100100000` {=ch:100100100000 .ch:Set ch:value}=`2336` {ch:decimal ^^xsd:integer} -  **Diminished Triad** {label}. Also known as *DIMian* {ch:label#dozenal} 

`110100100000` {=ch:110100100000 .ch:Set ch:value}=`3360` {ch:decimal ^^xsd:integer} -  **ILOian** {label}.

`101100100000` {=ch:101100100000 .ch:Set ch:value}=`2848` {ch:decimal ^^xsd:integer} -  **ALVian** {label}.

`111100100000` {=ch:111100100000 .ch:Set ch:value}=`3872` {ch:decimal ^^xsd:integer} -  **APPian** {label}.

`100010100000` {=ch:100010100000 .ch:Set ch:value}=`2208` {ch:decimal ^^xsd:integer} -  **Karen 3 Tone Type 6** {label}. Also known as *DISian* {ch:label#dozenal} 

`110010100000` {=ch:110010100000 .ch:Set ch:value}=`3232` {ch:decimal ^^xsd:integer} -  **All-Interval Tetrachord 1** {label}. Also known as *AMUian* {ch:label#dozenal} 

`101010100000` {=ch:101010100000 .ch:Set ch:value}=`2720` {ch:decimal ^^xsd:integer} -  **SEGian** {label}.

`111010100000` {=ch:111010100000 .ch:Set ch:value}=`3744` {ch:decimal ^^xsd:integer} -  **ASRian** {label}.

`100110100000` {=ch:100110100000 .ch:Set ch:value}=`2464` {ch:decimal ^^xsd:integer} -  **AGGian** {label}.

`110110100000` {=ch:110110100000 .ch:Set ch:value}=`3488` {ch:decimal ^^xsd:integer} -  **ANOian** {label}.

`101110100000` {=ch:101110100000 .ch:Set ch:value}=`2976` {ch:decimal ^^xsd:integer} -  **ANUian** {label}.

`111110100000` {=ch:111110100000 .ch:Set ch:value}=`4000` {ch:decimal ^^xsd:integer} -  **ARKian** {label}.

`100001100000` {=ch:100001100000 .ch:Set ch:value}=`2144` {ch:decimal ^^xsd:integer} -  **ATHian** {label}.

`110001100000` {=ch:110001100000 .ch:Set ch:value}=`3168` {ch:decimal ^^xsd:integer} -  **IPRian** {label}.

`101001100000` {=ch:101001100000 .ch:Set ch:value}=`2656` {ch:decimal ^^xsd:integer} -  **All-Interval Tetrachord 3** {label}. Also known as *APOian* {ch:label#dozenal} 

`111001100000` {=ch:111001100000 .ch:Set ch:value}=`3680` {ch:decimal ^^xsd:integer} -  **APUian** {label}.

`100101100000` {=ch:100101100000 .ch:Set ch:value}=`2400` {ch:decimal ^^xsd:integer} -  **EDWian** {label}.

`110101100000` {=ch:110101100000 .ch:Set ch:value}=`3424` {ch:decimal ^^xsd:integer} -  **ANSian** {label}.

`101101100000` {=ch:101101100000 .ch:Set ch:value}=`2912` {ch:decimal ^^xsd:integer} -  **AMSian** {label}.

`111101100000` {=ch:111101100000 .ch:Set ch:value}=`3936` {ch:decimal ^^xsd:integer} -  **AROian** {label}.

`100011100000` {=ch:100011100000 .ch:Set ch:value}=`2272` {ch:decimal ^^xsd:integer} -  **ARUian** {label}.

`110011100000` {=ch:110011100000 .ch:Set ch:value}=`3296` {ch:decimal ^^xsd:integer} -  **ASHian** {label}.

`101011100000` {=ch:101011100000 .ch:Set ch:value}=`2784` {ch:decimal ^^xsd:integer} -  **ANBian** {label}.

`111011100000` {=ch:111011100000 .ch:Set ch:value}=`3808` {ch:decimal ^^xsd:integer} -  **SMOian** {label}.

`100111100000` {=ch:100111100000 .ch:Set ch:value}=`2528` {ch:decimal ^^xsd:integer} -  **ASOian** {label}.

`110111100000` {=ch:110111100000 .ch:Set ch:value}=`3552` {ch:decimal ^^xsd:integer} -  **ASUian** {label}.

`101111100000` {=ch:101111100000 .ch:Set ch:value}=`3040` {ch:decimal ^^xsd:integer} -  **ATWian** {label}.

`111111100000` {=ch:111111100000 .ch:Set ch:value}=`4064` {ch:decimal ^^xsd:integer} -  **Heptatonic Chromatic** {label}. Also known as *Alt-minimus* {ch:label#bedwell} *TIZian* {ch:label#dozenal} 

`100000010000` {=ch:100000010000 .ch:Set ch:value}=`2064` {ch:decimal ^^xsd:integer} -  **Niagari Ditonic** {label}. Also known as *Kmhmu 2 Tone Type 1* {ch:label#southeast_asia} *7ian* {ch:label#dozenal} 

`110000010000` {=ch:110000010000 .ch:Set ch:value}=`3088` {ch:decimal ^^xsd:integer} -  **ATOian** {label}.

`101000010000` {=ch:101000010000 .ch:Set ch:value}=`2576` {ch:decimal ^^xsd:integer} -  **Suspended Second Triad** {label}. Also known as *Kmhmu 3 Tone Type 1* {ch:label#southeast_asia} *REPian* {ch:label#dozenal} 

`111000010000` {=ch:111000010000 .ch:Set ch:value}=`3600` {ch:decimal ^^xsd:integer} -  **ATTian** {label}.

`100100010000` {=ch:100100010000 .ch:Set ch:value}=`2320` {ch:decimal ^^xsd:integer} -  **Minor Triad** {label}. Also known as *Peruvian Tritonic 2* {ch:label#exoticisms} *MINian* {ch:label#dozenal} 

`110100010000` {=ch:110100010000 .ch:Set ch:value}=`3344` {ch:decimal ^^xsd:integer} -  **All-Interval Tetrachord 2** {label}. Also known as *AYOian* {ch:label#dozenal} 

`101100010000` {=ch:101100010000 .ch:Set ch:value}=`2832` {ch:decimal ^^xsd:integer} -  **BABian** {label}.

`111100010000` {=ch:111100010000 .ch:Set ch:value}=`3856` {ch:decimal ^^xsd:integer} -  **BACian** {label}.

`100010010000` {=ch:100010010000 .ch:Set ch:value}=`2192` {ch:decimal ^^xsd:integer} -  **Major Triad** {label}. Also known as *Raga Malasri* {ch:label#carnatic} *Peruvian Tritonic 1* {ch:label#exoticisms} *Kmhmu 3 Tone Type 2* {ch:label#southeast_asia} *MAJian* {ch:label#dozenal} 

`110010010000` {=ch:110010010000 .ch:Set ch:value}=`3216` {ch:decimal ^^xsd:integer} -  **BAFian** {label}.

`101010010000` {=ch:101010010000 .ch:Set ch:value}=`2704` {ch:decimal ^^xsd:integer} -  **Eskimo Tetratonic** {label}. Also known as *Lahuzu 4 Tone Type 2* {ch:label#southeast_asia} *BEJian* {ch:label#dozenal} 

`111010010000` {=ch:111010010000 .ch:Set ch:value}=`3728` {ch:decimal ^^xsd:integer} -  **BAHian** {label}.

`100110010000` {=ch:100110010000 .ch:Set ch:value}=`2448` {ch:decimal ^^xsd:integer} -  **BAJian** {label}.

`110110010000` {=ch:110110010000 .ch:Set ch:value}=`3472` {ch:decimal ^^xsd:integer} -  **BAKian** {label}.

`101110010000` {=ch:101110010000 .ch:Set ch:value}=`2960` {ch:decimal ^^xsd:integer} -  **BALian** {label}.

`111110010000` {=ch:111110010000 .ch:Set ch:value}=`3984` {ch:decimal ^^xsd:integer} -  **BAMian** {label}.

`100001010000` {=ch:100001010000 .ch:Set ch:value}=`2128` {ch:decimal ^^xsd:integer} -  **Suspended Fourth Triad** {label}. Also known as *Raga Sarvasri* {ch:label#carnatic} *Warao Tritonic* {ch:label#exoticisms} *SUSian* {ch:label#dozenal} 

`110001010000` {=ch:110001010000 .ch:Set ch:value}=`3152` {ch:decimal ^^xsd:integer} -  **BAPian** {label}.

`101001010000` {=ch:101001010000 .ch:Set ch:value}=`2640` {ch:decimal ^^xsd:integer} -  **Genus Primum** {label}. Also known as *Karen 4 Tone Type 2* {ch:label#southeast_asia} *MiaoYao 4 Tone Type 1* {ch:label#southeast_asia} *BAQian* {ch:label#dozenal} 

`111001010000` {=ch:111001010000 .ch:Set ch:value}=`3664` {ch:decimal ^^xsd:integer} -  **BARian** {label}.

`100101010000` {=ch:100101010000 .ch:Set ch:value}=`2384` {ch:decimal ^^xsd:integer} -  **Vietnamese Tetratonic** {label}. Also known as *Akha 4 Tone Type 1* {ch:label#southeast_asia} *Lahuzu 4 Tone Type 6* {ch:label#southeast_asia} *BASian* {ch:label#dozenal} 

`110101010000` {=ch:110101010000 .ch:Set ch:value}=`3408` {ch:decimal ^^xsd:integer} -  **PRUian** {label}.

`101101010000` {=ch:101101010000 .ch:Set ch:value}=`2896` {ch:decimal ^^xsd:integer} -  **Raga Purnalalita** {label}. Also known as *Chad Gadyo* {ch:label#jewish} *Ghana Pentatonic 1* {ch:label#african} *Nando-kyemyonjo* {ch:label#korean} *BAVian* {ch:label#dozenal} 

`111101010000` {=ch:111101010000 .ch:Set ch:value}=`3920` {ch:decimal ^^xsd:integer} -  **BEWian** {label}.

`100011010000` {=ch:100011010000 .ch:Set ch:value}=`2256` {ch:decimal ^^xsd:integer} -  **BEXian** {label}.

`110011010000` {=ch:110011010000 .ch:Set ch:value}=`3280` {ch:decimal ^^xsd:integer} -  **BEYian** {label}.

`101011010000` {=ch:101011010000 .ch:Set ch:value}=`2768` {ch:decimal ^^xsd:integer} -  **Raga Budhamanohari** {label}. Also known as *Khmer Pentatonic seldom* {ch:label#southeast_asia} *BEZian* {ch:label#dozenal} 

`111011010000` {=ch:111011010000 .ch:Set ch:value}=`3792` {ch:decimal ^^xsd:integer} -  **BEBian** {label}.

`100111010000` {=ch:100111010000 .ch:Set ch:value}=`2512` {ch:decimal ^^xsd:integer} -  **BECian** {label}.

`110111010000` {=ch:110111010000 .ch:Set ch:value}=`3536` {ch:decimal ^^xsd:integer} -  **BEDian** {label}.

`101111010000` {=ch:101111010000 .ch:Set ch:value}=`3024` {ch:decimal ^^xsd:integer} -  **BEFian** {label}.

`111111010000` {=ch:111111010000 .ch:Set ch:value}=`4048` {ch:decimal ^^xsd:integer} -  **Ultra-Alt 67** {label}. Also known as *BEGian* {ch:label#dozenal} 

`100000110000` {=ch:100000110000 .ch:Set ch:value}=`2096` {ch:decimal ^^xsd:integer} -  **Raga Ongkari** {label}. Also known as *BEHian* {ch:label#dozenal} 

`110000110000` {=ch:110000110000 .ch:Set ch:value}=`3120` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 5 Truncation 1** {label}. Also known as *Messiaen 5th Mode Truncated* {ch:label#messiaen} *BAGian* {ch:label#dozenal} *Z-cell* {ch:label#composer} 

`101000110000` {=ch:101000110000 .ch:Set ch:value}=`2608` {ch:decimal ^^xsd:integer} -  **BEKian** {label}.

`111000110000` {=ch:111000110000 .ch:Set ch:value}=`3632` {ch:decimal ^^xsd:integer} -  **Raga Nabhomani** {label}. Also known as *BELian* {ch:label#dozenal} 

`100100110000` {=ch:100100110000 .ch:Set ch:value}=`2352` {ch:decimal ^^xsd:integer} -  **BEMian** {label}.

`110100110000` {=ch:110100110000 .ch:Set ch:value}=`3376` {ch:decimal ^^xsd:integer} -  **MiaoYao 5 Tone Type 3** {label}. Also known as *ICHian* {ch:label#dozenal} 

`101100110000` {=ch:101100110000 .ch:Set ch:value}=`2864` {ch:decimal ^^xsd:integer} -  **BEPian** {label}.

`111100110000` {=ch:111100110000 .ch:Set ch:value}=`3888` {ch:decimal ^^xsd:integer} -  **BEQian** {label}.

`100010110000` {=ch:100010110000 .ch:Set ch:value}=`2224` {ch:decimal ^^xsd:integer} -  **All-Interval Tetrachord 4** {label}. Also known as *BIRian* {ch:label#dozenal} 

`110010110000` {=ch:110010110000 .ch:Set ch:value}=`3248` {ch:decimal ^^xsd:integer} -  **BISian** {label}.

`101010110000` {=ch:101010110000 .ch:Set ch:value}=`2736` {ch:decimal ^^xsd:integer} -  **BITian** {label}.

`111010110000` {=ch:111010110000 .ch:Set ch:value}=`3760` {ch:decimal ^^xsd:integer} -  **BIVian** {label}.

`100110110000` {=ch:100110110000 .ch:Set ch:value}=`2480` {ch:decimal ^^xsd:integer} -  **BIWian** {label}.

`110110110000` {=ch:110110110000 .ch:Set ch:value}=`3504` {ch:decimal ^^xsd:integer} -  **Istrian** {label}. Also known as *BIXian* {ch:label#dozenal} 

`101110110000` {=ch:101110110000 .ch:Set ch:value}=`2992` {ch:decimal ^^xsd:integer} -  **BIYian** {label}.

`111110110000` {=ch:111110110000 .ch:Set ch:value}=`4016` {ch:decimal ^^xsd:integer} -  **Ultra-Alt 7** {label}. Also known as *BIZian* {ch:label#dozenal} 

`100001110000` {=ch:100001110000 .ch:Set ch:value}=`2160` {ch:decimal ^^xsd:integer} -  **BIBian** {label}.

`110001110000` {=ch:110001110000 .ch:Set ch:value}=`3184` {ch:decimal ^^xsd:integer} -  **BICian** {label}.

`101001110000` {=ch:101001110000 .ch:Set ch:value}=`2672` {ch:decimal ^^xsd:integer} -  **BIDian** {label}.

`111001110000` {=ch:111001110000 .ch:Set ch:value}=`3696` {ch:decimal ^^xsd:integer} -  **BIFian** {label}.

`100101110000` {=ch:100101110000 .ch:Set ch:value}=`2416` {ch:decimal ^^xsd:integer} -  **BIGian** {label}.

`110101110000` {=ch:110101110000 .ch:Set ch:value}=`3440` {ch:decimal ^^xsd:integer} -  **BIHian** {label}.

`101101110000` {=ch:101101110000 .ch:Set ch:value}=`2928` {ch:decimal ^^xsd:integer} -  **BIJian** {label}.

`111101110000` {=ch:111101110000 .ch:Set ch:value}=`3952` {ch:decimal ^^xsd:integer} -  **Infra-Alt 67** {label}. Also known as *BIKian* {ch:label#dozenal} 

`100011110000` {=ch:100011110000 .ch:Set ch:value}=`2288` {ch:decimal ^^xsd:integer} -  **BILian** {label}.

`110011110000` {=ch:110011110000 .ch:Set ch:value}=`3312` {ch:decimal ^^xsd:integer} -  **BOMian** {label}.

`101011110000` {=ch:101011110000 .ch:Set ch:value}=`2800` {ch:decimal ^^xsd:integer} -  **Raga Dipak** {label}. Also known as *BONian* {ch:label#dozenal} 

`111011110000` {=ch:111011110000 .ch:Set ch:value}=`3824` {ch:decimal ^^xsd:integer} -  **Infra-Alt 647** {label}. Also known as *BOPian* {ch:label#dozenal} 

`100111110000` {=ch:100111110000 .ch:Set ch:value}=`2544` {ch:decimal ^^xsd:integer} -  **BOQian** {label}.

`110111110000` {=ch:110111110000 .ch:Set ch:value}=`3568` {ch:decimal ^^xsd:integer} -  **Alt 567** {label}. Also known as *BORian* {ch:label#dozenal} 

`101111110000` {=ch:101111110000 .ch:Set ch:value}=`3056` {ch:decimal ^^xsd:integer} -  **Alt 2567** {label}. Also known as *BOSian* {ch:label#dozenal} 

`111111110000` {=ch:111111110000 .ch:Set ch:value}=`4080` {ch:decimal ^^xsd:integer} -  **Chromatic Octamode** {label}. Also known as *Octatonic Chromatic* {ch:label#western} *BOTian* {ch:label#dozenal} 

`100000001000` {=ch:100000001000 .ch:Set ch:value}=`2056` {ch:decimal ^^xsd:integer} -  **Minor Sixth Ditone** {label}. Also known as *8ian* {ch:label#dozenal} 

`110000001000` {=ch:110000001000 .ch:Set ch:value}=`3080` {ch:decimal ^^xsd:integer} -  **GIJian** {label}.

`101000001000` {=ch:101000001000 .ch:Set ch:value}=`2568` {ch:decimal ^^xsd:integer} -  **BOZian** {label}.

`111000001000` {=ch:111000001000 .ch:Set ch:value}=`3592` {ch:decimal ^^xsd:integer} -  **UDWian** {label}.

`100100001000` {=ch:100100001000 .ch:Set ch:value}=`2312` {ch:decimal ^^xsd:integer} -  **BOXian** {label}.

`110100001000` {=ch:110100001000 .ch:Set ch:value}=`3336` {ch:decimal ^^xsd:integer} -  **BOBian** {label}.

`101100001000` {=ch:101100001000 .ch:Set ch:value}=`2824` {ch:decimal ^^xsd:integer} -  **BOCian** {label}.

`111100001000` {=ch:111100001000 .ch:Set ch:value}=`3848` {ch:decimal ^^xsd:integer} -  **BODian** {label}.

`100010001000` {=ch:100010001000 .ch:Set ch:value}=`2184` {ch:decimal ^^xsd:integer} -  **Augmented Triad** {label}. Also known as *Minoric* {ch:label#zeitler} *AUGian* {ch:label#dozenal} 

`110010001000` {=ch:110010001000 .ch:Set ch:value}=`3208` {ch:decimal ^^xsd:integer} -  **Dalic** {label}. Also known as *HUZian* {ch:label#dozenal} 

`101010001000` {=ch:101010001000 .ch:Set ch:value}=`2696` {ch:decimal ^^xsd:integer} -  **Mixolyric** {label}. Also known as *BUHian* {ch:label#dozenal} 

`111010001000` {=ch:111010001000 .ch:Set ch:value}=`3720` {ch:decimal ^^xsd:integer} -  **Poditonic** {label}. Also known as *BUJian* {ch:label#dozenal} 

`100110001000` {=ch:100110001000 .ch:Set ch:value}=`2440` {ch:decimal ^^xsd:integer} -  **Lanic** {label}. Also known as *BUKian* {ch:label#dozenal} 

`110110001000` {=ch:110110001000 .ch:Set ch:value}=`3464` {ch:decimal ^^xsd:integer} -  **Aerylitonic** {label}. Also known as *BULian* {ch:label#dozenal} 

`101110001000` {=ch:101110001000 .ch:Set ch:value}=`2952` {ch:decimal ^^xsd:integer} -  **Zaritonic** {label}. Also known as *BUMian* {ch:label#dozenal} 

`111110001000` {=ch:111110001000 .ch:Set ch:value}=`3976` {ch:decimal ^^xsd:integer} -  **Gynimic** {label}. Also known as *BUNian* {ch:label#dozenal} 

`100001001000` {=ch:100001001000 .ch:Set ch:value}=`2120` {ch:decimal ^^xsd:integer} -  **Karen 3 Tone Type 3** {label}. Also known as *Karen 5 Tone Type 3* {ch:label#southeast_asia} *VALian* {ch:label#dozenal} 

`110001001000` {=ch:110001001000 .ch:Set ch:value}=`3144` {ch:decimal ^^xsd:integer} -  **Raga Lavangi** {label}. Also known as *Gowleeswari* {ch:label#carnatic} *Aerathic* {ch:label#zeitler} *MUZian* {ch:label#dozenal} 

`101001001000` {=ch:101001001000 .ch:Set ch:value}=`2632` {ch:decimal ^^xsd:integer} -  **Raga Haripriya** {label}. Also known as *Zoptic* {ch:label#zeitler} *BURian* {ch:label#dozenal} 

`111001001000` {=ch:111001001000 .ch:Set ch:value}=`3656` {ch:decimal ^^xsd:integer} -  **Gyritonic** {label}. Also known as *BUSian* {ch:label#dozenal} 

`100101001000` {=ch:100101001000 .ch:Set ch:value}=`2376` {ch:decimal ^^xsd:integer} -  **Karen 4 Tone Type 3** {label}. Also known as *Mynic* {ch:label#zeitler} *ARTian* {ch:label#dozenal} 

`110101001000` {=ch:110101001000 .ch:Set ch:value}=`3400` {ch:decimal ^^xsd:integer} -  **Raga Chitthakarshini** {label}. Also known as *Phratonic* {ch:label#zeitler} *BUVian* {ch:label#dozenal} 

`101101001000` {=ch:101101001000 .ch:Set ch:value}=`2888` {ch:decimal ^^xsd:integer} -  **Raga Audav Tukhari** {label}. Also known as *Zythitonic* {ch:label#zeitler} *BUWian* {ch:label#dozenal} 

`111101001000` {=ch:111101001000 .ch:Set ch:value}=`3912` {ch:decimal ^^xsd:integer} -  **Golimic** {label}. Also known as *BUXian* {ch:label#dozenal} 

`100011001000` {=ch:100011001000 .ch:Set ch:value}=`2248` {ch:decimal ^^xsd:integer} -  **Gonic** {label}. Also known as *BUYian* {ch:label#dozenal} 

`110011001000` {=ch:110011001000 .ch:Set ch:value}=`3272` {ch:decimal ^^xsd:integer} -  **Raga Megharanjani** {label}. Also known as *Syrian Pentatonic* {ch:label#exoticisms} *Phrolitonic* {ch:label#zeitler} *BUZian* {ch:label#dozenal} 

`101011001000` {=ch:101011001000 .ch:Set ch:value}=`2760` {ch:decimal ^^xsd:integer} -  **Palitonic** {label}. Also known as *BUBian* {ch:label#dozenal} 

`111011001000` {=ch:111011001000 .ch:Set ch:value}=`3784` {ch:decimal ^^xsd:integer} -  **Stagimic** {label}. Also known as *CABian* {ch:label#dozenal} 

`100111001000` {=ch:100111001000 .ch:Set ch:value}=`2504` {ch:decimal ^^xsd:integer} -  **Goritonic** {label}. Also known as *CACian* {ch:label#dozenal} 

`110111001000` {=ch:110111001000 .ch:Set ch:value}=`3528` {ch:decimal ^^xsd:integer} -  **Stodimic** {label}. Also known as *CADian* {ch:label#dozenal} 

`101111001000` {=ch:101111001000 .ch:Set ch:value}=`3016` {ch:decimal ^^xsd:integer} -  **Korimic** {label}. Also known as *CAFian* {ch:label#dozenal} 

`111111001000` {=ch:111111001000 .ch:Set ch:value}=`4040` {ch:decimal ^^xsd:integer} -  **Ultra-Alt 6** {label}. Also known as *Epodian* {ch:label#zeitler} *CAGian* {ch:label#dozenal} 

`100000101000` {=ch:100000101000 .ch:Set ch:value}=`2088` {ch:decimal ^^xsd:integer} -  **CAHian** {label}.

`110000101000` {=ch:110000101000 .ch:Set ch:value}=`3112` {ch:decimal ^^xsd:integer} -  **CAJian** {label}.

`101000101000` {=ch:101000101000 .ch:Set ch:value}=`2600` {ch:decimal ^^xsd:integer} -  **Messiaen Truncated Mode 6** {label}. Also known as *T6 Prime Mode* {ch:label#messiaen} *Messiaen 6th Mode Truncated* {ch:label#messiaen} *Dadic* {ch:label#zeitler} *CARian* {ch:label#dozenal} 

`111000101000` {=ch:111000101000 .ch:Set ch:value}=`3624` {ch:decimal ^^xsd:integer} -  **Syptitonic** {label}. Also known as *CALian* {ch:label#dozenal} 

`100100101000` {=ch:100100101000 .ch:Set ch:value}=`2344` {ch:decimal ^^xsd:integer} -  **Lonic** {label}. Also known as *CAMian* {ch:label#dozenal} 

`110100101000` {=ch:110100101000 .ch:Set ch:value}=`3368` {ch:decimal ^^xsd:integer} -  **Raga Chhaya Todi** {label}. Also known as *Locrian Pentatonic 1* {ch:label#western} *Hsikci* {ch:label#myanmar} *Byptitonic* {ch:label#zeitler} *CANian* {ch:label#dozenal} 

`101100101000` {=ch:101100101000 .ch:Set ch:value}=`2856` {ch:decimal ^^xsd:integer} -  **Bogitonic** {label}. Also known as *CAPian* {ch:label#dozenal} 

`111100101000` {=ch:111100101000 .ch:Set ch:value}=`3880` {ch:decimal ^^xsd:integer} -  **Zanimic** {label}. Also known as *CAQian* {ch:label#dozenal} 

`100010101000` {=ch:100010101000 .ch:Set ch:value}=`2216` {ch:decimal ^^xsd:integer} -  **Kmhmu 4 Tone Type 2** {label}. Also known as *Than you Chaukpauk Hninloun* {ch:label#myanmar} *Koptic* {ch:label#zeitler} *CAKian* {ch:label#dozenal} 

`110010101000` {=ch:110010101000 .ch:Set ch:value}=`3240` {ch:decimal ^^xsd:integer} -  **Zaptitonic** {label}. Also known as *CASian* {ch:label#dozenal} 

`101010101000` {=ch:101010101000 .ch:Set ch:value}=`2728` {ch:decimal ^^xsd:integer} -  **Bothitonic** {label}. Also known as *FROian* {ch:label#dozenal} 

`111010101000` {=ch:111010101000 .ch:Set ch:value}=`3752` {ch:decimal ^^xsd:integer} -  **Ionorimic** {label}. Also known as *CAVian* {ch:label#dozenal} 

`100110101000` {=ch:100110101000 .ch:Set ch:value}=`2472` {ch:decimal ^^xsd:integer} -  **Gylitonic** {label}. Also known as *CEWian* {ch:label#dozenal} 

`110110101000` {=ch:110110101000 .ch:Set ch:value}=`3496` {ch:decimal ^^xsd:integer} -  **Barimic** {label}. Also known as *CEXian* {ch:label#dozenal} 

`101110101000` {=ch:101110101000 .ch:Set ch:value}=`2984` {ch:decimal ^^xsd:integer} -  **Borimic** {label}. Also known as *CEYian* {ch:label#dozenal} 

`111110101000` {=ch:111110101000 .ch:Set ch:value}=`4008` {ch:decimal ^^xsd:integer} -  **Infra-Alt 567** {label}. Also known as *Epanian* {ch:label#zeitler} *CEZian* {ch:label#dozenal} 

`100001101000` {=ch:100001101000 .ch:Set ch:value}=`2152` {ch:decimal ^^xsd:integer} -  **CEBian** {label}.

`110001101000` {=ch:110001101000 .ch:Set ch:value}=`3176` {ch:decimal ^^xsd:integer} -  **African Pentatonic 4** {label}. Also known as *Aeoloritonic* {ch:label#zeitler} *CECian* {ch:label#dozenal} 

`101001101000` {=ch:101001101000 .ch:Set ch:value}=`2664` {ch:decimal ^^xsd:integer} -  **Banitonic** {label}. Also known as *CEDian* {ch:label#dozenal} 

`111001101000` {=ch:111001101000 .ch:Set ch:value}=`3688` {ch:decimal ^^xsd:integer} -  **Bothimic** {label}. Also known as *CEFian* {ch:label#dozenal} 

`100101101000` {=ch:100101101000 .ch:Set ch:value}=`2408` {ch:decimal ^^xsd:integer} -  **Bocritonic** {label}. Also known as *CEGian* {ch:label#dozenal} 

`110101101000` {=ch:110101101000 .ch:Set ch:value}=`3432` {ch:decimal ^^xsd:integer} -  **Soptimic** {label}. Also known as *CEHian* {ch:label#dozenal} 

`101101101000` {=ch:101101101000 .ch:Set ch:value}=`2920` {ch:decimal ^^xsd:integer} -  **Marimic** {label}. Also known as *CEJian* {ch:label#dozenal} 

`111101101000` {=ch:111101101000 .ch:Set ch:value}=`3944` {ch:decimal ^^xsd:integer} -  **Infra-Alt 67** {label}. Also known as *Aerodian* {ch:label#zeitler} *CEKian* {ch:label#dozenal} 

`100011101000` {=ch:100011101000 .ch:Set ch:value}=`2280` {ch:decimal ^^xsd:integer} -  **Laditonic** {label}. Also known as *CELian* {ch:label#dozenal} 

`110011101000` {=ch:110011101000 .ch:Set ch:value}=`3304` {ch:decimal ^^xsd:integer} -  **Rythimic** {label}. Also known as *CEMian* {ch:label#dozenal} 

`101011101000` {=ch:101011101000 .ch:Set ch:value}=`2792` {ch:decimal ^^xsd:integer} -  **Epagimic** {label}. Also known as *INKian* {ch:label#dozenal} 

`111011101000` {=ch:111011101000 .ch:Set ch:value}=`3816` {ch:decimal ^^xsd:integer} -  **Infra-Alt 674** {label}. Also known as *Sodian* {ch:label#zeitler} *CEPian* {ch:label#dozenal} 

`100111101000` {=ch:100111101000 .ch:Set ch:value}=`2536` {ch:decimal ^^xsd:integer} -  **Kathimic** {label}. Also known as *CEQian* {ch:label#dozenal} 

`110111101000` {=ch:110111101000 .ch:Set ch:value}=`3560` {ch:decimal ^^xsd:integer} -  **Alt 567** {label}. Also known as *Aeragian* {ch:label#zeitler} *CIRian* {ch:label#dozenal} 

`101111101000` {=ch:101111101000 .ch:Set ch:value}=`3048` {ch:decimal ^^xsd:integer} -  **Alt 2567** {label}. Also known as *Kogian* {ch:label#zeitler} *CISian* {ch:label#dozenal} 

`111111101000` {=ch:111111101000 .ch:Set ch:value}=`4072` {ch:decimal ^^xsd:integer} -  **Logyllic** {label}. Also known as *CITian* {ch:label#dozenal} 

`100000011000` {=ch:100000011000 .ch:Set ch:value}=`2072` {ch:decimal ^^xsd:integer} -  **CIVian** {label}.

`110000011000` {=ch:110000011000 .ch:Set ch:value}=`3096` {ch:decimal ^^xsd:integer} -  **CIWian** {label}.

`101000011000` {=ch:101000011000 .ch:Set ch:value}=`2584` {ch:decimal ^^xsd:integer} -  **CIXian** {label}.

`111000011000` {=ch:111000011000 .ch:Set ch:value}=`3608` {ch:decimal ^^xsd:integer} -  **CIYian** {label}.

`100100011000` {=ch:100100011000 .ch:Set ch:value}=`2328` {ch:decimal ^^xsd:integer} -  **Lothic** {label}. Also known as *CIZian* {ch:label#dozenal} 

`110100011000` {=ch:110100011000 .ch:Set ch:value}=`3352` {ch:decimal ^^xsd:integer} -  **Phrygian Pentatonic** {label}. Also known as *African Pentatonic 1* {ch:label#western} *South-East Asian* {ch:label#exoticisms} *Balinese* {ch:label#exoticisms} *Balinese Pelog* {ch:label#indonesian} *Madenda Modern* {ch:label#african} *Raga Bhupalam* {ch:label#carnatic} *Bibhas* {ch:label#carnatic} *Bhupala Todi* {ch:label#hindustani} *Tezeta Minor* {ch:label#ethiopian} *Dalitonic* {ch:label#zeitler} *CIBian* {ch:label#dozenal} 

`101100011000` {=ch:101100011000 .ch:Set ch:value}=`2840` {ch:decimal ^^xsd:integer} -  **Aeolian Pentatonic** {label}. Also known as *Hirajōshi* {ch:label#japanese} *Kata-kumoi* {ch:label#japanese} *Yona Nuki Minor* {ch:label#japanese} *Katakumoi* {ch:label#japanese} *Tizita Minor* {ch:label#ethiopian} *Half Tizita* {ch:label#ethiopian} *Epogitonic* {ch:label#zeitler} *CICian* {ch:label#dozenal} 

`111100011000` {=ch:111100011000 .ch:Set ch:value}=`3864` {ch:decimal ^^xsd:integer} -  **Zynimic** {label}. Also known as *CIDian* {ch:label#dozenal} 

`100010011000` {=ch:100010011000 .ch:Set ch:value}=`2200` {ch:decimal ^^xsd:integer} -  **Epogic** {label}. Also known as *CIFian* {ch:label#dozenal} 

`110010011000` {=ch:110010011000 .ch:Set ch:value}=`3224` {ch:decimal ^^xsd:integer} -  **Raga Reva** {label}. Also known as *Revagupti* {ch:label#carnatic} *Vibhas (Bhairava)* {ch:label#carnatic} *Ramkali* {ch:label#hindustani} *Daptitonic* {ch:label#zeitler} *CIGian* {ch:label#dozenal} 

`101010011000` {=ch:101010011000 .ch:Set ch:value}=`2712` {ch:decimal ^^xsd:integer} -  **Raga Bhupeshwari** {label}. Also known as *Janasammodini* {ch:label#carnatic} *Danitonic* {ch:label#zeitler} *CIHian* {ch:label#dozenal} 

`111010011000` {=ch:111010011000 .ch:Set ch:value}=`3736` {ch:decimal ^^xsd:integer} -  **All-Trichord Hexachord** {label}. Also known as *Zylimic* {ch:label#zeitler} *CIJian* {ch:label#dozenal} 

`100110011000` {=ch:100110011000 .ch:Set ch:value}=`2456` {ch:decimal ^^xsd:integer} -  **Laritonic** {label}. Also known as *CIKian* {ch:label#dozenal} 

`110110011000` {=ch:110110011000 .ch:Set ch:value}=`3480` {ch:decimal ^^xsd:integer} -  **Lygimic** {label}. Also known as *CILian* {ch:label#dozenal} 

`101110011000` {=ch:101110011000 .ch:Set ch:value}=`2968` {ch:decimal ^^xsd:integer} -  **Ganimic** {label}. Also known as *COMian* {ch:label#dozenal} 

`111110011000` {=ch:111110011000 .ch:Set ch:value}=`3992` {ch:decimal ^^xsd:integer} -  **Infra-Alt 57** {label}. Also known as *Aeoladian* {ch:label#zeitler} *CONian* {ch:label#dozenal} 

`100001011000` {=ch:100001011000 .ch:Set ch:value}=`2136` {ch:decimal ^^xsd:integer} -  **COPian** {label}.

`110001011000` {=ch:110001011000 .ch:Set ch:value}=`3160` {ch:decimal ^^xsd:integer} -  **Hon-kumoi-joshi** {label}. Also known as *Sakura* {ch:label#japanese} *Akebono II* {ch:label#japanese} *Akebono 2* {ch:label#japanese} *Miyako-Bushi* {ch:label#japanese} *Olympos Enharmonic* {ch:label#greek} *Raga Salanganata* {ch:label#carnatic} *Saveri* {ch:label#carnatic} *Gunakri* {ch:label#carnatic} *Gunakali* {ch:label#carnatic} *Latantapriya* {ch:label#carnatic} *Ambassel* {ch:label#ethiopian} *Japanese (a)* {ch:label#exoticisms} *Ionacritonic* {ch:label#zeitler} *COQian* {ch:label#dozenal} 

`101001011000` {=ch:101001011000 .ch:Set ch:value}=`2648` {ch:decimal ^^xsd:integer} -  **Han-kumoi** {label}. Also known as *Han Kumoijôshi* {ch:label#japanese} *Raga Shobhavari* {ch:label#carnatic} *Sutradhari* {ch:label#carnatic} *Japanese (b)* {ch:label#exoticisms} *Ionitonic* {ch:label#zeitler} *CORian* {ch:label#dozenal} 

`111001011000` {=ch:111001011000 .ch:Set ch:value}=`3672` {ch:decimal ^^xsd:integer} -  **Sogimic** {label}. Also known as *COSian* {ch:label#dozenal} 

`100101011000` {=ch:100101011000 .ch:Set ch:value}=`2392` {ch:decimal ^^xsd:integer} -  **Raga Kokil Pancham** {label}. Also known as *Daditonic* {ch:label#zeitler} *COTian* {ch:label#dozenal} 

`110101011000` {=ch:110101011000 .ch:Set ch:value}=`3416` {ch:decimal ^^xsd:integer} -  **Raga Suddha Simantini** {label}. Also known as *Zothimic* {ch:label#zeitler} *COVian* {ch:label#dozenal} 

`101101011000` {=ch:101101011000 .ch:Set ch:value}=`2904` {ch:decimal ^^xsd:integer} -  **Koptimic** {label}. Also known as *SKOian* {ch:label#dozenal} 

`111101011000` {=ch:111101011000 .ch:Set ch:value}=`3928` {ch:decimal ^^xsd:integer} -  **Infra-Alt 7** {label}. Also known as *Epyrian* {ch:label#zeitler} *COXian* {ch:label#dozenal} 

`100011011000` {=ch:100011011000 .ch:Set ch:value}=`2264` {ch:decimal ^^xsd:integer} -  **Raga Zilaf** {label}. Also known as *Poritonic* {ch:label#zeitler} *COYian* {ch:label#dozenal} 

`110011011000` {=ch:110011011000 .ch:Set ch:value}=`3288` {ch:decimal ^^xsd:integer} -  **Raga Purna Pancama** {label}. Also known as *Malahari* {ch:label#carnatic} *Geyahejjajji* {ch:label#carnatic} *Kannadabangala* {ch:label#carnatic} *Ionolimic* {ch:label#zeitler} *COZian* {ch:label#dozenal} 

`101011011000` {=ch:101011011000 .ch:Set ch:value}=`2776` {ch:decimal ^^xsd:integer} -  **Ronimic** {label}. Also known as *COBian* {ch:label#dozenal} 

`111011011000` {=ch:111011011000 .ch:Set ch:value}=`3800` {ch:decimal ^^xsd:integer} -  **Infra-Alt 74** {label}. Also known as *Bythian* {ch:label#zeitler} *COCian* {ch:label#dozenal} 

`100111011000` {=ch:100111011000 .ch:Set ch:value}=`2520` {ch:decimal ^^xsd:integer} -  **Thycrimic** {label}. Also known as *CODian* {ch:label#dozenal} 

`110111011000` {=ch:110111011000 .ch:Set ch:value}=`3544` {ch:decimal ^^xsd:integer} -  **Alt 567** {label}. Also known as *Kothian* {ch:label#zeitler} *COFian* {ch:label#dozenal} 

`101111011000` {=ch:101111011000 .ch:Set ch:value}=`3032` {ch:decimal ^^xsd:integer} -  **Alt 2567** {label}. Also known as *Gocrian* {ch:label#zeitler} *COGian* {ch:label#dozenal} 

`111111011000` {=ch:111111011000 .ch:Set ch:value}=`4056` {ch:decimal ^^xsd:integer} -  **Thyphyllic** {label}. Also known as *CUHian* {ch:label#dozenal} 

`100000111000` {=ch:100000111000 .ch:Set ch:value}=`2104` {ch:decimal ^^xsd:integer} -  **CUJian** {label}.

`110000111000` {=ch:110000111000 .ch:Set ch:value}=`3128` {ch:decimal ^^xsd:integer} -  **Raga Saugandhini** {label}. Also known as *Yashranjani* {ch:label#hindustani} *CUKian* {ch:label#dozenal} 

`101000111000` {=ch:101000111000 .ch:Set ch:value}=`2616` {ch:decimal ^^xsd:integer} -  **Raditonic** {label}. Also known as *CULian* {ch:label#dozenal} 

`111000111000` {=ch:111000111000 .ch:Set ch:value}=`3640` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 5 Rotation 2** {label}. Also known as *Two-semitone Tritone Scale* {ch:label#western} *Stadimic* {ch:label#zeitler} *STOian* {ch:label#dozenal} 

`100100111000` {=ch:100100111000 .ch:Set ch:value}=`2360` {ch:decimal ^^xsd:integer} -  **Staptitonic** {label}. Also known as *CUNian* {ch:label#dozenal} 

`110100111000` {=ch:110100111000 .ch:Set ch:value}=`3384` {ch:decimal ^^xsd:integer} -  **Zaptimic** {label}. Also known as *CUPian* {ch:label#dozenal} 

`101100111000` {=ch:101100111000 .ch:Set ch:value}=`2872` {ch:decimal ^^xsd:integer} -  **Raga Syamalam** {label}. Also known as *Madimic* {ch:label#zeitler} *CUQian* {ch:label#dozenal} 

`111100111000` {=ch:111100111000 .ch:Set ch:value}=`3896` {ch:decimal ^^xsd:integer} -  **Infra-Alt 75** {label}. Also known as *Zythian* {ch:label#zeitler} *CURian* {ch:label#dozenal} 

`100010111000` {=ch:100010111000 .ch:Set ch:value}=`2232` {ch:decimal ^^xsd:integer} -  **Zoditonic** {label}. Also known as *CUSian* {ch:label#dozenal} 

`110010111000` {=ch:110010111000 .ch:Set ch:value}=`3256` {ch:decimal ^^xsd:integer} -  **Raga Dhavalangam** {label}. Also known as *Phrogimic* {ch:label#zeitler} *CUTian* {ch:label#dozenal} 

`101010111000` {=ch:101010111000 .ch:Set ch:value}=`2744` {ch:decimal ^^xsd:integer} -  **Katyrimic** {label}. Also known as *CUVian* {ch:label#dozenal} 

`111010111000` {=ch:111010111000 .ch:Set ch:value}=`3768` {ch:decimal ^^xsd:integer} -  **Alt 367** {label}. Also known as *Dodian* {ch:label#zeitler} *CUWian* {ch:label#dozenal} 

`100110111000` {=ch:100110111000 .ch:Set ch:value}=`2488` {ch:decimal ^^xsd:integer} -  **Aeralimic** {label}. Also known as *CUXian* {ch:label#dozenal} 

`110110111000` {=ch:110110111000 .ch:Set ch:value}=`3512` {ch:decimal ^^xsd:integer} -  **Alt 67** {label}. Also known as *Aeolygian* {ch:label#zeitler} *CUYian* {ch:label#dozenal} 

`101110111000` {=ch:101110111000 .ch:Set ch:value}=`3000` {ch:decimal ^^xsd:integer} -  **Alt 267** {label}. Also known as *Stacrian* {ch:label#zeitler} *CUZian* {ch:label#dozenal} 

`111110111000` {=ch:111110111000 .ch:Set ch:value}=`4024` {ch:decimal ^^xsd:integer} -  **Kocryllic** {label}. Also known as *UPRian* {ch:label#dozenal} 

`100001111000` {=ch:100001111000 .ch:Set ch:value}=`2168` {ch:decimal ^^xsd:integer} -  **DABian** {label}.

`110001111000` {=ch:110001111000 .ch:Set ch:value}=`3192` {ch:decimal ^^xsd:integer} -  **Kygimic** {label}. Also known as *DACian* {ch:label#dozenal} 

`101001111000` {=ch:101001111000 .ch:Set ch:value}=`2680` {ch:decimal ^^xsd:integer} -  **Stoptimic** {label}. Also known as *DADian* {ch:label#dozenal} 

`111001111000` {=ch:111001111000 .ch:Set ch:value}=`3704` {ch:decimal ^^xsd:integer} -  **Locrian 367** {label}. Also known as *Dynian* {ch:label#zeitler} *DAFian* {ch:label#dozenal} 

`100101111000` {=ch:100101111000 .ch:Set ch:value}=`2424` {ch:decimal ^^xsd:integer} -  **Phrathimic** {label}. Also known as *DAGian* {ch:label#dozenal} 

`110101111000` {=ch:110101111000 .ch:Set ch:value}=`3448` {ch:decimal ^^xsd:integer} -  **Locrian 67** {label}. Also known as *Aeolyrian* {ch:label#zeitler} *DAHian* {ch:label#dozenal} 

`101101111000` {=ch:101101111000 .ch:Set ch:value}=`2936` {ch:decimal ^^xsd:integer} -  **Locrian 267** {label}. Also known as *Rygian* {ch:label#zeitler} *DAJian* {ch:label#dozenal} 

`111101111000` {=ch:111101111000 .ch:Set ch:value}=`3960` {ch:decimal ^^xsd:integer} -  **Bocryllic** {label}. Also known as *DAKian* {ch:label#dozenal} 

`100011111000` {=ch:100011111000 .ch:Set ch:value}=`2296` {ch:decimal ^^xsd:integer} -  **Kadimic** {label}. Also known as *DALian* {ch:label#dozenal} 

`110011111000` {=ch:110011111000 .ch:Set ch:value}=`3320` {ch:decimal ^^xsd:integer} -  **Major Locrian 267** {label}. Also known as *Ionaptian* {ch:label#zeitler} *DAMian* {ch:label#dozenal} 

`101011111000` {=ch:101011111000 .ch:Set ch:value}=`2808` {ch:decimal ^^xsd:integer} -  **Major Locrian 67** {label}. Also known as *Katylian* {ch:label#zeitler} *DANian* {ch:label#dozenal} 

`111011111000` {=ch:111011111000 .ch:Set ch:value}=`3832` {ch:decimal ^^xsd:integer} -  **Thoptyllic** {label}. Also known as *DAPian* {ch:label#dozenal} 

`100111111000` {=ch:100111111000 .ch:Set ch:value}=`2552` {ch:decimal ^^xsd:integer} -  **Major Locrian 267** {label}. Also known as *Sanian* {ch:label#zeitler} *DAQian* {ch:label#dozenal} 

`110111111000` {=ch:110111111000 .ch:Set ch:value}=`3576` {ch:decimal ^^xsd:integer} -  **Moryllic** {label}. Also known as *DARian* {ch:label#dozenal} 

`101111111000` {=ch:101111111000 .ch:Set ch:value}=`3064` {ch:decimal ^^xsd:integer} -  **Ionothyllic** {label}. Also known as *DASian* {ch:label#dozenal} 

`111111111000` {=ch:111111111000 .ch:Set ch:value}=`4088` {ch:decimal ^^xsd:integer} -  **Chromatic Nonamode** {label}. Also known as *Chromatic Nonamode Basic* {ch:label#western} *Polygic* {ch:label#zeitler} *DATian* {ch:label#dozenal} 

`100000000100` {=ch:100000000100 .ch:Set ch:value}=`2052` {ch:decimal ^^xsd:integer} -  **Major Sixth Ditone** {label}. Also known as *9ian* {ch:label#dozenal} 

`110000000100` {=ch:110000000100 .ch:Set ch:value}=`3076` {ch:decimal ^^xsd:integer} -  **DEPian** {label}.

`101000000100` {=ch:101000000100 .ch:Set ch:value}=`2564` {ch:decimal ^^xsd:integer} -  **ALUian** {label}.

`111000000100` {=ch:111000000100 .ch:Set ch:value}=`3588` {ch:decimal ^^xsd:integer} -  **DEYian** {label}.

`100100000100` {=ch:100100000100 .ch:Set ch:value}=`2308` {ch:decimal ^^xsd:integer} -  **ASTian** {label}.

`110100000100` {=ch:110100000100 .ch:Set ch:value}=`3332` {ch:decimal ^^xsd:integer} -  **DEBian** {label}.

`101100000100` {=ch:101100000100 .ch:Set ch:value}=`2820` {ch:decimal ^^xsd:integer} -  **IDWian** {label}.

`111100000100` {=ch:111100000100 .ch:Set ch:value}=`3844` {ch:decimal ^^xsd:integer} -  **DEDian** {label}.

`100010000100` {=ch:100010000100 .ch:Set ch:value}=`2180` {ch:decimal ^^xsd:integer} -  **Raga Bilwadala** {label}. Also known as *REMian* {ch:label#dozenal} 

`110010000100` {=ch:110010000100 .ch:Set ch:value}=`3204` {ch:decimal ^^xsd:integer} -  **DEGian** {label}.

`101010000100` {=ch:101010000100 .ch:Set ch:value}=`2692` {ch:decimal ^^xsd:integer} -  **DEHian** {label}.

`111010000100` {=ch:111010000100 .ch:Set ch:value}=`3716` {ch:decimal ^^xsd:integer} -  **DEJian** {label}.

`100110000100` {=ch:100110000100 .ch:Set ch:value}=`2436` {ch:decimal ^^xsd:integer} -  **ATUian** {label}.

`110110000100` {=ch:110110000100 .ch:Set ch:value}=`3460` {ch:decimal ^^xsd:integer} -  **DELian** {label}.

`101110000100` {=ch:101110000100 .ch:Set ch:value}=`2948` {ch:decimal ^^xsd:integer} -  **DEMian** {label}.

`111110000100` {=ch:111110000100 .ch:Set ch:value}=`3972` {ch:decimal ^^xsd:integer} -  **DENian** {label}.

`100001000100` {=ch:100001000100 .ch:Set ch:value}=`2116` {ch:decimal ^^xsd:integer} -  **Karen 3 Tone Type 4** {label}. Also known as *DEWian* {ch:label#dozenal} 

`110001000100` {=ch:110001000100 .ch:Set ch:value}=`3140` {ch:decimal ^^xsd:integer} -  **Pyrric** {label}. Also known as *KOPian* {ch:label#dozenal} 

`101001000100` {=ch:101001000100 .ch:Set ch:value}=`2628` {ch:decimal ^^xsd:integer} -  **Lahuzu 4 Tone Type 4** {label}. Also known as *Rothic* {ch:label#zeitler} *DIRian* {ch:label#dozenal} 

`111001000100` {=ch:111001000100 .ch:Set ch:value}=`3652` {ch:decimal ^^xsd:integer} -  **Aeoloditonic** {label}. Also known as *ULVian* {ch:label#dozenal} 

`100101000100` {=ch:100101000100 .ch:Set ch:value}=`2372` {ch:decimal ^^xsd:integer} -  **Phradic** {label}. Also known as *DITian* {ch:label#dozenal} 

`110101000100` {=ch:110101000100 .ch:Set ch:value}=`3396` {ch:decimal ^^xsd:integer} -  **Aeolycritonic** {label}. Also known as *DIVian* {ch:label#dozenal} 

`101101000100` {=ch:101101000100 .ch:Set ch:value}=`2884` {ch:decimal ^^xsd:integer} -  **Raga Abhogi** {label}. Also known as *Gythitonic* {ch:label#zeitler} *DIWian* {ch:label#dozenal} 

`111101000100` {=ch:111101000100 .ch:Set ch:value}=`3908` {ch:decimal ^^xsd:integer} -  **Lylimic** {label}. Also known as *DIXian* {ch:label#dozenal} 

`100011000100` {=ch:100011000100 .ch:Set ch:value}=`2244` {ch:decimal ^^xsd:integer} -  **Phratic** {label}. Also known as *DIYian* {ch:label#dozenal} 

`110011000100` {=ch:110011000100 .ch:Set ch:value}=`3268` {ch:decimal ^^xsd:integer} -  **Thacritonic** {label}. Also known as *DIZian* {ch:label#dozenal} 

`101011000100` {=ch:101011000100 .ch:Set ch:value}=`2756` {ch:decimal ^^xsd:integer} -  **Aeolyphritonic** {label}. Also known as *DIBian* {ch:label#dozenal} 

`111011000100` {=ch:111011000100 .ch:Set ch:value}=`3780` {ch:decimal ^^xsd:integer} -  **Aeoladimic** {label}. Also known as *DICian* {ch:label#dozenal} 

`100111000100` {=ch:100111000100 .ch:Set ch:value}=`2500` {ch:decimal ^^xsd:integer} -  **Mothitonic** {label}. Also known as *DIDian* {ch:label#dozenal} 

`110111000100` {=ch:110111000100 .ch:Set ch:value}=`3524` {ch:decimal ^^xsd:integer} -  **Kynimic** {label}. Also known as *DIFian* {ch:label#dozenal} 

`101111000100` {=ch:101111000100 .ch:Set ch:value}=`3012` {ch:decimal ^^xsd:integer} -  **Saptimic** {label}. Also known as *DIGian* {ch:label#dozenal} 

`111111000100` {=ch:111111000100 .ch:Set ch:value}=`4036` {ch:decimal ^^xsd:integer} -  **Infra-Alt 56** {label}. Also known as *Ionydian* {ch:label#zeitler} *DIHian* {ch:label#dozenal} 

`100000100100` {=ch:100000100100 .ch:Set ch:value}=`2084` {ch:decimal ^^xsd:integer} -  **ILLian** {label}.

`110000100100` {=ch:110000100100 .ch:Set ch:value}=`3108` {ch:decimal ^^xsd:integer} -  **GIYian** {label}.

`101000100100` {=ch:101000100100 .ch:Set ch:value}=`2596` {ch:decimal ^^xsd:integer} -  **Bolic** {label}. Also known as *DILian* {ch:label#dozenal} 

`111000100100` {=ch:111000100100 .ch:Set ch:value}=`3620` {ch:decimal ^^xsd:integer} -  **Aeritonic** {label}. Also known as *DONian* {ch:label#dozenal} 

`100100100100` {=ch:100100100100 .ch:Set ch:value}=`2340` {ch:decimal ^^xsd:integer} -  **Diminished Seventh** {label}. Also known as *Phrynic* {ch:label#zeitler} *FULian* {ch:label#dozenal} 

`110100100100` {=ch:110100100100 .ch:Set ch:value}=`3364` {ch:decimal ^^xsd:integer} -  **Pathitonic** {label}. Also known as *DOPian* {ch:label#dozenal} 

`101100100100` {=ch:101100100100 .ch:Set ch:value}=`2852` {ch:decimal ^^xsd:integer} -  **Ionalitonic** {label}. Also known as *DOQian* {ch:label#dozenal} 

`111100100100` {=ch:111100100100 .ch:Set ch:value}=`3876` {ch:decimal ^^xsd:integer} -  **Gaptimic** {label}. Also known as *HEYian* {ch:label#dozenal} 

`100010100100` {=ch:100010100100 .ch:Set ch:value}=`2212` {ch:decimal ^^xsd:integer} -  **Saric** {label}. Also known as *DOSian* {ch:label#dozenal} 

`110010100100` {=ch:110010100100 .ch:Set ch:value}=`3236` {ch:decimal ^^xsd:integer} -  **Sogitonic** {label}. Also known as *DOTian* {ch:label#dozenal} 

`101010100100` {=ch:101010100100 .ch:Set ch:value}=`2724` {ch:decimal ^^xsd:integer} -  **Kung** {label}. Also known as *Thonitonic* {ch:label#zeitler} *DOVian* {ch:label#dozenal} 

`111010100100` {=ch:111010100100 .ch:Set ch:value}=`3748` {ch:decimal ^^xsd:integer} -  **Thyrimic** {label}. Also known as *OGRian* {ch:label#dozenal} 

`100110100100` {=ch:100110100100 .ch:Set ch:value}=`2468` {ch:decimal ^^xsd:integer} -  **Bycritonic** {label}. Also known as *DOXian* {ch:label#dozenal} 

`110110100100` {=ch:110110100100 .ch:Set ch:value}=`3492` {ch:decimal ^^xsd:integer} -  **Aeolygimic** {label}. Also known as *DOYian* {ch:label#dozenal} 

`101110100100` {=ch:101110100100 .ch:Set ch:value}=`2980` {ch:decimal ^^xsd:integer} -  **Dycrimic** {label}. Also known as *HATian* {ch:label#dozenal} 

`111110100100` {=ch:111110100100 .ch:Set ch:value}=`4004` {ch:decimal ^^xsd:integer} -  **Infra-Alt 56** {label}. Also known as *Kadian* {ch:label#zeitler} *DOBian* {ch:label#dozenal} 

`100001100100` {=ch:100001100100 .ch:Set ch:value}=`2148` {ch:decimal ^^xsd:integer} -  **DOCian** {label}.

`110001100100` {=ch:110001100100 .ch:Set ch:value}=`3172` {ch:decimal ^^xsd:integer} -  **Anchihoye** {label}. Also known as *Zynitonic* {ch:label#zeitler} *DODian* {ch:label#dozenal} 

`101001100100` {=ch:101001100100 .ch:Set ch:value}=`2660` {ch:decimal ^^xsd:integer} -  **Phralitonic** {label}. Also known as *DOFian* {ch:label#dozenal} 

`111001100100` {=ch:111001100100 .ch:Set ch:value}=`3684` {ch:decimal ^^xsd:integer} -  **Schoenberg Hexachord** {label}. Also known as *Phrothimic* {ch:label#zeitler} *SKUian* {ch:label#dozenal} 

`100101100100` {=ch:100101100100 .ch:Set ch:value}=`2404` {ch:decimal ^^xsd:integer} -  **Katycritonic** {label}. Also known as *DUHian* {ch:label#dozenal} 

`110101100100` {=ch:110101100100 .ch:Set ch:value}=`3428` {ch:decimal ^^xsd:integer} -  **Hexatonic Double Phrygian** {label}. Also known as *Double Phrygian Hexatonic* {ch:label#western} *Parimic* {ch:label#zeitler} *DUJian* {ch:label#dozenal} 

`101101100100` {=ch:101101100100 .ch:Set ch:value}=`2916` {ch:decimal ^^xsd:integer} -  **Pyramid Hexatonic** {label}. Also known as *Kyrimic* {ch:label#zeitler} *DUKian* {ch:label#dozenal} 

`111101100100` {=ch:111101100100 .ch:Set ch:value}=`3940` {ch:decimal ^^xsd:integer} -  **Infra-Alt 6** {label}. Also known as *Sycrian* {ch:label#zeitler} *DULian* {ch:label#dozenal} 

`100011100100` {=ch:100011100100 .ch:Set ch:value}=`2276` {ch:decimal ^^xsd:integer} -  **Ionyptitonic** {label}. Also known as *DUMian* {ch:label#dozenal} 

`110011100100` {=ch:110011100100 .ch:Set ch:value}=`3300` {ch:decimal ^^xsd:integer} -  **Mogimic** {label}. Also known as *DUNian* {ch:label#dozenal} 

`101011100100` {=ch:101011100100 .ch:Set ch:value}=`2788` {ch:decimal ^^xsd:integer} -  **Aeronimic** {label}. Also known as *DUPian* {ch:label#dozenal} 

`111011100100` {=ch:111011100100 .ch:Set ch:value}=`3812` {ch:decimal ^^xsd:integer} -  **Infra-Alt 64** {label}. Also known as *Zygian* {ch:label#zeitler} *DUQian* {ch:label#dozenal} 

`100111100100` {=ch:100111100100 .ch:Set ch:value}=`2532` {ch:decimal ^^xsd:integer} -  **Kydimic** {label}. Also known as *DURian* {ch:label#dozenal} 

`110111100100` {=ch:110111100100 .ch:Set ch:value}=`3556` {ch:decimal ^^xsd:integer} -  **Alt 576** {label}. Also known as *Epolian* {ch:label#zeitler} *DUSian* {ch:label#dozenal} 

`101111100100` {=ch:101111100100 .ch:Set ch:value}=`3044` {ch:decimal ^^xsd:integer} -  **Debussy's Heptatonic** {label}. Also known as *Alt 2576* {ch:label#bedwell} *Katodian* {ch:label#zeitler} *DUTian* {ch:label#dozenal} 

`111111100100` {=ch:111111100100 .ch:Set ch:value}=`4068` {ch:decimal ^^xsd:integer} -  **Ionaryllic** {label}. Also known as *DUVian* {ch:label#dozenal} 

`100000010100` {=ch:100000010100 .ch:Set ch:value}=`2068` {ch:decimal ^^xsd:integer} -  **Lahuzu 3 Tone Type 1** {label}. Also known as *Lahuzu 5 Tone Type 6* {ch:label#southeast_asia} *DUWian* {ch:label#dozenal} 

`110000010100` {=ch:110000010100 .ch:Set ch:value}=`3092` {ch:decimal ^^xsd:integer} -  **DUXian** {label}.

`101000010100` {=ch:101000010100 .ch:Set ch:value}=`2580` {ch:decimal ^^xsd:integer} -  **DUYian** {label}.

`111000010100` {=ch:111000010100 .ch:Set ch:value}=`3604` {ch:decimal ^^xsd:integer} -  **DUZian** {label}.

`100100010100` {=ch:100100010100 .ch:Set ch:value}=`2324` {ch:decimal ^^xsd:integer} -  **Byptic** {label}. Also known as *DUBian* {ch:label#dozenal} 

`110100010100` {=ch:110100010100 .ch:Set ch:value}=`3348` {ch:decimal ^^xsd:integer} -  **Golitonic** {label}. Also known as *EBLian* {ch:label#dozenal} 

`101100010100` {=ch:101100010100 .ch:Set ch:value}=`2836` {ch:decimal ^^xsd:integer} -  **Dorian Pentatonic** {label}. Also known as *Raga Sivaranjini* {ch:label#carnatic} *Raga Shivranjani* {ch:label#carnatic} *Akebono I* {ch:label#japanese} *Kumoi* {ch:label#japanese} *Akikazechéshi* {ch:label#japanese} *Akebono 1* {ch:label#japanese} *Stathitonic* {ch:label#zeitler} *ESKian* {ch:label#dozenal} 

`111100010100` {=ch:111100010100 .ch:Set ch:value}=`3860` {ch:decimal ^^xsd:integer} -  **Kataptimic** {label}. Also known as *EPRian* {ch:label#dozenal} 

`100010010100` {=ch:100010010100 .ch:Set ch:value}=`2196` {ch:decimal ^^xsd:integer} -  **Lahuzu 4 Tone Type 3** {label}. Also known as *MiaoYao 4 Tone Type 2* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 4* {ch:label#southeast_asia} *Epathic* {ch:label#zeitler} *EBOian* {ch:label#dozenal} 

`110010010100` {=ch:110010010100 .ch:Set ch:value}=`3220` {ch:decimal ^^xsd:integer} -  **Raga Rasika Ranjani** {label}. Also known as *Vibhas (Marva)* {ch:label#unknown} *Scriabin* {ch:label#composer} *Soptitonic* {ch:label#zeitler} *EBUian* {ch:label#dozenal} 

`101010010100` {=ch:101010010100 .ch:Set ch:value}=`2708` {ch:decimal ^^xsd:integer} -  **Major Pentatonic** {label}. Also known as *Pentatonic Major* {ch:label#western} *Major Pentatonic Type 1* {ch:label#western} *Kyemyonjo* {ch:label#korean} *Yo Yonanuki sempû* {ch:label#japanese} *Ryosen* {ch:label#japanese} *Yona Nuki Major* {ch:label#unknown} *Tezeta Major* {ch:label#ethiopian} *Tizita Major* {ch:label#ethiopian} *Man Jue* {ch:label#chinese} *Gong* {ch:label#chinese} *Gōngdiào* {ch:label#chinese} *Raga Bhopali* {ch:label#carnatic} *Raga Bhupali* {ch:label#carnatic} *Raga Bhup* {ch:label#carnatic} *Bhoop* {ch:label#carnatic} *Mohanam* {ch:label#carnatic} *Raag Deskar* {ch:label#carnatic} *Bilahari* {ch:label#carnatic} *Kokila* {ch:label#carnatic} *Jait Kalyan* {ch:label#carnatic} *Peruvian Pentatonic 1* {ch:label#exoticisms} *Ghana Pentatonic 2* {ch:label#african} *Paksabou Palé* {ch:label#myanmar} *Leibauk auk Pyan* {ch:label#myanmar} *Ngabauk Myinsain* {ch:label#myanmar} *Akha Khmer Pentatonic 1* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 3* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 5* {ch:label#southeast_asia} *MiaoYao 5 Tone Type 1* {ch:label#southeast_asia} *Pentatonic* {ch:label#zeitler} *ULTian* {ch:label#dozenal} 

`111010010100` {=ch:111010010100 .ch:Set ch:value}=`3732` {ch:decimal ^^xsd:integer} -  **Phrynimic** {label}. Also known as *EBRian* {ch:label#dozenal} 

`100110010100` {=ch:100110010100 .ch:Set ch:value}=`2452` {ch:decimal ^^xsd:integer} -  **Raga Mohanangi** {label}. Also known as *Mythitonic* {ch:label#zeitler} *ENSian* {ch:label#dozenal} 

`110110010100` {=ch:110110010100 .ch:Set ch:value}=`3476` {ch:decimal ^^xsd:integer} -  **Rodimic** {label}. Also known as *ECOian* {ch:label#dozenal} 

`101110010100` {=ch:101110010100 .ch:Set ch:value}=`2964` {ch:decimal ^^xsd:integer} -  **Major Blues** {label}. Also known as *Gycrimic* {ch:label#zeitler} *ECUian* {ch:label#dozenal} 

`111110010100` {=ch:111110010100 .ch:Set ch:value}=`3988` {ch:decimal ^^xsd:integer} -  **Infra-Alt 5** {label}. Also known as *Stycrian* {ch:label#zeitler} *SANian* {ch:label#dozenal} 

`100001010100` {=ch:100001010100 .ch:Set ch:value}=`2132` {ch:decimal ^^xsd:integer} -  **Lahuzu 4 Tone Type 1** {label}. Also known as *MiaoYao 4 Tone Type 3* {ch:label#southeast_asia} *ESTian* {ch:label#dozenal} 

`110001010100` {=ch:110001010100 .ch:Set ch:value}=`3156` {ch:decimal ^^xsd:integer} -  **Altered Pentatonic** {label}. Also known as *Raga Manaranjani II* {ch:label#carnatic} *Kokinjôshi* {ch:label#japanese} *Than you hnapauk* {ch:label#myanmar} *Zyditonic* {ch:label#zeitler} *EMSian* {ch:label#dozenal} 

`101001010100` {=ch:101001010100 .ch:Set ch:value}=`2644` {ch:decimal ^^xsd:integer} -  **Scottish Pentatonic** {label}. Also known as *Major Complement* {ch:label#western} *Zhîdiào* {ch:label#chinese} *Zhi* {ch:label#chinese} *Gagaku Ritsu* {ch:label#japanese} *Ritusen* {ch:label#japanese} *Ritsu* {ch:label#japanese} *Gagaku* {ch:label#japanese} *Blues Major* {ch:label#jazz} *Ujo* {ch:label#korean} *Pyeongjo* {ch:label#korean} *Bac* {ch:label#unknown} *Lai Soutsanaen* {ch:label#vietnamese} *Lai Po Sai* {ch:label#vietnamese} *Lai Soi* {ch:label#vietnamese} *Raga Devakriya* {ch:label#carnatic} *Durga* {ch:label#carnatic} *Suddha Saveri* {ch:label#carnatic} *Arabhi* {ch:label#carnatic} *Ambassel Type 2* {ch:label#ethiopian} *San* {ch:label#thailand} *Khmer Pentatonic 4* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 2* {ch:label#southeast_asia} *Lahuzu 5 Tone Type 1* {ch:label#southeast_asia} *MiaoYao 5 Tone Type 2* {ch:label#southeast_asia} *Shan Lumjou 5 Tone Type 1* {ch:label#southeast_asia} *Mynitonic* {ch:label#zeitler} *HENian* {ch:label#dozenal} 

`111001010100` {=ch:111001010100 .ch:Set ch:value}=`3668` {ch:decimal ^^xsd:integer} -  **Lanimic** {label}. Also known as *EDUian* {ch:label#dozenal} 

`100101010100` {=ch:100101010100 .ch:Set ch:value}=`2388` {ch:decimal ^^xsd:integer} -  **Minor Added Sixth Pentatonic** {label}. Also known as *Sylitonic* {ch:label#zeitler} *EPHian* {ch:label#dozenal} 

`110101010100` {=ch:110101010100 .ch:Set ch:value}=`3412` {ch:decimal ^^xsd:integer} -  **Stogimic** {label}. Also known as *ELFian* {ch:label#dozenal} 

`101101010100` {=ch:101101010100 .ch:Set ch:value}=`2900` {ch:decimal ^^xsd:integer} -  **Raga Suddha Bangala** {label}. Also known as *Gauri Velavali* {ch:label#carnatic} *Aerathimic* {ch:label#zeitler} *ERTian* {ch:label#dozenal} 

`111101010100` {=ch:111101010100 .ch:Set ch:value}=`3924` {ch:decimal ^^xsd:integer} -  **Alt 34567** {label}. Also known as *Aeolythian* {ch:label#zeitler} *EFOian* {ch:label#dozenal} 

`100011010100` {=ch:100011010100 .ch:Set ch:value}=`2260` {ch:decimal ^^xsd:integer} -  **Raga Nagasvaravali** {label}. Also known as *Raga Mand* {ch:label#carnatic} *Lothitonic* {ch:label#zeitler} *EFUian* {ch:label#dozenal} 

`110011010100` {=ch:110011010100 .ch:Set ch:value}=`3284` {ch:decimal ^^xsd:integer} -  **Raga Kalavati** {label}. Also known as *Ragamalini* {ch:label#carnatic} *Zydimic* {ch:label#zeitler} *ETTian* {ch:label#dozenal} 

`101011010100` {=ch:101011010100 .ch:Set ch:value}=`2772` {ch:decimal ^^xsd:integer} -  **Arezzo Major Diatonic Hexachord** {label}. Also known as *Raga Kambhoji* {ch:label#carnatic} *Devarangini* {ch:label#carnatic} *Sama* {ch:label#carnatic} *Syama* {ch:label#carnatic} *Scottish Hexatonic* {ch:label#exoticisms} *Khmer Hexatonic 1* {ch:label#southeast_asia} *Mynimic* {ch:label#zeitler} *ESHian* {ch:label#dozenal} 

`111011010100` {=ch:111011010100 .ch:Set ch:value}=`3796` {ch:decimal ^^xsd:integer} -  **Alt 3567** {label}. Also known as *Sarian* {ch:label#zeitler} *ERFian* {ch:label#dozenal} 

`100111010100` {=ch:100111010100 .ch:Set ch:value}=`2516` {ch:decimal ^^xsd:integer} -  **Lagimic** {label}. Also known as *EGOian* {ch:label#dozenal} 

`110111010100` {=ch:110111010100 .ch:Set ch:value}=`3540` {ch:decimal ^^xsd:integer} -  **Alt 567** {label}. Also known as *Aerothian* {ch:label#zeitler} *EGUian* {ch:label#dozenal} 

`101111010100` {=ch:101111010100 .ch:Set ch:value}=`3028` {ch:decimal ^^xsd:integer} -  **Alt 2567** {label}. Also known as *Mixonyphian* {ch:label#zeitler} *ETHian* {ch:label#dozenal} 

`111111010100` {=ch:111111010100 .ch:Set ch:value}=`4052` {ch:decimal ^^xsd:integer} -  **Aerocryllic** {label}. Also known as *EFFian* {ch:label#dozenal} 

`100000110100` {=ch:100000110100 .ch:Set ch:value}=`2100` {ch:decimal ^^xsd:integer} -  **EDRian** {label}.

`110000110100` {=ch:110000110100 .ch:Set ch:value}=`3124` {ch:decimal ^^xsd:integer} -  **EHOian** {label}.

`101000110100` {=ch:101000110100 .ch:Set ch:value}=`2612` {ch:decimal ^^xsd:integer} -  **Raga Shri Kalyan** {label}. Also known as *Ionycritonic* {ch:label#zeitler} *EHUian* {ch:label#dozenal} 

`111000110100` {=ch:111000110100 .ch:Set ch:value}=`3636` {ch:decimal ^^xsd:integer} -  **Raga Chandrajyoti** {label}. Also known as *Epyrimic* {ch:label#zeitler} *EJUian* {ch:label#dozenal} 

`100100110100` {=ch:100100110100 .ch:Set ch:value}=`2356` {ch:decimal ^^xsd:integer} -  **Thoptitonic** {label}. Also known as *ESRian* {ch:label#dozenal} 

`110100110100` {=ch:110100110100 .ch:Set ch:value}=`3380` {ch:decimal ^^xsd:integer} -  **T4 Prime Mode** {label}. Also known as *Messiaen Mode 2 Truncation 2 Rotation 2* {ch:label#messiaen} *Dodimic* {ch:label#zeitler} *ECHian* {ch:label#dozenal} 

`101100110100` {=ch:101100110100 .ch:Set ch:value}=`2868` {ch:decimal ^^xsd:integer} -  **Raga Vijayanagari** {label}. Also known as *Gythimic* {ch:label#zeitler} *ENTian* {ch:label#dozenal} 

`111100110100` {=ch:111100110100 .ch:Set ch:value}=`3892` {ch:decimal ^^xsd:integer} -  **Alt 3467** {label}. Also known as *Kanian* {ch:label#zeitler} *ECKian* {ch:label#dozenal} 

`100010110100` {=ch:100010110100 .ch:Set ch:value}=`2228` {ch:decimal ^^xsd:integer} -  **Raga Dhavalashri** {label}. Also known as *Aeolacritonic* {ch:label#zeitler} *ELOian* {ch:label#dozenal} 

`110010110100` {=ch:110010110100 .ch:Set ch:value}=`3252` {ch:decimal ^^xsd:integer} -  **Ionadimic** {label}. Also known as *ELUian* {ch:label#dozenal} 

`101010110100` {=ch:101010110100 .ch:Set ch:value}=`2740` {ch:decimal ^^xsd:integer} -  **Raga Yamuna Kalyani** {label}. Also known as *Kalyani Keseri* {ch:label#carnatic} *Airavati* {ch:label#hindustani} *Ancient Chinese* {ch:label#exoticisms} *Lonimic* {ch:label#zeitler} *EBBian* {ch:label#dozenal} 

`111010110100` {=ch:111010110100 .ch:Set ch:value}=`3764` {ch:decimal ^^xsd:integer} -  **Alt 367** {label}. Also known as *Phradian* {ch:label#zeitler} *ELTian* {ch:label#dozenal} 

`100110110100` {=ch:100110110100 .ch:Set ch:value}=`2484` {ch:decimal ^^xsd:integer} -  **Stygimic** {label}. Also known as *OFRian* {ch:label#dozenal} 

`110110110100` {=ch:110110110100 .ch:Set ch:value}=`3508` {ch:decimal ^^xsd:integer} -  **Alternating Heptamode** {label}. Also known as *Hungarian Major 2nd Mode* {ch:label#western} *Alt 67* {ch:label#bedwell} *Ionorian* {ch:label#zeitler} *EMOian* {ch:label#dozenal} 

`101110110100` {=ch:101110110100 .ch:Set ch:value}=`2996` {ch:decimal ^^xsd:integer} -  **Alt 267** {label}. Also known as *Donian* {ch:label#zeitler} *EMUian* {ch:label#dozenal} 

`111110110100` {=ch:111110110100 .ch:Set ch:value}=`4020` {ch:decimal ^^xsd:integer} -  **Sylyllic** {label}. Also known as *ECLian* {ch:label#dozenal} 

`100001110100` {=ch:100001110100 .ch:Set ch:value}=`2164` {ch:decimal ^^xsd:integer} -  **TRUian** {label}.

`110001110100` {=ch:110001110100 .ch:Set ch:value}=`3188` {ch:decimal ^^xsd:integer} -  **Rorimic** {label}. Also known as *EPLian* {ch:label#dozenal} 

`101001110100` {=ch:101001110100 .ch:Set ch:value}=`2676` {ch:decimal ^^xsd:integer} -  **Gathimic** {label}. Also known as *ENOian* {ch:label#dozenal} 

`111001110100` {=ch:111001110100 .ch:Set ch:value}=`3700` {ch:decimal ^^xsd:integer} -  **Chromatic Hypophrygian Inverse** {label}. Also known as *Lanian* {ch:label#zeitler} *ENUian* {ch:label#dozenal} 

`100101110100` {=ch:100101110100 .ch:Set ch:value}=`2420` {ch:decimal ^^xsd:integer} -  **Kolimic** {label}. Also known as *EPPian* {ch:label#dozenal} 

`110101110100` {=ch:110101110100 .ch:Set ch:value}=`3444` {ch:decimal ^^xsd:integer} -  **Locrian 67** {label}. Also known as *Lynian* {ch:label#zeitler} *ERGian* {ch:label#dozenal} 

`101101110100` {=ch:101101110100 .ch:Set ch:value}=`2932` {ch:decimal ^^xsd:integer} -  **Locrian 267** {label}. Also known as *Aeologian* {ch:label#zeitler} *ETLian* {ch:label#dozenal} 

`111101110100` {=ch:111101110100 .ch:Set ch:value}=`3956` {ch:decimal ^^xsd:integer} -  **Epacryllic** {label}. Also known as *EPOian* {ch:label#dozenal} 

`100011110100` {=ch:100011110100 .ch:Set ch:value}=`2292` {ch:decimal ^^xsd:integer} -  **Kytrimic** {label}. Also known as *EPUian* {ch:label#dozenal} 

`110011110100` {=ch:110011110100 .ch:Set ch:value}=`3316` {ch:decimal ^^xsd:integer} -  **Ionian 2567** {label}. Also known as *Phrythian* {ch:label#zeitler} *ESPian* {ch:label#dozenal} 

`101011110100` {=ch:101011110100 .ch:Set ch:value}=`2804` {ch:decimal ^^xsd:integer} -  **Major Locrian 67** {label}. Also known as *Ionyptian* {ch:label#zeitler} *ETWian* {ch:label#dozenal} 

`111011110100` {=ch:111011110100 .ch:Set ch:value}=`3828` {ch:decimal ^^xsd:integer} -  **Katalyllic** {label}. Also known as *ENKian* {ch:label#dozenal} 

`100111110100` {=ch:100111110100 .ch:Set ch:value}=`2548` {ch:decimal ^^xsd:integer} -  **Major Locrian 267** {label}. Also known as *Ponian* {ch:label#zeitler} *EROian* {ch:label#dozenal} 

`110111110100` {=ch:110111110100 .ch:Set ch:value}=`3572` {ch:decimal ^^xsd:integer} -  **Doryllic** {label}. Also known as *ERUian* {ch:label#dozenal} 

`101111110100` {=ch:101111110100 .ch:Set ch:value}=`3060` {ch:decimal ^^xsd:integer} -  **Mixonyphyllic** {label}. Also known as *ERKian* {ch:label#dozenal} 

`111111110100` {=ch:111111110100 .ch:Set ch:value}=`4084` {ch:decimal ^^xsd:integer} -  **Raptygic** {label}. Also known as *ELVian* {ch:label#dozenal} 

`100000001100` {=ch:100000001100 .ch:Set ch:value}=`2060` {ch:decimal ^^xsd:integer} -  **ENBian** {label}.

`110000001100` {=ch:110000001100 .ch:Set ch:value}=`3084` {ch:decimal ^^xsd:integer} -  **ESOian** {label}.

`101000001100` {=ch:101000001100 .ch:Set ch:value}=`2572` {ch:decimal ^^xsd:integer} -  **ESUian** {label}.

`111000001100` {=ch:111000001100 .ch:Set ch:value}=`3596` {ch:decimal ^^xsd:integer} -  **Raga Putrika** {label}. Also known as *ERMian* {ch:label#dozenal} 

`100100001100` {=ch:100100001100 .ch:Set ch:value}=`2316` {ch:decimal ^^xsd:integer} -  **EMPian** {label}.

`110100001100` {=ch:110100001100 .ch:Set ch:value}=`3340` {ch:decimal ^^xsd:integer} -  **ETRian** {label}.

`101100001100` {=ch:101100001100 .ch:Set ch:value}=`2828` {ch:decimal ^^xsd:integer} -  **ETOian** {label}.

`111100001100` {=ch:111100001100 .ch:Set ch:value}=`3852` {ch:decimal ^^xsd:integer} -  **ETUian** {label}.

`100010001100` {=ch:100010001100 .ch:Set ch:value}=`2188` {ch:decimal ^^xsd:integer} -  **Aeoloric** {label}. Also known as *NEPian* {ch:label#dozenal} 

`110010001100` {=ch:110010001100 .ch:Set ch:value}=`3212` {ch:decimal ^^xsd:integer} -  **Aeolapritonic** {label}. Also known as *ERRian* {ch:label#dozenal} 

`101010001100` {=ch:101010001100 .ch:Set ch:value}=`2700` {ch:decimal ^^xsd:integer} -  **Zogitonic** {label}. Also known as *EYOian* {ch:label#dozenal} 

`111010001100` {=ch:111010001100 .ch:Set ch:value}=`3724` {ch:decimal ^^xsd:integer} -  **Aeoloptimic** {label}. Also known as *FABian* {ch:label#dozenal} 

`100110001100` {=ch:100110001100 .ch:Set ch:value}=`2444` {ch:decimal ^^xsd:integer} -  **Mocritonic** {label}. Also known as *FACian* {ch:label#dozenal} 

`110110001100` {=ch:110110001100 .ch:Set ch:value}=`3468` {ch:decimal ^^xsd:integer} -  **Aeologimic** {label}. Also known as *FADian* {ch:label#dozenal} 

`101110001100` {=ch:101110001100 .ch:Set ch:value}=`2956` {ch:decimal ^^xsd:integer} -  **Katocrimic** {label}. Also known as *FAFian* {ch:label#dozenal} 

`111110001100` {=ch:111110001100 .ch:Set ch:value}=`3980` {ch:decimal ^^xsd:integer} -  **Infra-Alt 56** {label}. Also known as *Lolian* {ch:label#zeitler} *USTian* {ch:label#dozenal} 

`100001001100` {=ch:100001001100 .ch:Set ch:value}=`2124` {ch:decimal ^^xsd:integer} -  **FAHian** {label}.

`110001001100` {=ch:110001001100 .ch:Set ch:value}=`3148` {ch:decimal ^^xsd:integer} -  **Loritonic** {label}. Also known as *FAJian* {ch:label#dozenal} 

`101001001100` {=ch:101001001100 .ch:Set ch:value}=`2636` {ch:decimal ^^xsd:integer} -  **Rothitonic** {label}. Also known as *FAKian* {ch:label#dozenal} 

`111001001100` {=ch:111001001100 .ch:Set ch:value}=`3660` {ch:decimal ^^xsd:integer} -  **Raga Suddha Mukhari** {label}. Also known as *Epadimic* {ch:label#zeitler} *FALian* {ch:label#dozenal} 

`100101001100` {=ch:100101001100 .ch:Set ch:value}=`2380` {ch:decimal ^^xsd:integer} -  **Dogitonic** {label}. Also known as *FAMian* {ch:label#dozenal} 

`110101001100` {=ch:110101001100 .ch:Set ch:value}=`3404` {ch:decimal ^^xsd:integer} -  **Radimic** {label}. Also known as *FANian* {ch:label#dozenal} 

`101101001100` {=ch:101101001100 .ch:Set ch:value}=`2892` {ch:decimal ^^xsd:integer} -  **Larimic** {label}. Also known as *FAPian* {ch:label#dozenal} 

`111101001100` {=ch:111101001100 .ch:Set ch:value}=`3916` {ch:decimal ^^xsd:integer} -  **Alt 3457** {label}. Also known as *Bolian* {ch:label#zeitler} *FAQian* {ch:label#dozenal} 

`100011001100` {=ch:100011001100 .ch:Set ch:value}=`2252` {ch:decimal ^^xsd:integer} -  **Zothitonic** {label}. Also known as *FARian* {ch:label#dozenal} 

`110011001100` {=ch:110011001100 .ch:Set ch:value}=`3276` {ch:decimal ^^xsd:integer} -  **Augmented Inverse** {label}. Also known as *Six Tone Symmetrical* {ch:label#western} *Messiaen 3rd Mode Truncated* {ch:label#messiaen} *T2 Prime Mode* {ch:label#messiaen} *Messiaen Mode 3 Truncated* {ch:label#messiaen} *Ode To Napoleon Hexachord* {ch:label#composer} *Liszt's Prometheus* {ch:label#composer} *Aerythimic* {ch:label#zeitler} *FASian* {ch:label#dozenal} 

`101011001100` {=ch:101011001100 .ch:Set ch:value}=`2764` {ch:decimal ^^xsd:integer} -  **Aeranimic** {label}. Also known as *FATian* {ch:label#dozenal} 

`111011001100` {=ch:111011001100 .ch:Set ch:value}=`3788` {ch:decimal ^^xsd:integer} -  **Alt 357** {label}. Also known as *Stodian* {ch:label#zeitler} *FAVian* {ch:label#dozenal} 

`100111001100` {=ch:100111001100 .ch:Set ch:value}=`2508` {ch:decimal ^^xsd:integer} -  **Thyptimic** {label}. Also known as *FEWian* {ch:label#dozenal} 

`110111001100` {=ch:110111001100 .ch:Set ch:value}=`3532` {ch:decimal ^^xsd:integer} -  **Alt 57** {label}. Also known as *Mixolocrian* {ch:label#zeitler} *FEXian* {ch:label#dozenal} 

`101111001100` {=ch:101111001100 .ch:Set ch:value}=`3020` {ch:decimal ^^xsd:integer} -  **Alt 257** {label}. Also known as *Lygian* {ch:label#zeitler} *FEYian* {ch:label#dozenal} 

`111111001100` {=ch:111111001100 .ch:Set ch:value}=`4044` {ch:decimal ^^xsd:integer} -  **Rodyllic** {label}. Also known as *FEZian* {ch:label#dozenal} 

`100000101100` {=ch:100000101100 .ch:Set ch:value}=`2092` {ch:decimal ^^xsd:integer} -  **FEBian** {label}.

`110000101100` {=ch:110000101100 .ch:Set ch:value}=`3116` {ch:decimal ^^xsd:integer} -  **FECian** {label}.

`101000101100` {=ch:101000101100 .ch:Set ch:value}=`2604` {ch:decimal ^^xsd:integer} -  **Epaditonic** {label}. Also known as *FEDian* {ch:label#dozenal} 

`111000101100` {=ch:111000101100 .ch:Set ch:value}=`3628` {ch:decimal ^^xsd:integer} -  **Ionathimic** {label}. Also known as *FEFian* {ch:label#dozenal} 

`100100101100` {=ch:100100101100 .ch:Set ch:value}=`2348` {ch:decimal ^^xsd:integer} -  **Phrothitonic** {label}. Also known as *FEGian* {ch:label#dozenal} 

`110100101100` {=ch:110100101100 .ch:Set ch:value}=`3372` {ch:decimal ^^xsd:integer} -  **Molimic** {label}. Also known as *FEHian* {ch:label#dozenal} 

`101100101100` {=ch:101100101100 .ch:Set ch:value}=`2860` {ch:decimal ^^xsd:integer} -  **Raga Neelangi** {label}. Also known as *Zyrimic* {ch:label#zeitler} *FEJian* {ch:label#dozenal} *Messiaen Mode 2 Truncation 1 Rotation 1* {ch:label#messiaen} *T5 Prime Mode* {ch:label#messiaen} 

`111100101100` {=ch:111100101100 .ch:Set ch:value}=`3884` {ch:decimal ^^xsd:integer} -  **Alt 347** {label}. Also known as *Ganian* {ch:label#zeitler} *FEKian* {ch:label#dozenal} 

`100010101100` {=ch:100010101100 .ch:Set ch:value}=`2220` {ch:decimal ^^xsd:integer} -  **Aerynitonic** {label}. Also known as *FELian* {ch:label#dozenal} 

`110010101100` {=ch:110010101100 .ch:Set ch:value}=`3244` {ch:decimal ^^xsd:integer} -  **Raga Hejjajji** {label}. Also known as *Aerylimic* {ch:label#zeitler} *FEMian* {ch:label#dozenal} 

`101010101100` {=ch:101010101100 .ch:Set ch:value}=`2732` {ch:decimal ^^xsd:integer} -  **Epothimic** {label}. Also known as *FENian* {ch:label#dozenal} 

`111010101100` {=ch:111010101100 .ch:Set ch:value}=`3756` {ch:decimal ^^xsd:integer} -  **Alt 37** {label}. Also known as *Porian* {ch:label#zeitler} *FEPian* {ch:label#dozenal} 

`100110101100` {=ch:100110101100 .ch:Set ch:value}=`2476` {ch:decimal ^^xsd:integer} -  **Aeolydimic** {label}. Also known as *FEQian* {ch:label#dozenal} 

`110110101100` {=ch:110110101100 .ch:Set ch:value}=`3500` {ch:decimal ^^xsd:integer} -  **Alt 7** {label}. Also known as *Ultralocrian* {ch:label#western} *Superlocrian Diminished* {ch:label#western} *Superlocrian Double-flat* {ch:label#western} *Diminished Locrian* {ch:label#western} *Mixolydian 1* {ch:label#western_altered} *Pathian* {ch:label#zeitler} *FIRian* {ch:label#dozenal} 

`101110101100` {=ch:101110101100 .ch:Set ch:value}=`2988` {ch:decimal ^^xsd:integer} -  **Alt 27** {label}. Also known as *Rylian* {ch:label#zeitler} *FISian* {ch:label#dozenal} 

`111110101100` {=ch:111110101100 .ch:Set ch:value}=`4012` {ch:decimal ^^xsd:integer} -  **Pyryllic** {label}. Also known as *FITian* {ch:label#dozenal} 

`100001101100` {=ch:100001101100 .ch:Set ch:value}=`2156` {ch:decimal ^^xsd:integer} -  **JAHian** {label}.

`110001101100` {=ch:110001101100 .ch:Set ch:value}=`3180` {ch:decimal ^^xsd:integer} -  **Phrocrimic** {label}. Also known as *FIWian* {ch:label#dozenal} 

`101001101100` {=ch:101001101100 .ch:Set ch:value}=`2668` {ch:decimal ^^xsd:integer} -  **Kothimic** {label}. Also known as *FIXian* {ch:label#dozenal} 

`111001101100` {=ch:111001101100 .ch:Set ch:value}=`3692` {ch:decimal ^^xsd:integer} -  **Hungarian Romani Minor 4th Mode** {label}. Also known as *Locrian 37* {ch:label#bedwell} *Locrian Double-flat 3 Double-flat 7* {ch:label#western_altered} *Epadian* {ch:label#zeitler} *FIYian* {ch:label#dozenal} 

`100101101100` {=ch:100101101100 .ch:Set ch:value}=`2412` {ch:decimal ^^xsd:integer} -  **Bagimic** {label}. Also known as *FIZian* {ch:label#dozenal} 

`110101101100` {=ch:110101101100 .ch:Set ch:value}=`3436` {ch:decimal ^^xsd:integer} -  **Locrian 7** {label}. Also known as *Locrian Double-flat 7* {ch:label#western_altered} *Diminished Blues 9* {ch:label#jazz} *Stothian* {ch:label#zeitler} *FIBian* {ch:label#dozenal} 

`101101101100` {=ch:101101101100 .ch:Set ch:value}=`2924` {ch:decimal ^^xsd:integer} -  **Locrian 27** {label}. Also known as *Moravian Pistalkova* {ch:label#east_european} *Locrian 2 7* {ch:label#western_altered} *Hungarian Major Inverse* {ch:label#exoticisms} *Aeraptian* {ch:label#zeitler} *FICian* {ch:label#dozenal} 

`111101101100` {=ch:111101101100 .ch:Set ch:value}=`3948` {ch:decimal ^^xsd:integer} -  **Aeolocryllic** {label}. Also known as *FIDian* {ch:label#dozenal} 

`100011101100` {=ch:100011101100 .ch:Set ch:value}=`2284` {ch:decimal ^^xsd:integer} -  **Aerothimic** {label}. Also known as *DROian* {ch:label#dozenal} 

`110011101100` {=ch:110011101100 .ch:Set ch:value}=`3308` {ch:decimal ^^xsd:integer} -  **Locrian 37** {label}. Also known as *Ralian* {ch:label#zeitler} *UDRian* {ch:label#dozenal} 

`101011101100` {=ch:101011101100 .ch:Set ch:value}=`2796` {ch:decimal ^^xsd:integer} -  **Major Locrian 7** {label}. Also known as *Sathian* {ch:label#zeitler} *FIHian* {ch:label#dozenal} 

`111011101100` {=ch:111011101100 .ch:Set ch:value}=`3820` {ch:decimal ^^xsd:integer} -  **Sathyllic** {label}. Also known as *EBSian* {ch:label#dozenal} 

`100111101100` {=ch:100111101100 .ch:Set ch:value}=`2540` {ch:decimal ^^xsd:integer} -  **Major Locrian 27** {label}. Also known as *Borian* {ch:label#zeitler} *FIKian* {ch:label#dozenal} 

`110111101100` {=ch:110111101100 .ch:Set ch:value}=`3564` {ch:decimal ^^xsd:integer} -  **Ionilyllic** {label}. Also known as *FILian* {ch:label#dozenal} 

`101111101100` {=ch:101111101100 .ch:Set ch:value}=`3052` {ch:decimal ^^xsd:integer} -  **Pycryllic** {label}. Also known as *FOMian* {ch:label#dozenal} 

`111111101100` {=ch:111111101100 .ch:Set ch:value}=`4076` {ch:decimal ^^xsd:integer} -  **Aeolathygic** {label}. Also known as *FONian* {ch:label#dozenal} 

`100000011100` {=ch:100000011100 .ch:Set ch:value}=`2076` {ch:decimal ^^xsd:integer} -  **FOPian** {label}.

`110000011100` {=ch:110000011100 .ch:Set ch:value}=`3100` {ch:decimal ^^xsd:integer} -  **FOQian** {label}.

`101000011100` {=ch:101000011100 .ch:Set ch:value}=`2588` {ch:decimal ^^xsd:integer} -  **BOFian** {label}.

`111000011100` {=ch:111000011100 .ch:Set ch:value}=`3612` {ch:decimal ^^xsd:integer} -  **FOSian** {label}.

`100100011100` {=ch:100100011100 .ch:Set ch:value}=`2332` {ch:decimal ^^xsd:integer} -  **Bylitonic** {label}. Also known as *FOTian* {ch:label#dozenal} 

`110100011100` {=ch:110100011100 .ch:Set ch:value}=`3356` {ch:decimal ^^xsd:integer} -  **Tholimic** {label}. Also known as *FOVian* {ch:label#dozenal} 

`101100011100` {=ch:101100011100 .ch:Set ch:value}=`2844` {ch:decimal ^^xsd:integer} -  **Katarimic** {label}. Also known as *FOWian* {ch:label#dozenal} 

`111100011100` {=ch:111100011100 .ch:Set ch:value}=`3868` {ch:decimal ^^xsd:integer} -  **Phrygian 347** {label}. Also known as *Radian* {ch:label#zeitler} *NEKian* {ch:label#dozenal} 

`100010011100` {=ch:100010011100 .ch:Set ch:value}=`2204` {ch:decimal ^^xsd:integer} -  **Aeolyritonic** {label}. Also known as *FOYian* {ch:label#dozenal} 

`110010011100` {=ch:110010011100 .ch:Set ch:value}=`3228` {ch:decimal ^^xsd:integer} -  **Raga Kalagada** {label}. Also known as *Raga Kalgada* {ch:label#carnatic} *Loptimic* {ch:label#zeitler} *FOZian* {ch:label#dozenal} 

`101010011100` {=ch:101010011100 .ch:Set ch:value}=`2716` {ch:decimal ^^xsd:integer} -  **Dygimic** {label}. Also known as *FOBian* {ch:label#dozenal} 

`111010011100` {=ch:111010011100 .ch:Set ch:value}=`3740` {ch:decimal ^^xsd:integer} -  **Alt 537** {label}. Also known as *Chromatic Phrygian Inverse* {ch:label#chromatic} *Gathian* {ch:label#zeitler} *FOCian* {ch:label#dozenal} 

`100110011100` {=ch:100110011100 .ch:Set ch:value}=`2460` {ch:decimal ^^xsd:integer} -  **Bogimic** {label}. Also known as *FODian* {ch:label#dozenal} 

`110110011100` {=ch:110110011100 .ch:Set ch:value}=`3484` {ch:decimal ^^xsd:integer} -  **Alt 57** {label}. Also known as *Ultraphrygian* {ch:label#western} *Hungarian Romani Minor 7th Mode* {ch:label#western} *Ionodian* {ch:label#zeitler} *FOFian* {ch:label#dozenal} 

`101110011100` {=ch:101110011100 .ch:Set ch:value}=`2972` {ch:decimal ^^xsd:integer} -  **Alt 257** {label}. Also known as *Chromatic Hypodorian* {ch:label#chromatic} *Relative Blues Scale* {ch:label#jazz} *Raga Dvigandharabushini* {ch:label#carnatic} *Mythian* {ch:label#zeitler} *FOGian* {ch:label#dozenal} 

`111110011100` {=ch:111110011100 .ch:Set ch:value}=`3996` {ch:decimal ^^xsd:integer} -  **Koptyllic** {label}. Also known as *FUHian* {ch:label#dozenal} 

`100001011100` {=ch:100001011100 .ch:Set ch:value}=`2140` {ch:decimal ^^xsd:integer} -  **FUJian** {label}.

`110001011100` {=ch:110001011100 .ch:Set ch:value}=`3164` {ch:decimal ^^xsd:integer} -  **Raga Kalakanthi** {label}. Also known as *Bacrimic* {ch:label#zeitler} *FUKian* {ch:label#dozenal} 

`101001011100` {=ch:101001011100 .ch:Set ch:value}=`2652` {ch:decimal ^^xsd:integer} -  **Dadimic** {label}. Also known as *AFRian* {ch:label#dozenal} 

`111001011100` {=ch:111001011100 .ch:Set ch:value}=`3676` {ch:decimal ^^xsd:integer} -  **Locrian 537** {label}. Also known as *Chromatic Dorian* {ch:label#chromatic} *Mela Kanakangi* {ch:label#carnatic} *Raga Kanakambari* {ch:label#carnatic} *Katarian* {ch:label#zeitler} *FUMian* {ch:label#dozenal} *Kanakangi* {ch:label#melakarta} *1st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100101011100` {=ch:100101011100 .ch:Set ch:value}=`2396` {ch:decimal ^^xsd:integer} -  **Stothimic** {label}. Also known as *SPUian* {ch:label#dozenal} 

`110101011100` {=ch:110101011100 .ch:Set ch:value}=`3420` {ch:decimal ^^xsd:integer} -  **Phrygian 7** {label}. Also known as *Mela Senavati* {ch:label#carnatic} *Cenavathi* {ch:label#carnatic} *Raga Senagrani* {ch:label#carnatic} *Malini* {ch:label#carnatic} *Dyptian* {ch:label#zeitler} *FUPian* {ch:label#dozenal} *7th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Senavati* {ch:label#melakarta} 

`101101011100` {=ch:101101011100 .ch:Set ch:value}=`2908` {ch:decimal ^^xsd:integer} -  **Aeolian 7** {label}. Also known as *Mela Jhankaradhvani* {ch:label#carnatic} *Jankaradhvani* {ch:label#carnatic} *Raga Jhankara Bhramavi* {ch:label#carnatic} *Phrorian* {ch:label#zeitler} *FUQian* {ch:label#dozenal} *19th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Jhankaradhwani* {ch:label#melakarta} 

`111101011100` {=ch:111101011100 .ch:Set ch:value}=`3932` {ch:decimal ^^xsd:integer} -  **Aerygyllic** {label}. Also known as *FURian* {ch:label#dozenal} 

`100011011100` {=ch:100011011100 .ch:Set ch:value}=`2268` {ch:decimal ^^xsd:integer} -  **Raga Saravati** {label}. Also known as *Raga Sharavati* {ch:label#carnatic} *Syrimic* {ch:label#zeitler} *FUSian* {ch:label#dozenal} 

`110011011100` {=ch:110011011100 .ch:Set ch:value}=`3292` {ch:decimal ^^xsd:integer} -  **Mela Gayakapriya** {label}. Also known as *Raga Kalakanti* {ch:label#carnatic} *Phrygian Maj7* {ch:label#bedwell} *Romani Hexatonic* {ch:label#exoticisms} *Heptatonic Romani* {ch:label#western} *Modian* {ch:label#zeitler} *FUTian* {ch:label#dozenal} *Gayakapriya* {ch:label#melakarta} *13th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011011100` {=ch:101011011100 .ch:Set ch:value}=`2780` {ch:decimal ^^xsd:integer} -  **Mela Mararanjani** {label}. Also known as *Raga Keseri* {ch:label#carnatic} *Mararancani* {ch:label#carnatic} *Ionian 67* {ch:label#bedwell} *Major Bebop Heptatonic* {ch:label#jazz} *Ionagian* {ch:label#zeitler} *FUVian* {ch:label#dozenal} *Mararanjani* {ch:label#melakarta} *25th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111011011100` {=ch:111011011100 .ch:Set ch:value}=`3804` {ch:decimal ^^xsd:integer} -  **Thogyllic** {label}. Also known as *FUWian* {ch:label#dozenal} 

`100111011100` {=ch:100111011100 .ch:Set ch:value}=`2524` {ch:decimal ^^xsd:integer} -  **Mela Yagapriya** {label}. Also known as *Raga Kalahamsa* {ch:label#carnatic} *Ionian 627* {ch:label#bedwell} *Stoptian* {ch:label#zeitler} *FUXian* {ch:label#dozenal} *Yagapriya* {ch:label#melakarta} *31st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110111011100` {=ch:110111011100 .ch:Set ch:value}=`3548` {ch:decimal ^^xsd:integer} -  **Ionogyllic** {label}. Also known as *FUYian* {ch:label#dozenal} 

`101111011100` {=ch:101111011100 .ch:Set ch:value}=`3036` {ch:decimal ^^xsd:integer} -  **Phronyllic** {label}. Also known as *FUZian* {ch:label#dozenal} 

`111111011100` {=ch:111111011100 .ch:Set ch:value}=`4060` {ch:decimal ^^xsd:integer} -  **Katylygic** {label}. Also known as *FUBian* {ch:label#dozenal} 

`100000111100` {=ch:100000111100 .ch:Set ch:value}=`2108` {ch:decimal ^^xsd:integer} -  **GABian** {label}.

`110000111100` {=ch:110000111100 .ch:Set ch:value}=`3132` {ch:decimal ^^xsd:integer} -  **GACian** {label}.

`101000111100` {=ch:101000111100 .ch:Set ch:value}=`2620` {ch:decimal ^^xsd:integer} -  **Ionothimic** {label}. Also known as *GADian* {ch:label#dozenal} 

`111000111100` {=ch:111000111100 .ch:Set ch:value}=`3644` {ch:decimal ^^xsd:integer} -  **Mela Salaga** {label}. Also known as *Mela Salagam* {ch:label#carnatic} *Alt 5437* {ch:label#bedwell} *Aeolanian* {ch:label#zeitler} *GAFian* {ch:label#dozenal} *Salagam* {ch:label#melakarta} *37th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100100111100` {=ch:100100111100 .ch:Set ch:value}=`2364` {ch:decimal ^^xsd:integer} -  **Ionogimic** {label}. Also known as *GAGian* {ch:label#dozenal} 

`110100111100` {=ch:110100111100 .ch:Set ch:value}=`3388` {ch:decimal ^^xsd:integer} -  **Mela Gavambodhi** {label}. Also known as *Raga Girvani* {ch:label#carnatic} *Gavambodhi* {ch:label#carnatic} *Phrygian 47* {ch:label#bedwell} *Phrygian Major 47* {ch:label#bedwell} *Ladian* {ch:label#zeitler} *GAHian* {ch:label#dozenal} *Gavambhodi* {ch:label#melakarta} *43rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101100111100` {=ch:101100111100 .ch:Set ch:value}=`2876` {ch:decimal ^^xsd:integer} -  **Mela Syamalangi** {label}. Also known as *Raga Shyamalam* {ch:label#carnatic} *Shyamalangi* {ch:label#carnatic} *Aeolian 47* {ch:label#bedwell} *Phryptian* {ch:label#zeitler} *GAJian* {ch:label#dozenal} *Shamalangi* {ch:label#melakarta} *55th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111100111100` {=ch:111100111100 .ch:Set ch:value}=`3900` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 4 Rotation 3** {label}. Also known as *Tcherepnin Octatonic Mode 3* {ch:label#composer} *Katogyllic* {ch:label#zeitler} *GAKian* {ch:label#dozenal} 

`100010111100` {=ch:100010111100 .ch:Set ch:value}=`2236` {ch:decimal ^^xsd:integer} -  **Kocrimic** {label}. Also known as *GALian* {ch:label#dozenal} 

`110010111100` {=ch:110010111100 .ch:Set ch:value}=`3260` {ch:decimal ^^xsd:integer} -  **Mela Dhavalambari** {label}. Also known as *Foulds' Mantra Of Will Scale* {ch:label#composer} *Thogian* {ch:label#zeitler} *GAMian* {ch:label#dozenal} *Dhavalambari* {ch:label#melakarta} *49th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101010111100` {=ch:101010111100 .ch:Set ch:value}=`2748` {ch:decimal ^^xsd:integer} -  **Mela Kantamani** {label}. Also known as *Raga Kuntala* {ch:label#carnatic} *Srutiranjani* {ch:label#carnatic} *Lydian 67* {ch:label#bedwell} *Bacrian* {ch:label#zeitler} *GANian* {ch:label#dozenal} *Kantamani* {ch:label#melakarta} *61st Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111010111100` {=ch:111010111100 .ch:Set ch:value}=`3772` {ch:decimal ^^xsd:integer} -  **Epygyllic** {label}. Also known as *GAPian* {ch:label#dozenal} 

`100110111100` {=ch:100110111100 .ch:Set ch:value}=`2492` {ch:decimal ^^xsd:integer} -  **Mela Sucaritra** {label}. Also known as *Raga Santanamanjari* {ch:label#carnatic} *Chucharithra* {ch:label#carnatic} *Lydian 627* {ch:label#bedwell} *Raptian* {ch:label#zeitler} *GAQian* {ch:label#dozenal} *Sucharitra* {ch:label#melakarta} *67th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110110111100` {=ch:110110111100 .ch:Set ch:value}=`3516` {ch:decimal ^^xsd:integer} -  **Aeraptyllic** {label}. Also known as *GARian* {ch:label#dozenal} 

`101110111100` {=ch:101110111100 .ch:Set ch:value}=`3004` {ch:decimal ^^xsd:integer} -  **Phrolyllic** {label}. Also known as *GASian* {ch:label#dozenal} 

`111110111100` {=ch:111110111100 .ch:Set ch:value}=`4028` {ch:decimal ^^xsd:integer} -  **Aeolygic** {label}. Also known as *GATian* {ch:label#dozenal} 

`100001111100` {=ch:100001111100 .ch:Set ch:value}=`2172` {ch:decimal ^^xsd:integer} -  **GAVian** {label}.

`110001111100` {=ch:110001111100 .ch:Set ch:value}=`3196` {ch:decimal ^^xsd:integer} -  **Lydian 2637** {label}. Also known as *Phrathian* {ch:label#zeitler} *GEWian* {ch:label#dozenal} 

`101001111100` {=ch:101001111100 .ch:Set ch:value}=`2684` {ch:decimal ^^xsd:integer} -  **Lydian 637** {label}. Also known as *Rycrian* {ch:label#zeitler} *GEXian* {ch:label#dozenal} 

`111001111100` {=ch:111001111100 .ch:Set ch:value}=`3708` {ch:decimal ^^xsd:integer} -  **Bylyllic** {label}. Also known as *GEYian* {ch:label#dozenal} 

`100101111100` {=ch:100101111100 .ch:Set ch:value}=`2428` {ch:decimal ^^xsd:integer} -  **Lydian 2367** {label}. Also known as *Badian* {ch:label#zeitler} *GEZian* {ch:label#dozenal} 

`110101111100` {=ch:110101111100 .ch:Set ch:value}=`3452` {ch:decimal ^^xsd:integer} -  **Ionyryllic** {label}. Also known as *GEBian* {ch:label#dozenal} 

`101101111100` {=ch:101101111100 .ch:Set ch:value}=`2940` {ch:decimal ^^xsd:integer} -  **Radyllic** {label}. Also known as *GECian* {ch:label#dozenal} 

`111101111100` {=ch:111101111100 .ch:Set ch:value}=`3964` {ch:decimal ^^xsd:integer} -  **Ionycrygic** {label}. Also known as *GEDian* {ch:label#dozenal} 

`100011111100` {=ch:100011111100 .ch:Set ch:value}=`2300` {ch:decimal ^^xsd:integer} -  **Lydian 6327** {label}. Also known as *Katyptian* {ch:label#zeitler} *GEFian* {ch:label#dozenal} 

`110011111100` {=ch:110011111100 .ch:Set ch:value}=`3324` {ch:decimal ^^xsd:integer} -  **Kycryllic** {label}. Also known as *GEGian* {ch:label#dozenal} 

`101011111100` {=ch:101011111100 .ch:Set ch:value}=`2812` {ch:decimal ^^xsd:integer} -  **Stydyllic** {label}. Also known as *GEHian* {ch:label#dozenal} 

`111011111100` {=ch:111011111100 .ch:Set ch:value}=`3836` {ch:decimal ^^xsd:integer} -  **Ionodygic** {label}. Also known as *GEJian* {ch:label#dozenal} 

`100111111100` {=ch:100111111100 .ch:Set ch:value}=`2556` {ch:decimal ^^xsd:integer} -  **Dythyllic** {label}. Also known as *GEKian* {ch:label#dozenal} 

`110111111100` {=ch:110111111100 .ch:Set ch:value}=`3580` {ch:decimal ^^xsd:integer} -  **Aeranygic** {label}. Also known as *GELian* {ch:label#dozenal} 

`101111111100` {=ch:101111111100 .ch:Set ch:value}=`3068` {ch:decimal ^^xsd:integer} -  **Ladygic** {label}. Also known as *GEMian* {ch:label#dozenal} 

`111111111100` {=ch:111111111100 .ch:Set ch:value}=`4092` {ch:decimal ^^xsd:integer} -  **Chromatic Decamode** {label}. Also known as *Decatonic Chromatic* {ch:label#western} *Dodyllian* {ch:label#zeitler} *GENian* {ch:label#dozenal} 

`100000000010` {=ch:100000000010 .ch:Set ch:value}=`2050` {ch:decimal ^^xsd:integer} -  **Warao Ditonic** {label}. Also known as *Minor Seventh Ditone* {ch:label#intervals} *Tian* {ch:label#dozenal} 

`110000000010` {=ch:110000000010 .ch:Set ch:value}=`3074` {ch:decimal ^^xsd:integer} -  **GEQian** {label}.

`101000000010` {=ch:101000000010 .ch:Set ch:value}=`2562` {ch:decimal ^^xsd:integer} -  **AMPian** {label}.

`111000000010` {=ch:111000000010 .ch:Set ch:value}=`3586` {ch:decimal ^^xsd:integer} -  **GISian** {label}.

`100100000010` {=ch:100100000010 .ch:Set ch:value}=`2306` {ch:decimal ^^xsd:integer} -  **Ute Tritonic** {label}. Also known as *ALLian* {ch:label#dozenal} 

`110100000010` {=ch:110100000010 .ch:Set ch:value}=`3330` {ch:decimal ^^xsd:integer} -  **GIVian** {label}.

`101100000010` {=ch:101100000010 .ch:Set ch:value}=`2818` {ch:decimal ^^xsd:integer} -  **Warao Tetratonic** {label}. Also known as *GIWian* {ch:label#dozenal} 

`111100000010` {=ch:111100000010 .ch:Set ch:value}=`3842` {ch:decimal ^^xsd:integer} -  **GIXian** {label}.

`100010000010` {=ch:100010000010 .ch:Set ch:value}=`2178` {ch:decimal ^^xsd:integer} -  **HITian** {label}.

`110010000010` {=ch:110010000010 .ch:Set ch:value}=`3202` {ch:decimal ^^xsd:integer} -  **GIZian** {label}.

`101010000010` {=ch:101010000010 .ch:Set ch:value}=`2690` {ch:decimal ^^xsd:integer} -  **GIBian** {label}.

`111010000010` {=ch:111010000010 .ch:Set ch:value}=`3714` {ch:decimal ^^xsd:integer} -  **GICian** {label}.

`100110000010` {=ch:100110000010 .ch:Set ch:value}=`2434` {ch:decimal ^^xsd:integer} -  **GIDian** {label}.

`110110000010` {=ch:110110000010 .ch:Set ch:value}=`3458` {ch:decimal ^^xsd:integer} -  **GIFian** {label}.

`101110000010` {=ch:101110000010 .ch:Set ch:value}=`2946` {ch:decimal ^^xsd:integer} -  **GIGian** {label}.

`111110000010` {=ch:111110000010 .ch:Set ch:value}=`3970` {ch:decimal ^^xsd:integer} -  **GIHian** {label}.

`100001000010` {=ch:100001000010 .ch:Set ch:value}=`2114` {ch:decimal ^^xsd:integer} -  **Sansagari** {label}. Also known as *Karen 3 Tone Type 5* {ch:label#southeast_asia} *BOWian* {ch:label#dozenal} 

`110001000010` {=ch:110001000010 .ch:Set ch:value}=`3138` {ch:decimal ^^xsd:integer} -  **GIKian** {label}.

`101001000010` {=ch:101001000010 .ch:Set ch:value}=`2626` {ch:decimal ^^xsd:integer} -  **Karen 4 Tone Type 4** {label}. Also known as *GILian* {ch:label#dozenal} 

`111001000010` {=ch:111001000010 .ch:Set ch:value}=`3650` {ch:decimal ^^xsd:integer} -  **GOMian** {label}.

`100101000010` {=ch:100101000010 .ch:Set ch:value}=`2370` {ch:decimal ^^xsd:integer} -  **Karen 4 Tone Type 1** {label}. Also known as *GONian* {ch:label#dozenal} 

`110101000010` {=ch:110101000010 .ch:Set ch:value}=`3394` {ch:decimal ^^xsd:integer} -  **GOPian** {label}.

`101101000010` {=ch:101101000010 .ch:Set ch:value}=`2882` {ch:decimal ^^xsd:integer} -  **GOQian** {label}.

`111101000010` {=ch:111101000010 .ch:Set ch:value}=`3906` {ch:decimal ^^xsd:integer} -  **GORian** {label}.

`100011000010` {=ch:100011000010 .ch:Set ch:value}=`2242` {ch:decimal ^^xsd:integer} -  **GOSian** {label}.

`110011000010` {=ch:110011000010 .ch:Set ch:value}=`3266` {ch:decimal ^^xsd:integer} -  **GOTian** {label}.

`101011000010` {=ch:101011000010 .ch:Set ch:value}=`2754` {ch:decimal ^^xsd:integer} -  **GOVian** {label}.

`111011000010` {=ch:111011000010 .ch:Set ch:value}=`3778` {ch:decimal ^^xsd:integer} -  **GOWian** {label}.

`100111000010` {=ch:100111000010 .ch:Set ch:value}=`2498` {ch:decimal ^^xsd:integer} -  **GOXian** {label}.

`110111000010` {=ch:110111000010 .ch:Set ch:value}=`3522` {ch:decimal ^^xsd:integer} -  **GOYian** {label}.

`101111000010` {=ch:101111000010 .ch:Set ch:value}=`3010` {ch:decimal ^^xsd:integer} -  **GOZian** {label}.

`111111000010` {=ch:111111000010 .ch:Set ch:value}=`4034` {ch:decimal ^^xsd:integer} -  **Infra-Alt 576** {label}. Also known as *GOBian* {ch:label#dozenal} 

`100000100010` {=ch:100000100010 .ch:Set ch:value}=`2082` {ch:decimal ^^xsd:integer} -  **GOCian** {label}.

`110000100010` {=ch:110000100010 .ch:Set ch:value}=`3106` {ch:decimal ^^xsd:integer} -  **PEDian** {label}.

`101000100010` {=ch:101000100010 .ch:Set ch:value}=`2594` {ch:decimal ^^xsd:integer} -  **Lydic** {label}. Also known as *GOFian* {ch:label#dozenal} 

`111000100010` {=ch:111000100010 .ch:Set ch:value}=`3618` {ch:decimal ^^xsd:integer} -  **Phrythitonic** {label}. Also known as *GOGian* {ch:label#dozenal} 

`100100100010` {=ch:100100100010 .ch:Set ch:value}=`2338` {ch:decimal ^^xsd:integer} -  **Aeraphic** {label}. Also known as *HAFian* {ch:label#dozenal} 

`110100100010` {=ch:110100100010 .ch:Set ch:value}=`3362` {ch:decimal ^^xsd:integer} -  **Dyritonic** {label}. Also known as *GUJian* {ch:label#dozenal} 

`101100100010` {=ch:101100100010 .ch:Set ch:value}=`2850` {ch:decimal ^^xsd:integer} -  **Stothitonic** {label}. Also known as *AMOian* {ch:label#dozenal} 

`111100100010` {=ch:111100100010 .ch:Set ch:value}=`3874` {ch:decimal ^^xsd:integer} -  **Lynimic** {label}. Also known as *GULian* {ch:label#dozenal} 

`100010100010` {=ch:100010100010 .ch:Set ch:value}=`2210` {ch:decimal ^^xsd:integer} -  **Messiaen Truncated Mode 6 Inverse** {label}. Also known as *T6 First Rotation* {ch:label#messiaen} *Messiaen 6th Mode Truncated Inversed* {ch:label#messiaen} *Stathic* {ch:label#zeitler} *OPHian* {ch:label#dozenal} 

`110010100010` {=ch:110010100010 .ch:Set ch:value}=`3234` {ch:decimal ^^xsd:integer} -  **Mogitonic** {label}. Also known as *GUNian* {ch:label#dozenal} 

`101010100010` {=ch:101010100010 .ch:Set ch:value}=`2722` {ch:decimal ^^xsd:integer} -  **Kataditonic** {label}. Also known as *GUPian* {ch:label#dozenal} 

`111010100010` {=ch:111010100010 .ch:Set ch:value}=`3746` {ch:decimal ^^xsd:integer} -  **Sycrimic** {label}. Also known as *GUQian* {ch:label#dozenal} 

`100110100010` {=ch:100110100010 .ch:Set ch:value}=`2466` {ch:decimal ^^xsd:integer} -  **Locrian Pentatonic 2** {label}. Also known as *Aeronitonic* {ch:label#zeitler} *GURian* {ch:label#dozenal} 

`110110100010` {=ch:110110100010 .ch:Set ch:value}=`3490` {ch:decimal ^^xsd:integer} -  **Superlocrian Hexamirror** {label}. Also known as *Locrimic* {ch:label#zeitler} *GUSian* {ch:label#dozenal} 

`101110100010` {=ch:101110100010 .ch:Set ch:value}=`2978` {ch:decimal ^^xsd:integer} -  **Raptimic** {label}. Also known as *GUTian* {ch:label#dozenal} 

`111110100010` {=ch:111110100010 .ch:Set ch:value}=`4002` {ch:decimal ^^xsd:integer} -  **Infra-Alt 567** {label}. Also known as *Rarian* {ch:label#zeitler} *GUVian* {ch:label#dozenal} 

`100001100010` {=ch:100001100010 .ch:Set ch:value}=`2146` {ch:decimal ^^xsd:integer} -  **GUWian** {label}.

`110001100010` {=ch:110001100010 .ch:Set ch:value}=`3170` {ch:decimal ^^xsd:integer} -  **Iwato** {label}. Also known as *Lanitonic* {ch:label#zeitler} *GUXian* {ch:label#dozenal} 

`101001100010` {=ch:101001100010 .ch:Set ch:value}=`2658` {ch:decimal ^^xsd:integer} -  **Ionaritonic** {label}. Also known as *GUYian* {ch:label#dozenal} 

`111001100010` {=ch:111001100010 .ch:Set ch:value}=`3682` {ch:decimal ^^xsd:integer} -  **Eparimic** {label}. Also known as *GUZian* {ch:label#dozenal} 

`100101100010` {=ch:100101100010 .ch:Set ch:value}=`2402` {ch:decimal ^^xsd:integer} -  **Raga Jayakauns** {label}. Also known as *Locrian Pentatonic* {ch:label#western} *Phrynitonic* {ch:label#zeitler} *GUBian* {ch:label#dozenal} 

`110101100010` {=ch:110101100010 .ch:Set ch:value}=`3426` {ch:decimal ^^xsd:integer} -  **Honchoshi Plagal Form** {label}. Also known as *Iwatochôshi* {ch:label#japanese} *Plagal Honchôshi* {ch:label#japanese} *Thocrimic* {ch:label#zeitler} *HABian* {ch:label#dozenal} 

`101101100010` {=ch:101101100010 .ch:Set ch:value}=`2914` {ch:decimal ^^xsd:integer} -  **Stycrimic** {label}. Also known as *HACian* {ch:label#dozenal} 

`111101100010` {=ch:111101100010 .ch:Set ch:value}=`3938` {ch:decimal ^^xsd:integer} -  **Alt 3456** {label}. Also known as *Katolian* {ch:label#zeitler} *HADian* {ch:label#dozenal} 

`100011100010` {=ch:100011100010 .ch:Set ch:value}=`2274` {ch:decimal ^^xsd:integer} -  **Stonitonic** {label}. Also known as *BRUian* {ch:label#dozenal} 

`110011100010` {=ch:110011100010 .ch:Set ch:value}=`3298` {ch:decimal ^^xsd:integer} -  **Aerygimic** {label}. Also known as *HAGian* {ch:label#dozenal} 

`101011100010` {=ch:101011100010 .ch:Set ch:value}=`2786` {ch:decimal ^^xsd:integer} -  **Rynimic** {label}. Also known as *HAHian* {ch:label#dozenal} 

`111011100010` {=ch:111011100010 .ch:Set ch:value}=`3810` {ch:decimal ^^xsd:integer} -  **Alt 356** {label}. Also known as *Styrian* {ch:label#zeitler} *HAJian* {ch:label#dozenal} 

`100111100010` {=ch:100111100010 .ch:Set ch:value}=`2530` {ch:decimal ^^xsd:integer} -  **Zygimic** {label}. Also known as *HAKian* {ch:label#dozenal} 

`110111100010` {=ch:110111100010 .ch:Set ch:value}=`3554` {ch:decimal ^^xsd:integer} -  **Alt 56** {label}. Also known as *Epynian* {ch:label#zeitler} *HALian* {ch:label#dozenal} 

`101111100010` {=ch:101111100010 .ch:Set ch:value}=`3042` {ch:decimal ^^xsd:integer} -  **Alt 256** {label}. Also known as *Bydian* {ch:label#zeitler} *HAMian* {ch:label#dozenal} 

`111111100010` {=ch:111111100010 .ch:Set ch:value}=`4066` {ch:decimal ^^xsd:integer} -  **Mythyllic** {label}. Also known as *HANian* {ch:label#dozenal} 

`100000010010` {=ch:100000010010 .ch:Set ch:value}=`2066` {ch:decimal ^^xsd:integer} -  **CHOian** {label}.

`110000010010` {=ch:110000010010 .ch:Set ch:value}=`3090` {ch:decimal ^^xsd:integer} -  **ADWian** {label}.

`101000010010` {=ch:101000010010 .ch:Set ch:value}=`2578` {ch:decimal ^^xsd:integer} -  **ALKian** {label}.

`111000010010` {=ch:111000010010 .ch:Set ch:value}=`3602` {ch:decimal ^^xsd:integer} -  **HASian** {label}.

`100100010010` {=ch:100100010010 .ch:Set ch:value}=`2322` {ch:decimal ^^xsd:integer} -  **Bi Yu** {label}. Also known as *Minor Seventh* {ch:label#chords} *Kmhmu 4 Tone Type 1* {ch:label#southeast_asia} *Eporic* {ch:label#zeitler} *RADian* {ch:label#dozenal} 

`110100010010` {=ch:110100010010 .ch:Set ch:value}=`3346` {ch:decimal ^^xsd:integer} -  **Raga Rukmangi** {label}. Also known as *Pagitonic* {ch:label#zeitler} *HAVian* {ch:label#dozenal} 

`101100010010` {=ch:101100010010 .ch:Set ch:value}=`2834` {ch:decimal ^^xsd:integer} -  **Gycritonic** {label}. Also known as *HEWian* {ch:label#dozenal} 

`111100010010` {=ch:111100010010 .ch:Set ch:value}=`3858` {ch:decimal ^^xsd:integer} -  **Aerodimic** {label}. Also known as *OBLian* {ch:label#dozenal} 

`100010010010` {=ch:100010010010 .ch:Set ch:value}=`2194` {ch:decimal ^^xsd:integer} -  **Raga Mahathi** {label}. Also known as *Antara Kaishiaki* {ch:label#carnatic} *Dominant Seventh* {ch:label#chords} *Daric* {ch:label#zeitler} *DOMian* {ch:label#dozenal} 

`110010010010` {=ch:110010010010 .ch:Set ch:value}=`3218` {ch:decimal ^^xsd:integer} -  **Raga Manaranjani I** {label}. Also known as *Loptitonic* {ch:label#zeitler} *HEZian* {ch:label#dozenal} 

`101010010010` {=ch:101010010010 .ch:Set ch:value}=`2706` {ch:decimal ^^xsd:integer} -  **Dominant Pentatonic** {label}. Also known as *Phropitonic* {ch:label#zeitler} *HEBian* {ch:label#dozenal} 

`111010010010` {=ch:111010010010 .ch:Set ch:value}=`3730` {ch:decimal ^^xsd:integer} -  **Epycrimic** {label}. Also known as *HECian* {ch:label#dozenal} 

`100110010010` {=ch:100110010010 .ch:Set ch:value}=`2450` {ch:decimal ^^xsd:integer} -  **Garitonic** {label}. Also known as *HEDian* {ch:label#dozenal} 

`110110010010` {=ch:110110010010 .ch:Set ch:value}=`3474` {ch:decimal ^^xsd:integer} -  **Sonimic** {label}. Also known as *HEFian* {ch:label#dozenal} 

`101110010010` {=ch:101110010010 .ch:Set ch:value}=`2962` {ch:decimal ^^xsd:integer} -  **Katagimic** {label}. Also known as *HEGian* {ch:label#dozenal} 

`111110010010` {=ch:111110010010 .ch:Set ch:value}=`3986` {ch:decimal ^^xsd:integer} -  **Infra-Alt 57** {label}. Also known as *Sadian* {ch:label#zeitler} *HEHian* {ch:label#dozenal} 

`100001010010` {=ch:100001010010 .ch:Set ch:value}=`2130` {ch:decimal ^^xsd:integer} -  **Genus Primum Inverse** {label}. Also known as *Kmhmu 4 Tone Type 3* {ch:label#southeast_asia} *HEJian* {ch:label#dozenal} 

`110001010010` {=ch:110001010010 .ch:Set ch:value}=`3154` {ch:decimal ^^xsd:integer} -  **Kokin-joshi** {label}. Also known as *Miyakobushi* {ch:label#japanese} *Han-Iwato* {ch:label#japanese} *In Sen* {ch:label#japanese} *Insen* {ch:label#japanese} *Raga Vibhavari* {ch:label#carnatic} *Bairagi* {ch:label#carnatic} *Lasaki* {ch:label#carnatic} *Thalitonic* {ch:label#zeitler} *TROian* {ch:label#dozenal} 

`101001010010` {=ch:101001010010 .ch:Set ch:value}=`2642` {ch:decimal ^^xsd:integer} -  **Suspended Pentatonic** {label}. Also known as *Minor Pentatonic Type 2* {ch:label#western} *Meh* {ch:label#egyptian} *Raga Madhyamavati* {ch:label#carnatic} *Madhumad Sarang* {ch:label#carnatic} *Madhmad Sarang* {ch:label#carnatic} *Megh* {ch:label#carnatic} *Egyptian* {ch:label#exoticisms} *Shang* {ch:label#chinese} *Shāngdiào* {ch:label#chinese} *Rui Bin* {ch:label#chinese} *Jin Yu* {ch:label#chinese} *Qing Yu* {ch:label#chinese} *Yo* {ch:label#japanese} *Ngu Cung Dao* {ch:label#vietnamese} *Yematebela Wofe* {ch:label#ethiopian} *Khmer Pentatonic 2* {ch:label#southeast_asia} *Kmhmu 5 Tone Type 1* {ch:label#southeast_asia} *Thaptitonic* {ch:label#zeitler} *HELian* {ch:label#dozenal} 

`111001010010` {=ch:111001010010 .ch:Set ch:value}=`3666` {ch:decimal ^^xsd:integer} -  **Pyrimic** {label}. Also known as *HEMian* {ch:label#dozenal} 

`100101010010` {=ch:100101010010 .ch:Set ch:value}=`2386` {ch:decimal ^^xsd:integer} -  **Minor Pentatonic** {label}. Also known as *Minor Pentatonic Type 1* {ch:label#western} *Bati* {ch:label#ethiopian} *Batti Minor* {ch:label#ethiopian} *Blues Pentatonic* {ch:label#jazz} *Raga Dhani* {ch:label#carnatic} *Abheri* {ch:label#carnatic} *Udhayaravi Chandrika* {ch:label#unknown} *Nam* {ch:label#unknown} *Northern Sa mac* {ch:label#unknown} *Qing Shang* {ch:label#chinese} *Gu Xian* {ch:label#chinese} *Jia Zhong* {ch:label#chinese} *Yu* {ch:label#chinese} *Yùdiào* {ch:label#chinese} *P'yongjo-kyemyonjo* {ch:label#korean} *Min'yō* {ch:label#japanese} *Lai Yai* {ch:label#vietnamese} *Lai Noi* {ch:label#vietnamese} *Peruvian Pentatonic 2* {ch:label#exoticisms} *Karen 5 Tone Type 1* {ch:label#southeast_asia} *Akha 5 Tone Type 2* {ch:label#southeast_asia} *Khmer Pentatonic 5* {ch:label#southeast_asia} *Shan Lumjou 5 Tone Type 2* {ch:label#southeast_asia} *Yao* {ch:label#thailand} *Rocritonic* {ch:label#zeitler} *WARian* {ch:label#dozenal} 

`110101010010` {=ch:110101010010 .ch:Set ch:value}=`3410` {ch:decimal ^^xsd:integer} -  **Raga Gandharavam** {label}. Also known as *Sabai Silt* {ch:label#ethiopian} *Khmer Hexatonic 4* {ch:label#southeast_asia} *Sarimic* {ch:label#zeitler} *OPSian* {ch:label#dozenal} 

`101101010010` {=ch:101101010010 .ch:Set ch:value}=`2898` {ch:decimal ^^xsd:integer} -  **Minor Hexatonic** {label}. Also known as *Raga Manirangu* {ch:label#carnatic} *Nayaki* {ch:label#carnatic} *Pushpalithika* {ch:label#carnatic} *Puspalatika* {ch:label#carnatic} *Suha Sughrai* {ch:label#carnatic} *Palasi* {ch:label#hindustani} *Eskimo Hexatonic 1* {ch:label#exoticisms} *Khmer Hexatonic 2* {ch:label#southeast_asia} *Rocrimic* {ch:label#zeitler} *STUian* {ch:label#dozenal} 

`111101010010` {=ch:111101010010 .ch:Set ch:value}=`3922` {ch:decimal ^^xsd:integer} -  **Alt 3456** {label}. Also known as *Magian* {ch:label#zeitler} *HIRian* {ch:label#dozenal} 

`100011010010` {=ch:100011010010 .ch:Set ch:value}=`2258` {ch:decimal ^^xsd:integer} -  **Mixolydian Pentatonic** {label}. Also known as *Nam ai* {ch:label#vietnamese} *Oan* {ch:label#vietnamese} *Raga Savethri* {ch:label#carnatic} *Hkunithanji* {ch:label#myanmar} *Aeracritonic* {ch:label#zeitler} *HISian* {ch:label#dozenal} 

`110011010010` {=ch:110011010010 .ch:Set ch:value}=`3282` {ch:decimal ^^xsd:integer} -  **Pagimic** {label}. Also known as *SPOian* {ch:label#dozenal} 

`101011010010` {=ch:101011010010 .ch:Set ch:value}=`2770` {ch:decimal ^^xsd:integer} -  **Raga Siva Kambhoji** {label}. Also known as *Vivardhini* {ch:label#carnatic} *Andhali* {ch:label#hindustani} *Ionycrimic* {ch:label#zeitler} *HIVian* {ch:label#dozenal} 

`111011010010` {=ch:111011010010 .ch:Set ch:value}=`3794` {ch:decimal ^^xsd:integer} -  **Alt 356** {label}. Also known as *Aeoloptian* {ch:label#zeitler} *HIWian* {ch:label#dozenal} 

`100111010010` {=ch:100111010010 .ch:Set ch:value}=`2514` {ch:decimal ^^xsd:integer} -  **Raga Bhanumanjari** {label}. Also known as *Jog* {ch:label#carnatic} *Ionynimic* {ch:label#zeitler} *HIXian* {ch:label#dozenal} 

`110111010010` {=ch:110111010010 .ch:Set ch:value}=`3538` {ch:decimal ^^xsd:integer} -  **Ceiling Scale** {label}. Also known as *Alt 56* {ch:label#bedwell} *Zadian* {ch:label#zeitler} *HIYian* {ch:label#dozenal} 

`101111010010` {=ch:101111010010 .ch:Set ch:value}=`3026` {ch:decimal ^^xsd:integer} -  **Alt 256** {label}. Also known as *Gyrian* {ch:label#zeitler} *HIZian* {ch:label#dozenal} 

`111111010010` {=ch:111111010010 .ch:Set ch:value}=`4050` {ch:decimal ^^xsd:integer} -  **Aeolanyllic** {label}. Also known as *HIBian* {ch:label#dozenal} 

`100000110010` {=ch:100000110010 .ch:Set ch:value}=`2098` {ch:decimal ^^xsd:integer} -  **HICian** {label}.

`110000110010` {=ch:110000110010 .ch:Set ch:value}=`3122` {ch:decimal ^^xsd:integer} -  **HIDian** {label}.

`101000110010` {=ch:101000110010 .ch:Set ch:value}=`2610` {ch:decimal ^^xsd:integer} -  **Epyritonic** {label}. Also known as *HIFian* {ch:label#dozenal} 

`111000110010` {=ch:111000110010 .ch:Set ch:value}=`3634` {ch:decimal ^^xsd:integer} -  **Phryptimic** {label}. Also known as *HIGian* {ch:label#dozenal} 

`100100110010` {=ch:100100110010 .ch:Set ch:value}=`2354` {ch:decimal ^^xsd:integer} -  **Raga Samudhra Priya** {label}. Also known as *Madhukauns* {ch:label#carnatic} *Lyditonic* {ch:label#zeitler} *HIHian* {ch:label#dozenal} 

`110100110010` {=ch:110100110010 .ch:Set ch:value}=`3378` {ch:decimal ^^xsd:integer} -  **Thacrimic** {label}. Also known as *HIJian* {ch:label#dozenal} 

`101100110010` {=ch:101100110010 .ch:Set ch:value}=`2866` {ch:decimal ^^xsd:integer} -  **Raga Simharava** {label}. Also known as *Raga Sinharavam* {ch:label#carnatic} *Gopikatilaka* {ch:label#carnatic} *Ragimic* {ch:label#zeitler} *HIKian* {ch:label#dozenal} 

`111100110010` {=ch:111100110010 .ch:Set ch:value}=`3890` {ch:decimal ^^xsd:integer} -  **Alt 346** {label}. Also known as *Logian* {ch:label#zeitler} *HILian* {ch:label#dozenal} 

`100010110010` {=ch:100010110010 .ch:Set ch:value}=`2226` {ch:decimal ^^xsd:integer} -  **Ionoditonic** {label}. Also known as *HOMian* {ch:label#dozenal} 

`110010110010` {=ch:110010110010 .ch:Set ch:value}=`3250` {ch:decimal ^^xsd:integer} -  **Tritone Scale** {label}. Also known as *Messiaen Truncated Mode 2* {ch:label#messiaen} *T5 First Rotation* {ch:label#messiaen} *Messiaen Mode 2 Truncation 1 Rotation 2* {ch:label#messiaen} *Raga Indupriya* {ch:label#carnatic} *Stylimic* {ch:label#zeitler} *HONian* {ch:label#dozenal} 

`101010110010` {=ch:101010110010 .ch:Set ch:value}=`2738` {ch:decimal ^^xsd:integer} -  **Salimic** {label}. Also known as *HOPian* {ch:label#dozenal} 

`111010110010` {=ch:111010110010 .ch:Set ch:value}=`3762` {ch:decimal ^^xsd:integer} -  **Alt 36** {label}. Also known as *Epaptian* {ch:label#zeitler} *HOQian* {ch:label#dozenal} 

`100110110010` {=ch:100110110010 .ch:Set ch:value}=`2482` {ch:decimal ^^xsd:integer} -  **Pygimic** {label}. Also known as *GUHian* {ch:label#dozenal} 

`110110110010` {=ch:110110110010 .ch:Set ch:value}=`3506` {ch:decimal ^^xsd:integer} -  **Alt 6** {label}. Also known as *Epylian* {ch:label#zeitler} *HOSian* {ch:label#dozenal} 

`101110110010` {=ch:101110110010 .ch:Set ch:value}=`2994` {ch:decimal ^^xsd:integer} -  **Alt 26** {label}. Also known as *Lathian* {ch:label#zeitler} *BUPian* {ch:label#dozenal} 

`111110110010` {=ch:111110110010 .ch:Set ch:value}=`4018` {ch:decimal ^^xsd:integer} -  **Mygyllic** {label}. Also known as *HOVian* {ch:label#dozenal} 

`100001110010` {=ch:100001110010 .ch:Set ch:value}=`2162` {ch:decimal ^^xsd:integer} -  **HOWian** {label}.

`110001110010` {=ch:110001110010 .ch:Set ch:value}=`3186` {ch:decimal ^^xsd:integer} -  **Sylimic** {label}. Also known as *HOXian* {ch:label#dozenal} 

`101001110010` {=ch:101001110010 .ch:Set ch:value}=`2674` {ch:decimal ^^xsd:integer} -  **Zolimic** {label}. Also known as *HOYian* {ch:label#dozenal} 

`111001110010` {=ch:111001110010 .ch:Set ch:value}=`3698` {ch:decimal ^^xsd:integer} -  **Locrian 36** {label}. Also known as *Chromatic Mixolydian* {ch:label#chromatic} *Sogian* {ch:label#zeitler} *HOZian* {ch:label#dozenal} 

`100101110010` {=ch:100101110010 .ch:Set ch:value}=`2418` {ch:decimal ^^xsd:integer} -  **Minor Blues** {label}. Also known as *Blues Scale* {ch:label#jazz} *Blues* {ch:label#jazz} *Hexatonic Blues* {ch:label#western} *Raga Nileshwari* {ch:label#carnatic} *Aeolyphimic* {ch:label#zeitler} *HOBian* {ch:label#dozenal} 

`110101110010` {=ch:110101110010 .ch:Set ch:value}=`3442` {ch:decimal ^^xsd:integer} -  **Locrian 6** {label}. Also known as *Stadian* {ch:label#zeitler} *HOCian* {ch:label#dozenal} 

`101101110010` {=ch:101101110010 .ch:Set ch:value}=`2930` {ch:decimal ^^xsd:integer} -  **Aeolian 56** {label}. Also known as *Modified Blues* {ch:label#jazz} *Aeodian* {ch:label#zeitler} *HODian* {ch:label#dozenal} 

`111101110010` {=ch:111101110010 .ch:Set ch:value}=`3954` {ch:decimal ^^xsd:integer} -  **Stynyllic** {label}. Also known as *HOFian* {ch:label#dozenal} 

`100011110010` {=ch:100011110010 .ch:Set ch:value}=`2290` {ch:decimal ^^xsd:integer} -  **Pynimic** {label}. Also known as *HOGian* {ch:label#dozenal} 

`110011110010` {=ch:110011110010 .ch:Set ch:value}=`3314` {ch:decimal ^^xsd:integer} -  **Locrian 36** {label}. Also known as *Katynian* {ch:label#zeitler} *HUHian* {ch:label#dozenal} 

`101011110010` {=ch:101011110010 .ch:Set ch:value}=`2802` {ch:decimal ^^xsd:integer} -  **Major Locrian 6** {label}. Also known as *Katythian* {ch:label#zeitler} *HUJian* {ch:label#dozenal} 

`111011110010` {=ch:111011110010 .ch:Set ch:value}=`3826` {ch:decimal ^^xsd:integer} -  **Kolyllic** {label}. Also known as *HUKian* {ch:label#dozenal} 

`100111110010` {=ch:100111110010 .ch:Set ch:value}=`2546` {ch:decimal ^^xsd:integer} -  **Dominant 526** {label}. Also known as *Heptatonic Blues* {ch:label#western} *Ronian* {ch:label#zeitler} *HULian* {ch:label#dozenal} 

`110111110010` {=ch:110111110010 .ch:Set ch:value}=`3570` {ch:decimal ^^xsd:integer} -  **Stagyllic** {label}. Also known as *HUMian* {ch:label#dozenal} 

`101111110010` {=ch:101111110010 .ch:Set ch:value}=`3058` {ch:decimal ^^xsd:integer} -  **Zadyllic** {label}. Also known as *HUNian* {ch:label#dozenal} 

`111111110010` {=ch:111111110010 .ch:Set ch:value}=`4082` {ch:decimal ^^xsd:integer} -  **Sarygic** {label}. Also known as *HUPian* {ch:label#dozenal} 

`100000001010` {=ch:100000001010 .ch:Set ch:value}=`2058` {ch:decimal ^^xsd:integer} -  **HUQian** {label}.

`110000001010` {=ch:110000001010 .ch:Set ch:value}=`3082` {ch:decimal ^^xsd:integer} -  **HURian** {label}.

`101000001010` {=ch:101000001010 .ch:Set ch:value}=`2570` {ch:decimal ^^xsd:integer} -  **HUSian** {label}.

`111000001010` {=ch:111000001010 .ch:Set ch:value}=`3594` {ch:decimal ^^xsd:integer} -  **HUTian** {label}.

`100100001010` {=ch:100100001010 .ch:Set ch:value}=`2314` {ch:decimal ^^xsd:integer} -  **HUVian** {label}.

`110100001010` {=ch:110100001010 .ch:Set ch:value}=`3338` {ch:decimal ^^xsd:integer} -  **HUWian** {label}.

`101100001010` {=ch:101100001010 .ch:Set ch:value}=`2826` {ch:decimal ^^xsd:integer} -  **HUXian** {label}.

`111100001010` {=ch:111100001010 .ch:Set ch:value}=`3850` {ch:decimal ^^xsd:integer} -  **HUYian** {label}.

`100010001010` {=ch:100010001010 .ch:Set ch:value}=`2186` {ch:decimal ^^xsd:integer} -  **Aeolic** {label}. Also known as *BOGian* {ch:label#dozenal} 

`110010001010` {=ch:110010001010 .ch:Set ch:value}=`3210` {ch:decimal ^^xsd:integer} -  **Aerophitonic** {label}. Also known as *HUBian* {ch:label#dozenal} 

`101010001010` {=ch:101010001010 .ch:Set ch:value}=`2698` {ch:decimal ^^xsd:integer} -  **Koditonic** {label}. Also known as *ITWian* {ch:label#dozenal} 

`111010001010` {=ch:111010001010 .ch:Set ch:value}=`3722` {ch:decimal ^^xsd:integer} -  **Epolimic** {label}. Also known as *ILKian* {ch:label#dozenal} 

`100110001010` {=ch:100110001010 .ch:Set ch:value}=`2442` {ch:decimal ^^xsd:integer} -  **Dynitonic** {label}. Also known as *IPHian* {ch:label#dozenal} 

`110110001010` {=ch:110110001010 .ch:Set ch:value}=`3466` {ch:decimal ^^xsd:integer} -  **Katorimic** {label}. Also known as *IBOian* {ch:label#dozenal} 

`101110001010` {=ch:101110001010 .ch:Set ch:value}=`2954` {ch:decimal ^^xsd:integer} -  **Pogimic** {label}. Also known as *IBUian* {ch:label#dozenal} 

`111110001010` {=ch:111110001010 .ch:Set ch:value}=`3978` {ch:decimal ^^xsd:integer} -  **Alt 345** {label}. Also known as *Bynian* {ch:label#zeitler} *ITHian* {ch:label#dozenal} 

`100001001010` {=ch:100001001010 .ch:Set ch:value}=`2122` {ch:decimal ^^xsd:integer} -  **Akha 4 Tone Type 2** {label}. Also known as *Lahuzu 4 Tone Type 5* {ch:label#southeast_asia} *Genus Primum Inverse* {ch:label#western} *IPLian* {ch:label#dozenal} 

`110001001010` {=ch:110001001010 .ch:Set ch:value}=`3146` {ch:decimal ^^xsd:integer} -  **Pyritonic** {label}. Also known as *IBSian* {ch:label#dozenal} 

`101001001010` {=ch:101001001010 .ch:Set ch:value}=`2634` {ch:decimal ^^xsd:integer} -  **Chaio** {label}. Also known as *Staditonic* {ch:label#zeitler} *ICOian* {ch:label#dozenal} 

`111001001010` {=ch:111001001010 .ch:Set ch:value}=`3658` {ch:decimal ^^xsd:integer} -  **Phronimic** {label}. Also known as *ICUian* {ch:label#dozenal} 

`100101001010` {=ch:100101001010 .ch:Set ch:value}=`2378` {ch:decimal ^^xsd:integer} -  **Blues Minor** {label}. Also known as *Jue* {ch:label#chinese} *Màn Gong* {ch:label#chinese} *Juédiào* {ch:label#chinese} *Quan Ming* {ch:label#unknown} *Yi Ze* {ch:label#unknown} *Jiao* {ch:label#unknown} *Shegaye* {ch:label#ethiopian} *Phrygian Pentatonic* {ch:label#western} *Khmer Pentatonic 3* {ch:label#southeast_asia} *Akha 5 Tone Type 3* {ch:label#southeast_asia} *Raga Malkauns* {ch:label#carnatic} *Raga Malakosh* {ch:label#carnatic} *Raga Hindola* {ch:label#carnatic} *Epathitonic* {ch:label#zeitler} *BENian* {ch:label#dozenal} 

`110101001010` {=ch:110101001010 .ch:Set ch:value}=`3402` {ch:decimal ^^xsd:integer} -  **Ritsu** {label}. Also known as *Ritsu Onkai* {ch:label#japanese} *Raga Suddha Todi* {ch:label#carnatic} *Eporimic* {ch:label#zeitler} *IRMian* {ch:label#dozenal} 

`101101001010` {=ch:101101001010 .ch:Set ch:value}=`2890` {ch:decimal ^^xsd:integer} -  **Phradimic** {label}. Also known as *IBRian* {ch:label#dozenal} 

`111101001010` {=ch:111101001010 .ch:Set ch:value}=`3914` {ch:decimal ^^xsd:integer} -  **Alt 345** {label}. Also known as *Zalian* {ch:label#zeitler} *IDOian* {ch:label#dozenal} 

`100011001010` {=ch:100011001010 .ch:Set ch:value}=`2250` {ch:decimal ^^xsd:integer} -  **Epygitonic** {label}. Also known as *IDUian* {ch:label#dozenal} 

`110011001010` {=ch:110011001010 .ch:Set ch:value}=`3274` {ch:decimal ^^xsd:integer} -  **Raga Vasantabhairavi** {label}. Also known as *Dolimic* {ch:label#zeitler} *IRFian* {ch:label#dozenal} 

`101011001010` {=ch:101011001010 .ch:Set ch:value}=`2762` {ch:decimal ^^xsd:integer} -  **Lyptimic** {label}. Also known as *ITTian* {ch:label#dozenal} 

`111011001010` {=ch:111011001010 .ch:Set ch:value}=`3786` {ch:decimal ^^xsd:integer} -  **Elephant Scale** {label}. Also known as *Alt 35* {ch:label#bedwell} *Aeralian* {ch:label#zeitler} *IBBian* {ch:label#dozenal} 

`100111001010` {=ch:100111001010 .ch:Set ch:value}=`2506` {ch:decimal ^^xsd:integer} -  **Epogimic** {label}. Also known as *IFOian* {ch:label#dozenal} 

`110111001010` {=ch:110111001010 .ch:Set ch:value}=`3530` {ch:decimal ^^xsd:integer} -  **Alt 5** {label}. Also known as *Kycrian* {ch:label#zeitler} *IFUian* {ch:label#dozenal} 

`101111001010` {=ch:101111001010 .ch:Set ch:value}=`3018` {ch:decimal ^^xsd:integer} -  **Alt 25** {label}. Also known as *Madian* {ch:label#zeitler} *ICLian* {ch:label#dozenal} 

`111111001010` {=ch:111111001010 .ch:Set ch:value}=`4042` {ch:decimal ^^xsd:integer} -  **Zalyllic** {label}. Also known as *IRTian* {ch:label#dozenal} 

`100000101010` {=ch:100000101010 .ch:Set ch:value}=`2090` {ch:decimal ^^xsd:integer} -  **ISKian** {label}.

`110000101010` {=ch:110000101010 .ch:Set ch:value}=`3114` {ch:decimal ^^xsd:integer} -  **IGOian** {label}.

`101000101010` {=ch:101000101010 .ch:Set ch:value}=`2602` {ch:decimal ^^xsd:integer} -  **Tholitonic** {label}. Also known as *IGUian* {ch:label#dozenal} 

`111000101010` {=ch:111000101010 .ch:Set ch:value}=`3626` {ch:decimal ^^xsd:integer} -  **Aeraptimic** {label}. Also known as *IFFian* {ch:label#dozenal} 

`100100101010` {=ch:100100101010 .ch:Set ch:value}=`2346` {ch:decimal ^^xsd:integer} -  **Raga Harikauns** {label}. Also known as *Chin* {ch:label#unknown} *Kataritonic* {ch:label#zeitler} *ISTian* {ch:label#dozenal} 

`110100101010` {=ch:110100101010 .ch:Set ch:value}=`3370` {ch:decimal ^^xsd:integer} -  **Aeolorimic** {label}. Also known as *IPPian* {ch:label#dozenal} 

`101100101010` {=ch:101100101010 .ch:Set ch:value}=`2858` {ch:decimal ^^xsd:integer} -  **Takemitsu Linea Mode 2** {label}. Also known as *Takemitsu Tree Line Mode 2* {ch:label#composer} *Takemitsu Linea II* {ch:label#western} *Takemitsu Linea 2* {ch:label#western} *Katonimic* {ch:label#zeitler} *IHOian* {ch:label#dozenal} 

`111100101010` {=ch:111100101010 .ch:Set ch:value}=`3882` {ch:decimal ^^xsd:integer} -  **Alt 34** {label}. Also known as *Aerygian* {ch:label#zeitler} *IHUian* {ch:label#dozenal} 

`100010101010` {=ch:100010101010 .ch:Set ch:value}=`2218` {ch:decimal ^^xsd:integer} -  **Ngapauk auk Pyan** {label}. Also known as *Tahcan Pou* {ch:label#myanmar} *Bolitonic* {ch:label#zeitler} *IJUian* {ch:label#dozenal} 

`110010101010` {=ch:110010101010 .ch:Set ch:value}=`3242` {ch:decimal ^^xsd:integer} -  **Gygimic** {label}. Also known as *ISSian* {ch:label#dozenal} 

`101010101010` {=ch:101010101010 .ch:Set ch:value}=`2730` {ch:decimal ^^xsd:integer} -  **Whole Tone** {label}. Also known as *Anhemitonic Hexatonic* {ch:label#western} *Anhemic Hexatonic* {ch:label#western} *Auxiliary Augmented* {ch:label#western} *Messiaen Mode 1* {ch:label#messiaen} *Messiaen 1st Mode* {ch:label#messiaen} *First Mode Of Limited Transposition* {ch:label#messiaen} *Raga Gopriya* {ch:label#carnatic} *HOLian* {ch:label#dozenal} 

`111010101010` {=ch:111010101010 .ch:Set ch:value}=`3754` {ch:decimal ^^xsd:integer} -  **Leading Whole-Tone Inverse** {label}. Also known as *Alt 3* {ch:label#bedwell} *Pyptian* {ch:label#zeitler} *IGRian* {ch:label#dozenal} 

`100110101010` {=ch:100110101010 .ch:Set ch:value}=`2474` {ch:decimal ^^xsd:integer} -  **Boptimic** {label}. Also known as *ITLian* {ch:label#dozenal} 

`110110101010` {=ch:110110101010 .ch:Set ch:value}=`3498` {ch:decimal ^^xsd:integer} -  **Superlocrian** {label}. Also known as *Diminished Whole-tone* {ch:label#western} *Altered* {ch:label#western} *Altered Scale* {ch:label#western_altered} *Altered Dominant* {ch:label#western_altered} *Locrian 4* {ch:label#western_altered} *Pomeroy* {ch:label#composer} *Ravel* {ch:label#composer} *Dominant Whole-tone Combo* {ch:label#western_mixed} *Ionadian* {ch:label#zeitler} *ALTian* {ch:label#dozenal} 

`101110101010` {=ch:101110101010 .ch:Set ch:value}=`2986` {ch:decimal ^^xsd:integer} -  **Alt 2** {label}. Also known as *Storian* {ch:label#zeitler} *ILUian* {ch:label#dozenal} 

`111110101010` {=ch:111110101010 .ch:Set ch:value}=`4010` {ch:decimal ^^xsd:integer} -  **Bothyllic** {label}. Also known as *INTian* {ch:label#dozenal} 

`100001101010` {=ch:100001101010 .ch:Set ch:value}=`2154` {ch:decimal ^^xsd:integer} -  **INSian** {label}.

`110001101010` {=ch:110001101010 .ch:Set ch:value}=`3178` {ch:decimal ^^xsd:integer} -  **Kycrimic** {label}. Also known as *ILVian* {ch:label#dozenal} 

`101001101010` {=ch:101001101010 .ch:Set ch:value}=`2666` {ch:decimal ^^xsd:integer} -  **Padimic** {label}. Also known as *IMOian* {ch:label#dozenal} 

`111001101010` {=ch:111001101010 .ch:Set ch:value}=`3690` {ch:decimal ^^xsd:integer} -  **Locrian 3** {label}. Also known as *Pynian* {ch:label#zeitler} *IMUian* {ch:label#dozenal} 

`100101101010` {=ch:100101101010 .ch:Set ch:value}=`2410` {ch:decimal ^^xsd:integer} -  **Phracrimic** {label}. Also known as *ITRian* {ch:label#dozenal} 

`110101101010` {=ch:110101101010 .ch:Set ch:value}=`3434` {ch:decimal ^^xsd:integer} -  **Locrian** {label}. Also known as *Thang Klang* {ch:label#western} *Khmer Hepatatonic 3* {ch:label#southeast_asia} *Thang luk* {ch:label#thailand} *Greek Mixolydian* {ch:label#greek} *Greek Hyperdorian* {ch:label#greek} *Greek Medieval Hyperaeolian* {ch:label#greek} *Medieval Hypophrygian* {ch:label#medieval} *Medieval Locrian* {ch:label#medieval} *Rut Biscale Descending* {ch:label#unknown} *Pien chih* {ch:label#unknown} *Yishtabach* {ch:label#jewish} *LORian* {ch:label#dozenal} 

`101101101010` {=ch:101101101010 .ch:Set ch:value}=`2922` {ch:decimal ^^xsd:integer} -  **Minor Locrian** {label}. Also known as *Half Diminished* {ch:label#western} *Aeolian 5* {ch:label#bedwell} *Locrian 2* {ch:label#western_altered} *Minor 5* {ch:label#western_altered} *Lorian* {ch:label#zeitler} *BADian* {ch:label#dozenal} 

`111101101010` {=ch:111101101010 .ch:Set ch:value}=`3946` {ch:decimal ^^xsd:integer} -  **Aeradyllic** {label}. Also known as *INOian* {ch:label#dozenal} 

`100011101010` {=ch:100011101010 .ch:Set ch:value}=`2282` {ch:decimal ^^xsd:integer} -  **Mycrimic** {label}. Also known as *INUian* {ch:label#dozenal} 

`110011101010` {=ch:110011101010 .ch:Set ch:value}=`3306` {ch:decimal ^^xsd:integer} -  **Locrian Dominant** {label}. Also known as *Locrian 3* {ch:label#bedwell} *Asian (a)* {ch:label#exoticisms} *Mixonorian* {ch:label#zeitler} *ILFian* {ch:label#dozenal} 

`101011101010` {=ch:101011101010 .ch:Set ch:value}=`2794` {ch:decimal ^^xsd:integer} -  **Major Locrian** {label}. Also known as *Arabian (b)* {ch:label#exoticisms} *Gothian* {ch:label#zeitler} *IRGian* {ch:label#dozenal} 

`111011101010` {=ch:111011101010 .ch:Set ch:value}=`3818` {ch:decimal ^^xsd:integer} -  **Syryllic** {label}. Also known as *ISPian* {ch:label#dozenal} 

`100111101010` {=ch:100111101010 .ch:Set ch:value}=`2538` {ch:decimal ^^xsd:integer} -  **Major Locrian 2** {label}. Also known as *Pagian* {ch:label#zeitler} *IPOian* {ch:label#dozenal} 

`110111101010` {=ch:110111101010 .ch:Set ch:value}=`3562` {ch:decimal ^^xsd:integer} -  **Espla's Scale** {label}. Also known as *Eight-tone Spanish* {ch:label#exoticisms} *Espla 8 Tone Spanish* {ch:label#western} *Spanish Octamode 2nd Rotation* {ch:label#western} *Ahava Rabba* {ch:label#jewish} *Epinyllic* {ch:label#zeitler} *IPUian* {ch:label#dozenal} 

`101111101010` {=ch:101111101010 .ch:Set ch:value}=`3050` {ch:decimal ^^xsd:integer} -  **Goryllic** {label}. Also known as *ITLian* {ch:label#dozenal} 

`111111101010` {=ch:111111101010 .ch:Set ch:value}=`4074` {ch:decimal ^^xsd:integer} -  **Tharygic** {label}. Also known as *IRRian* {ch:label#dozenal} 

`100000011010` {=ch:100000011010 .ch:Set ch:value}=`2074` {ch:decimal ^^xsd:integer} -  **IMSian** {label}.

`110000011010` {=ch:110000011010 .ch:Set ch:value}=`3098` {ch:decimal ^^xsd:integer} -  **IROian** {label}.

`101000011010` {=ch:101000011010 .ch:Set ch:value}=`2586` {ch:decimal ^^xsd:integer} -  **IRUian** {label}.

`111000011010` {=ch:111000011010 .ch:Set ch:value}=`3610` {ch:decimal ^^xsd:integer} -  **IMPian** {label}.

`100100011010` {=ch:100100011010 .ch:Set ch:value}=`2330` {ch:decimal ^^xsd:integer} -  **Raga Shailaja** {label}. Also known as *Varini* {ch:label#unknown} *Zoptitonic* {ch:label#zeitler} *IRKian* {ch:label#dozenal} 

`110100011010` {=ch:110100011010 .ch:Set ch:value}=`3354` {ch:decimal ^^xsd:integer} -  **Raga Kashyapi** {label}. Also known as *Zalimic* {ch:label#zeitler} *ICKian* {ch:label#dozenal} 

`101100011010` {=ch:101100011010 .ch:Set ch:value}=`2842` {ch:decimal ^^xsd:integer} -  **Raga Trimurti** {label}. Also known as *Aeolaphimic* {ch:label#zeitler} *ISOian* {ch:label#dozenal} 

`111100011010` {=ch:111100011010 .ch:Set ch:value}=`3866` {ch:decimal ^^xsd:integer} -  **Alt 534** {label}. Also known as *Doptian* {ch:label#zeitler} *ISUian* {ch:label#dozenal} 

`100010011010` {=ch:100010011010 .ch:Set ch:value}=`2202` {ch:decimal ^^xsd:integer} -  **Ryphitonic** {label}. Also known as *IDRian* {ch:label#dozenal} 

`110010011010` {=ch:110010011010 .ch:Set ch:value}=`3226` {ch:decimal ^^xsd:integer} -  **Lolimic** {label}. Also known as *INBian* {ch:label#dozenal} 

`101010011010` {=ch:101010011010 .ch:Set ch:value}=`2714` {ch:decimal ^^xsd:integer} -  **Bythimic** {label}. Also known as *ITRian* {ch:label#dozenal} 

`111010011010` {=ch:111010011010 .ch:Set ch:value}=`3738` {ch:decimal ^^xsd:integer} -  **Phragian** {label}. Also known as *ITOian* {ch:label#dozenal} 

`100110011010` {=ch:100110011010 .ch:Set ch:value}=`2458` {ch:decimal ^^xsd:integer} -  **Dynimic** {label}. Also known as *ITUian* {ch:label#dozenal} 

`110110011010` {=ch:110110011010 .ch:Set ch:value}=`3482` {ch:decimal ^^xsd:integer} -  **Phrygian 4** {label}. Also known as *Gummy Bear Scale* {ch:label#12tone} *Phronian* {ch:label#zeitler} *IBLian* {ch:label#dozenal} 

`101110011010` {=ch:101110011010 .ch:Set ch:value}=`2970` {ch:decimal ^^xsd:integer} -  **Sabach ascending** {label}. Also known as *Drómos Sabáh* {ch:label#greek} *Aeolian 4* {ch:label#bedwell} *Aeolycrian* {ch:label#zeitler} *IFRian* {ch:label#dozenal} 

`111110011010` {=ch:111110011010 .ch:Set ch:value}=`3994` {ch:decimal ^^xsd:integer} -  **Rolyllic** {label}. Also known as *IYOian* {ch:label#dozenal} 

`100001011010` {=ch:100001011010 .ch:Set ch:value}=`2138` {ch:decimal ^^xsd:integer} -  **JABian** {label}.

`110001011010` {=ch:110001011010 .ch:Set ch:value}=`3162` {ch:decimal ^^xsd:integer} -  **Raga Phenadyuti** {label}. Also known as *Honchôshi* {ch:label#japanese} *Niagari* {ch:label#japanese} *Ionarimic* {ch:label#zeitler} *JACian* {ch:label#dozenal} 

`101001011010` {=ch:101001011010 .ch:Set ch:value}=`2650` {ch:decimal ^^xsd:integer} -  **Raga Navamanohari** {label}. Also known as *Khmer Hexatonic 3* {ch:label#southeast_asia} *Byptimic* {ch:label#zeitler} *JADian* {ch:label#dozenal} 

`111001011010` {=ch:111001011010 .ch:Set ch:value}=`3674` {ch:decimal ^^xsd:integer} -  **Mela Ratnangi** {label}. Also known as *Rathnangi* {ch:label#carnatic} *Phrygian 3* {ch:label#bedwell} *Mixopyrian* {ch:label#zeitler} *JAFian* {ch:label#dozenal} *Ratnangi* {ch:label#melakarta} *2nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100101011010` {=ch:100101011010 .ch:Set ch:value}=`2394` {ch:decimal ^^xsd:integer} -  **Raga Gopikavasantam** {label}. Also known as *Desya Todi* {ch:label#unknown} *Jayantasri* {ch:label#unknown} *Phrygian Hexatonic* {ch:label#western} *Epathimic* {ch:label#zeitler} *JAGian* {ch:label#dozenal} 

`110101011010` {=ch:110101011010 .ch:Set ch:value}=`3418` {ch:decimal ^^xsd:integer} -  **Phrygian** {label}. Also known as *Modern Phrygian* {ch:label#western} *Gregorian Nr.3* {ch:label#western} *Major Inverse* {ch:label#western} *Khmer Hepatatonic 6* {ch:label#southeast_asia} *Thang Klang Haep* {ch:label#thailand} *That Bhairavi* {ch:label#hindustani} *Bhairavi That* {ch:label#hindustani} *Bhairavi Theta* {ch:label#hindustani} *Hanumathodi* {ch:label#carnatic} *Mela Hanumatodi* {ch:label#carnatic} *Raga Asavari* {ch:label#carnatic} *Raga Asaveri* {ch:label#carnatic} *Greek Dorian* {ch:label#greek} *Greek Medieval Hypoaeolian* {ch:label#greek} *Drómos Usák* {ch:label#greek} *Ousak* {ch:label#greek} *Medieval Phrygian* {ch:label#medieval} *Bilashkhani Todi* {ch:label#unknown} *Ghanta* {ch:label#unknown} *In* {ch:label#unknown} *Gregorian Number 3* {ch:label#gregorian_numbered} *Zokuso* {ch:label#japanese} *FIJian* {ch:label#dozenal} *Hanumatodi* {ch:label#melakarta} *8th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101011010` {=ch:101101011010 .ch:Set ch:value}=`2906` {ch:decimal ^^xsd:integer} -  **Aeolian** {label}. Also known as *Gregorian Nr.2* {ch:label#western} *Minor* {ch:label#western} *Natural Minor* {ch:label#western} *Melodic Minor Descending* {ch:label#western} *Khmer Hepatatonic 2* {ch:label#southeast_asia} *Thang Nai* {ch:label#thailand} *Mugham Shur* {ch:label#azerbaijan} *Greek Medieval Hypodorian* {ch:label#greek} *Greek Hypodorian* {ch:label#greek} *Greek Medieval Aeolian* {ch:label#greek} *Greek Hyperphrygian* {ch:label#greek} *Kiourdi Descending* {ch:label#greek} *Geez* {ch:label#ethiopian} *Ezel* {ch:label#ethiopian} *Pure Minor* {ch:label#unknown} *Se* {ch:label#unknown} *Chiao* {ch:label#unknown} *Cushak* {ch:label#unknown} *That Yavanapuri* {ch:label#hindustani} *Asavari That* {ch:label#hindustani} *Asavari Theta* {ch:label#hindustani} *Mela Natabhairavi* {ch:label#carnatic} *Raga Jaunpuri* {ch:label#carnatic} *Adana* {ch:label#carnatic} *Darbari* {ch:label#carnatic} *Dhanyasi* {ch:label#carnatic} *Jingla* {ch:label#carnatic} *Gregorian Number 2* {ch:label#gregorian_numbered} *Nihavend* {ch:label#arabic} *Peruvian Minor* {ch:label#exoticisms} *AOLian* {ch:label#dozenal} *Natabhairavi* {ch:label#melakarta} *20th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111101011010` {=ch:111101011010 .ch:Set ch:value}=`3930` {ch:decimal ^^xsd:integer} -  **Quartal Octamode** {label}. Also known as *Phrygiolian* {ch:label#western_mixed} *Phrygian/Aeolian Mixed* {ch:label#western_mixed} *Soryllic* {ch:label#zeitler} *JAKian* {ch:label#dozenal} 

`100011011010` {=ch:100011011010 .ch:Set ch:value}=`2266` {ch:decimal ^^xsd:integer} -  **Raga Kamalamanohari** {label}. Also known as *Modimic* {ch:label#zeitler} *JALian* {ch:label#dozenal} 

`110011011010` {=ch:110011011010 .ch:Set ch:value}=`3290` {ch:decimal ^^xsd:integer} -  **Phrygian Dominant** {label}. Also known as *Phrygian Major* {ch:label#western} *Harmonic Major Inverse* {ch:label#western} *Dorian Flamenco* {ch:label#western} *Dromos Hitzaz* {ch:label#greek} *Hijaz* {ch:label#greek} *Spanish Romani* {ch:label#exoticisms} *Dorico Flamenco* {ch:label#exoticisms} *Altered Hungarian* {ch:label#exoticisms} *Mela Vakulabharanam* {ch:label#carnatic} *Raga Jogiya* {ch:label#carnatic} *Ahiri* {ch:label#unknown} *Zilof* {ch:label#unknown} *Humayun* {ch:label#unknown} *Vativasantabhairavi* {ch:label#hindustani} *Camel Scale* {ch:label#arabic} *Dastgāh-e Māhur* {ch:label#iranian} *Freygish* {ch:label#jewish} *Mixolydian 9 13* {ch:label#western_altered} *Mixolydian 2 6* {ch:label#western_altered} *Ionalian* {ch:label#zeitler} *ESPian* {ch:label#dozenal} *Vakulabharanam* {ch:label#melakarta} *14th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011011010` {=ch:101011011010 .ch:Set ch:value}=`2778` {ch:decimal ^^xsd:integer} -  **Major-Minor** {label}. Also known as *Mugham Bayati Shiraz* {ch:label#azerbaijan} *Charukeshi* {ch:label#carnatic} *Mela Carukesi* {ch:label#carnatic} *Raga Charukeshi* {ch:label#carnatic} *Tarangini* {ch:label#carnatic} *Aeolian Dominant* {ch:label#western} *Melodic Major* {ch:label#western} *Mischung 6* {ch:label#schenkerian} *Mixolydian 6* {ch:label#western_altered} *Mixolydian 13* {ch:label#western_altered} *Altered Mixolydian* {ch:label#western_altered} *Hindu* {ch:label#exoticisms} *Hindustani* {ch:label#exoticisms} *Stydian* {ch:label#zeitler} *JUSian* {ch:label#dozenal} *Charukesi* {ch:label#melakarta} *26th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111011011010` {=ch:111011011010 .ch:Set ch:value}=`3802` {ch:decimal ^^xsd:integer} -  **Zaptyllic** {label}. Also known as *UGRian* {ch:label#dozenal} 

`100111011010` {=ch:100111011010 .ch:Set ch:value}=`2522` {ch:decimal ^^xsd:integer} -  **Dominant 62** {label}. Also known as *Mela Ragavardhani* {ch:label#carnatic} *Ragavardhani* {ch:label#carnatic} *Raga Cudamani* {ch:label#carnatic} *Aerathian* {ch:label#zeitler} *JAQian* {ch:label#dozenal} *Ragavardhini* {ch:label#melakarta} *32nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110111011010` {=ch:110111011010 .ch:Set ch:value}=`3546` {ch:decimal ^^xsd:integer} -  **Spanish Phrygian** {label}. Also known as *Altered Dominant A* {ch:label#western_altered} *Thydyllic* {ch:label#zeitler} *JARian* {ch:label#dozenal} 

`101111011010` {=ch:101111011010 .ch:Set ch:value}=`3034` {ch:decimal ^^xsd:integer} -  **Epiryllic** {label}. Also known as *JASian* {ch:label#dozenal} 

`111111011010` {=ch:111111011010 .ch:Set ch:value}=`4058` {ch:decimal ^^xsd:integer} -  **Radygic** {label}. Also known as *JATian* {ch:label#dozenal} 

`100000111010` {=ch:100000111010 .ch:Set ch:value}=`2106` {ch:decimal ^^xsd:integer} -  **JAVian** {label}.

`110000111010` {=ch:110000111010 .ch:Set ch:value}=`3130` {ch:decimal ^^xsd:integer} -  **UFFian** {label}.

`101000111010` {=ch:101000111010 .ch:Set ch:value}=`2618` {ch:decimal ^^xsd:integer} -  **Raga Jaganmohanam** {label}. Also known as *Phrylimic* {ch:label#zeitler} *JEXian* {ch:label#dozenal} 

`111000111010` {=ch:111000111010 .ch:Set ch:value}=`3642` {ch:decimal ^^xsd:integer} -  **Phrygian 43** {label}. Also known as *Mela Jalarnava* {ch:label#carnatic} *Mela Jalarnavam* {ch:label#carnatic} *Aeolagian* {ch:label#zeitler} *JEYian* {ch:label#dozenal} *Jalarnavam* {ch:label#melakarta} *38th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100100111010` {=ch:100100111010 .ch:Set ch:value}=`2362` {ch:decimal ^^xsd:integer} -  **Zagimic** {label}. Also known as *JEZian* {ch:label#dozenal} 

`110100111010` {=ch:110100111010 .ch:Set ch:value}=`3386` {ch:decimal ^^xsd:integer} -  **Phrygian 4** {label}. Also known as *Mela Bhavapriya* {ch:label#carnatic} *Raga Bhāvani* {ch:label#carnatic} *Kalamurti* {ch:label#unknown} *Neveseri Ascending* {ch:label#unknown} *Dygian* {ch:label#zeitler} *JEBian* {ch:label#dozenal} *Bhavapriya* {ch:label#melakarta} *44th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101100111010` {=ch:101100111010 .ch:Set ch:value}=`2874` {ch:decimal ^^xsd:integer} -  **Aeolian 4** {label}. Also known as *Minor Romani* {ch:label#exoticisms} *Romani Scale* {ch:label#exoticisms} *Mela Sanmukhapriya* {ch:label#carnatic} *Raga Camara* {ch:label#carnatic} *Chinthamani* {ch:label#unknown} *Tyrian* {ch:label#zeitler} *JECian* {ch:label#dozenal} *Shanmukhapriya* {ch:label#melakarta} *56th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111100111010` {=ch:111100111010 .ch:Set ch:value}=`3898` {ch:decimal ^^xsd:integer} -  **Lycryllic** {label}. Also known as *JEDian* {ch:label#dozenal} 

`100010111010` {=ch:100010111010 .ch:Set ch:value}=`2234` {ch:decimal ^^xsd:integer} -  **Raga Jyoti** {label}. Also known as *Gacrimic* {ch:label#zeitler} *JEFian* {ch:label#dozenal} 

`110010111010` {=ch:110010111010 .ch:Set ch:value}=`3258` {ch:decimal ^^xsd:integer} -  **Lydian minor 2** {label}. Also known as *Namanarayani* {ch:label#melakarta} *Namanrayani* {ch:label#carnatic} *Mela Namanarayani* {ch:label#carnatic} *Raga Narmada* {ch:label#carnatic} *Pratapa* {ch:label#unknown} *Harsh Major-Minor* {ch:label#unknown} *Rynian* {ch:label#zeitler} *JEGian* {ch:label#dozenal} *50th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101010111010` {=ch:101010111010 .ch:Set ch:value}=`2746` {ch:decimal ^^xsd:integer} -  **Lydian Minor** {label}. Also known as *Minor Lydian* {ch:label#western} *Risabhapriya* {ch:label#carnatic} *Mela Risabhapriya* {ch:label#carnatic} *Raga Ratipriya* {ch:label#carnatic} *Phryrian* {ch:label#zeitler} *JEHian* {ch:label#dozenal} *Rishabhapriya* {ch:label#melakarta} *62nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111010111010` {=ch:111010111010 .ch:Set ch:value}=`3770` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 6 Rotation 2** {label}. Also known as *Messiaen Mode 6 Inverse* {ch:label#messiaen} *Epidyllic* {ch:label#zeitler} *JEJian* {ch:label#dozenal} 

`100110111010` {=ch:100110111010 .ch:Set ch:value}=`2490` {ch:decimal ^^xsd:integer} -  **Mela Jyotisvarupini** {label}. Also known as *Raga Jotismatti* {ch:label#carnatic} *Lydian 726* {ch:label#bedwell} *Ionanian* {ch:label#zeitler} *JEKian* {ch:label#dozenal} *Jyoti Swarupini* {ch:label#melakarta} *68th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110110111010` {=ch:110110111010 .ch:Set ch:value}=`3514` {ch:decimal ^^xsd:integer} -  **Altered Dominant B** {label}. Also known as *Stonyllic* {ch:label#zeitler} *JELian* {ch:label#dozenal} 

`101110111010` {=ch:101110111010 .ch:Set ch:value}=`3002` {ch:decimal ^^xsd:integer} -  **Stygyllic** {label}. Also known as *MEVian* {ch:label#dozenal} 

`111110111010` {=ch:111110111010 .ch:Set ch:value}=`4026` {ch:decimal ^^xsd:integer} -  **Padygic** {label}. Also known as *JENian* {ch:label#dozenal} 

`100001111010` {=ch:100001111010 .ch:Set ch:value}=`2170` {ch:decimal ^^xsd:integer} -  **JEPian** {label}.

`110001111010` {=ch:110001111010 .ch:Set ch:value}=`3194` {ch:decimal ^^xsd:integer} -  **Lydian 7263** {label}. Also known as *Zynian* {ch:label#zeitler} *JEQian* {ch:label#dozenal} 

`101001111010` {=ch:101001111010 .ch:Set ch:value}=`2682` {ch:decimal ^^xsd:integer} -  **Lydian minor 3** {label}. Also known as *Ragian* {ch:label#zeitler} *JIRian* {ch:label#dozenal} 

`111001111010` {=ch:111001111010 .ch:Set ch:value}=`3706` {ch:decimal ^^xsd:integer} -  **Styptyllic** {label}. Also known as *JISian* {ch:label#dozenal} 

`100101111010` {=ch:100101111010 .ch:Set ch:value}=`2426` {ch:decimal ^^xsd:integer} -  **Lydian 7623** {label}. Also known as *Stathian* {ch:label#zeitler} *JITian* {ch:label#dozenal} 

`110101111010` {=ch:110101111010 .ch:Set ch:value}=`3450` {ch:decimal ^^xsd:integer} -  **Bebop Locrian** {label}. Also known as *Phrygian/Locrian Mixed* {ch:label#western_mixed} *Quartal Octamode 4th Rotation* {ch:label#western} *Solyllic* {ch:label#zeitler} *JIVian* {ch:label#dozenal} 

`101101111010` {=ch:101101111010 .ch:Set ch:value}=`2938` {ch:decimal ^^xsd:integer} -  **Spanish Octamode 4th Rotation** {label}. Also known as *Sagyllic* {ch:label#zeitler} *JIWian* {ch:label#dozenal} 

`111101111010` {=ch:111101111010 .ch:Set ch:value}=`3962` {ch:decimal ^^xsd:integer} -  **Locrian/Aeolian Mixed** {label}. Also known as *Solygic* {ch:label#zeitler} *JIXian* {ch:label#dozenal} 

`100011111010` {=ch:100011111010 .ch:Set ch:value}=`2298` {ch:decimal ^^xsd:integer} -  **Lydian 7632** {label}. Also known as *Stanian* {ch:label#zeitler} *JIYian* {ch:label#dozenal} 

`110011111010` {=ch:110011111010 .ch:Set ch:value}=`3322` {ch:decimal ^^xsd:integer} -  **Zothyllic** {label}. Also known as *THUian* {ch:label#dozenal} 

`101011111010` {=ch:101011111010 .ch:Set ch:value}=`2810` {ch:decimal ^^xsd:integer} -  **Sodyllic** {label}. Also known as *JIBian* {ch:label#dozenal} 

`111011111010` {=ch:111011111010 .ch:Set ch:value}=`3834` {ch:decimal ^^xsd:integer} -  **Aeolyrygic** {label}. Also known as *JICian* {ch:label#dozenal} 

`100111111010` {=ch:100111111010 .ch:Set ch:value}=`2554` {ch:decimal ^^xsd:integer} -  **Kataryllic** {label}. Also known as *JIDian* {ch:label#dozenal} 

`110111111010` {=ch:110111111010 .ch:Set ch:value}=`3578` {ch:decimal ^^xsd:integer} -  **Styptygic** {label}. Also known as *JIFian* {ch:label#dozenal} 

`101111111010` {=ch:101111111010 .ch:Set ch:value}=`3066` {ch:decimal ^^xsd:integer} -  **Katycrygic** {label}. Also known as *JIGian* {ch:label#dozenal} 

`111111111010` {=ch:111111111010 .ch:Set ch:value}=`4090` {ch:decimal ^^xsd:integer} -  **Mixodyllian** {label}. Also known as *JIHian* {ch:label#dozenal} 

`100000000110` {=ch:100000000110 .ch:Set ch:value}=`2054` {ch:decimal ^^xsd:integer} -  **JIJian** {label}.

`110000000110` {=ch:110000000110 .ch:Set ch:value}=`3078` {ch:decimal ^^xsd:integer} -  **JIKian** {label}.

`101000000110` {=ch:101000000110 .ch:Set ch:value}=`2566` {ch:decimal ^^xsd:integer} -  **JILian** {label}.

`111000000110` {=ch:111000000110 .ch:Set ch:value}=`3590` {ch:decimal ^^xsd:integer} -  **JOMian** {label}.

`100100000110` {=ch:100100000110 .ch:Set ch:value}=`2310` {ch:decimal ^^xsd:integer} -  **JONian** {label}.

`110100000110` {=ch:110100000110 .ch:Set ch:value}=`3334` {ch:decimal ^^xsd:integer} -  **JOPian** {label}.

`101100000110` {=ch:101100000110 .ch:Set ch:value}=`2822` {ch:decimal ^^xsd:integer} -  **JOQian** {label}.

`111100000110` {=ch:111100000110 .ch:Set ch:value}=`3846` {ch:decimal ^^xsd:integer} -  **JORian** {label}.

`100010000110` {=ch:100010000110 .ch:Set ch:value}=`2182` {ch:decimal ^^xsd:integer} -  **JOSian** {label}.

`110010000110` {=ch:110010000110 .ch:Set ch:value}=`3206` {ch:decimal ^^xsd:integer} -  **JOTian** {label}.

`101010000110` {=ch:101010000110 .ch:Set ch:value}=`2694` {ch:decimal ^^xsd:integer} -  **JOVian** {label}.

`111010000110` {=ch:111010000110 .ch:Set ch:value}=`3718` {ch:decimal ^^xsd:integer} -  **JOWian** {label}.

`100110000110` {=ch:100110000110 .ch:Set ch:value}=`2438` {ch:decimal ^^xsd:integer} -  **JOXian** {label}.

`110110000110` {=ch:110110000110 .ch:Set ch:value}=`3462` {ch:decimal ^^xsd:integer} -  **JOYian** {label}.

`101110000110` {=ch:101110000110 .ch:Set ch:value}=`2950` {ch:decimal ^^xsd:integer} -  **JOZian** {label}.

`111110000110` {=ch:111110000110 .ch:Set ch:value}=`3974` {ch:decimal ^^xsd:integer} -  **Alt 6345** {label}. Also known as *JOBian* {ch:label#dozenal} 

`100001000110` {=ch:100001000110 .ch:Set ch:value}=`2118` {ch:decimal ^^xsd:integer} -  **JOCian** {label}.

`110001000110` {=ch:110001000110 .ch:Set ch:value}=`3142` {ch:decimal ^^xsd:integer} -  **Lagitonic** {label}. Also known as *JODian* {ch:label#dozenal} 

`101001000110` {=ch:101001000110 .ch:Set ch:value}=`2630` {ch:decimal ^^xsd:integer} -  **Raga Guhamanohari** {label}. Also known as *Saritonic* {ch:label#zeitler} *JOFian* {ch:label#dozenal} 

`111001000110` {=ch:111001000110 .ch:Set ch:value}=`3654` {ch:decimal ^^xsd:integer} -  **Zycrimic** {label}. Also known as *JOGian* {ch:label#dozenal} 

`100101000110` {=ch:100101000110 .ch:Set ch:value}=`2374` {ch:decimal ^^xsd:integer} -  **Raga Chandrakauns** {label}. Also known as *Surya* {ch:label#unknown} *Varamu* {ch:label#unknown} *Lonitonic* {ch:label#zeitler} *JUHian* {ch:label#dozenal} 

`110101000110` {=ch:110101000110 .ch:Set ch:value}=`3398` {ch:decimal ^^xsd:integer} -  **Sagimic** {label}. Also known as *JUJian* {ch:label#dozenal} 

`101101000110` {=ch:101101000110 .ch:Set ch:value}=`2886` {ch:decimal ^^xsd:integer} -  **Raga Bagesri** {label}. Also known as *Sriranjani* {ch:label#unknown} *Kapijingla* {ch:label#unknown} *Jayamanohari* {ch:label#unknown} *Gyrimic* {ch:label#zeitler} *JUKian* {ch:label#dozenal} 

`111101000110` {=ch:111101000110 .ch:Set ch:value}=`3910` {ch:decimal ^^xsd:integer} -  **Alt 6345** {label}. Also known as *Salian* {ch:label#zeitler} *JULian* {ch:label#dozenal} 

`100011000110` {=ch:100011000110 .ch:Set ch:value}=`2246` {ch:decimal ^^xsd:integer} -  **Raga Khamaji Durga** {label}. Also known as *Phraditonic* {ch:label#zeitler} *JUMian* {ch:label#dozenal} 

`110011000110` {=ch:110011000110 .ch:Set ch:value}=`3270` {ch:decimal ^^xsd:integer} -  **Raga Rudra Pancama** {label}. Also known as *Lalimic* {ch:label#zeitler} *JUNian* {ch:label#dozenal} 

`101011000110` {=ch:101011000110 .ch:Set ch:value}=`2758` {ch:decimal ^^xsd:integer} -  **Raga Rageshri** {label}. Also known as *Raga Rageshwari* {ch:label#carnatic} *Nattaikurinji* {ch:label#unknown} *Natakuranji* {ch:label#unknown} *Ionagimic* {ch:label#zeitler} *JUPian* {ch:label#dozenal} 

`111011000110` {=ch:111011000110 .ch:Set ch:value}=`3782` {ch:decimal ^^xsd:integer} -  **Alt 635** {label}. Also known as *Rodian* {ch:label#zeitler} *JUQian* {ch:label#dozenal} 

`100111000110` {=ch:100111000110 .ch:Set ch:value}=`2502` {ch:decimal ^^xsd:integer} -  **Zogimic** {label}. Also known as *JURian* {ch:label#dozenal} 

`110111000110` {=ch:110111000110 .ch:Set ch:value}=`3526` {ch:decimal ^^xsd:integer} -  **Alt 65** {label}. Also known as *Dacrian* {ch:label#zeitler} *AGRian* {ch:label#dozenal} 

`101111000110` {=ch:101111000110 .ch:Set ch:value}=`3014` {ch:decimal ^^xsd:integer} -  **Dorian 45** {label}. Also known as *Aeolodian* {ch:label#zeitler} *JUTian* {ch:label#dozenal} 

`111111000110` {=ch:111111000110 .ch:Set ch:value}=`4038` {ch:decimal ^^xsd:integer} -  **Pocryllic** {label}. Also known as *JUVian* {ch:label#dozenal} 

`100000100110` {=ch:100000100110 .ch:Set ch:value}=`2086` {ch:decimal ^^xsd:integer} -  **JUWian** {label}.

`110000100110` {=ch:110000100110 .ch:Set ch:value}=`3110` {ch:decimal ^^xsd:integer} -  **JUXian** {label}.

`101000100110` {=ch:101000100110 .ch:Set ch:value}=`2598` {ch:decimal ^^xsd:integer} -  **Zanitonic** {label}. Also known as *JUYian* {ch:label#dozenal} 

`111000100110` {=ch:111000100110 .ch:Set ch:value}=`3622` {ch:decimal ^^xsd:integer} -  **Epytimic** {label}. Also known as *JUZian* {ch:label#dozenal} 

`100100100110` {=ch:100100100110 .ch:Set ch:value}=`2342` {ch:decimal ^^xsd:integer} -  **Thyritonic** {label}. Also known as *JUBian* {ch:label#dozenal} 

`110100100110` {=ch:110100100110 .ch:Set ch:value}=`3366` {ch:decimal ^^xsd:integer} -  **Dacrimic** {label}. Also known as *KABian* {ch:label#dozenal} 

`101100100110` {=ch:101100100110 .ch:Set ch:value}=`2854` {ch:decimal ^^xsd:integer} -  **Thylimic** {label}. Also known as *KACian* {ch:label#dozenal} 

`111100100110` {=ch:111100100110 .ch:Set ch:value}=`3878` {ch:decimal ^^xsd:integer} -  **Alt 634** {label}. Also known as *Sydian* {ch:label#zeitler} *KADian* {ch:label#dozenal} 

`100010100110` {=ch:100010100110 .ch:Set ch:value}=`2214` {ch:decimal ^^xsd:integer} -  **Phronitonic** {label}. Also known as *KAFian* {ch:label#dozenal} 

`110010100110` {=ch:110010100110 .ch:Set ch:value}=`3238` {ch:decimal ^^xsd:integer} -  **Prometheus Neapolitan** {label}. Also known as *Neapolitan Prometheus* {ch:label#composer} *Monimic* {ch:label#zeitler} *KAGian* {ch:label#dozenal} 

`101010100110` {=ch:101010100110 .ch:Set ch:value}=`2726` {ch:decimal ^^xsd:integer} -  **Scriabin's Prometheus** {label}. Also known as *Mystic* {ch:label#composer} *Prometheus* {ch:label#western} *Raga Barbara* {ch:label#carnatic} *Aeolathimic* {ch:label#zeitler} *KAHian* {ch:label#dozenal} 

`111010100110` {=ch:111010100110 .ch:Set ch:value}=`3750` {ch:decimal ^^xsd:integer} -  **Alt 63** {label}. Also known as *Lothian* {ch:label#zeitler} *KAJian* {ch:label#dozenal} 

`100110100110` {=ch:100110100110 .ch:Set ch:value}=`2470` {ch:decimal ^^xsd:integer} -  **Hungarian Major No5** {label}. Also known as *T4 Second Rotation* {ch:label#messiaen} *Messiaen Mode 2 Truncation 2 Rotation 1* {ch:label#messiaen} *Lythimic* {ch:label#zeitler} *KAKian* {ch:label#dozenal} 

`110110100110` {=ch:110110100110 .ch:Set ch:value}=`3494` {ch:decimal ^^xsd:integer} -  **Alt 6** {label}. Also known as *Hungarian Major 4th Mode* {ch:label#western} *Alternating Heptamode 2nd Rotation* {ch:label#western} *Zyptian* {ch:label#zeitler} *KALian* {ch:label#dozenal} 

`101110100110` {=ch:101110100110 .ch:Set ch:value}=`2982` {ch:decimal ^^xsd:integer} -  **Synian** {label}. Also known as *KAMian* {ch:label#dozenal} 

`111110100110` {=ch:111110100110 .ch:Set ch:value}=`4006` {ch:decimal ^^xsd:integer} -  **Rynyllic** {label}. Also known as *KANian* {ch:label#dozenal} 

`100001100110` {=ch:100001100110 .ch:Set ch:value}=`2150` {ch:decimal ^^xsd:integer} -  **KAPian** {label}.

`110001100110` {=ch:110001100110 .ch:Set ch:value}=`3174` {ch:decimal ^^xsd:integer} -  **Sygimic** {label}. Also known as *KAQian* {ch:label#dozenal} 

`101001100110` {=ch:101001100110 .ch:Set ch:value}=`2662` {ch:decimal ^^xsd:integer} -  **Syptimic** {label}. Also known as *KARian* {ch:label#dozenal} 

`111001100110` {=ch:111001100110 .ch:Set ch:value}=`3686` {ch:decimal ^^xsd:integer} -  **Locrian 63** {label}. Also known as *Aeolothian* {ch:label#zeitler} *KASian* {ch:label#dozenal} 

`100101100110` {=ch:100101100110 .ch:Set ch:value}=`2406` {ch:decimal ^^xsd:integer} -  **Bocrimic** {label}. Also known as *KATian* {ch:label#dozenal} 

`110101100110` {=ch:110101100110 .ch:Set ch:value}=`3430` {ch:decimal ^^xsd:integer} -  **Locrian 6** {label}. Also known as *Thyptian* {ch:label#zeitler} *KAVian* {ch:label#dozenal} 

`101101100110` {=ch:101101100110 .ch:Set ch:value}=`2918` {ch:decimal ^^xsd:integer} -  **Dorian 5** {label}. Also known as *Locrian Natural 2 6* {ch:label#western_altered} *Blues Heptatonic* {ch:label#jazz} *Kiourdi Ascending* {ch:label#greek} *Drómos Kartzigár* {ch:label#greek} *Kartzihiar* {ch:label#unknown} *Katagian* {ch:label#zeitler} *KEWian* {ch:label#dozenal} 

`111101100110` {=ch:111101100110 .ch:Set ch:value}=`3942` {ch:decimal ^^xsd:integer} -  **Polyllic** {label}. Also known as *KEXian* {ch:label#dozenal} 

`100011100110` {=ch:100011100110 .ch:Set ch:value}=`2278` {ch:decimal ^^xsd:integer} -  **Bolimic** {label}. Also known as *KEYian* {ch:label#dozenal} 

`110011100110` {=ch:110011100110 .ch:Set ch:value}=`3302` {ch:decimal ^^xsd:integer} -  **Asian** {label}. Also known as *Asian (b)* {ch:label#exoticisms} *Hungarian Minor Inverse* {ch:label#exoticisms} *Minor Romani Inverse* {ch:label#exoticisms} *Oriental* {ch:label#exoticisms} *Mugham Caharkah 1* {ch:label#azerbaijan} *Raga Ahira-Lalita* {ch:label#carnatic} *Minor Romani Inversed* {ch:label#western} *Hungarian Romani Minor 2nd Mode* {ch:label#western} *Tsinganikos* {ch:label#greek} *Drómos Tsinganikós* {ch:label#greek} *Mogian* {ch:label#zeitler} *KEZian* {ch:label#dozenal} 

`101011100110` {=ch:101011100110 .ch:Set ch:value}=`2790` {ch:decimal ^^xsd:integer} -  **Dominant 5** {label}. Also known as *Minor Romani Inverse* {ch:label#exoticisms} *Gylian* {ch:label#zeitler} *KEBian* {ch:label#dozenal} 

`111011100110` {=ch:111011100110 .ch:Set ch:value}=`3814` {ch:decimal ^^xsd:integer} -  **Katygyllic** {label}. Also known as *KECian* {ch:label#dozenal} 

`100111100110` {=ch:100111100110 .ch:Set ch:value}=`2534` {ch:decimal ^^xsd:integer} -  **Dominant 52** {label}. Also known as *Ionothian* {ch:label#zeitler} *KEDian* {ch:label#dozenal} 

`110111100110` {=ch:110111100110 .ch:Set ch:value}=`3558` {ch:decimal ^^xsd:integer} -  **Magyllic** {label}. Also known as *KEFian* {ch:label#dozenal} 

`101111100110` {=ch:101111100110 .ch:Set ch:value}=`3046` {ch:decimal ^^xsd:integer} -  **Gonyllic** {label}. Also known as *KEGian* {ch:label#dozenal} 

`111111100110` {=ch:111111100110 .ch:Set ch:value}=`4070` {ch:decimal ^^xsd:integer} -  **Lydygic** {label}. Also known as *KEHian* {ch:label#dozenal} 

`100000010110` {=ch:100000010110 .ch:Set ch:value}=`2070` {ch:decimal ^^xsd:integer} -  **KEJian** {label}.

`110000010110` {=ch:110000010110 .ch:Set ch:value}=`3094` {ch:decimal ^^xsd:integer} -  **KEKian** {label}.

`101000010110` {=ch:101000010110 .ch:Set ch:value}=`2582` {ch:decimal ^^xsd:integer} -  **Raga Matha Kokila** {label}. Also known as *Raga Matkokil* {ch:label#carnatic} *KELian* {ch:label#dozenal} 

`111000010110` {=ch:111000010110 .ch:Set ch:value}=`3606` {ch:decimal ^^xsd:integer} -  **KEMian** {label}.

`100100010110` {=ch:100100010110 .ch:Set ch:value}=`2326` {ch:decimal ^^xsd:integer} -  **Thocritonic** {label}. Also known as *KENian* {ch:label#dozenal} 

`110100010110` {=ch:110100010110 .ch:Set ch:value}=`3350` {ch:decimal ^^xsd:integer} -  **Raga Salagavarali** {label}. Also known as *Epatimic* {ch:label#zeitler} *KEPian* {ch:label#dozenal} 

`101100010110` {=ch:101100010110 .ch:Set ch:value}=`2838` {ch:decimal ^^xsd:integer} -  **Raga Manavi** {label}. Also known as *Danimic* {ch:label#zeitler} *KEQian* {ch:label#dozenal} 

`111100010110` {=ch:111100010110 .ch:Set ch:value}=`3862` {ch:decimal ^^xsd:integer} -  **Dorian 234** {label}. Also known as *Kydian* {ch:label#zeitler} *KIRian* {ch:label#dozenal} 

`100010010110` {=ch:100010010110 .ch:Set ch:value}=`2198` {ch:decimal ^^xsd:integer} -  **Raga Valaji** {label}. Also known as *Ionaditonic* {ch:label#zeitler} *KISian* {ch:label#dozenal} 

`110010010110` {=ch:110010010110 .ch:Set ch:value}=`3222` {ch:decimal ^^xsd:integer} -  **Raga Malayamarutam** {label}. Also known as *Rygimic* {ch:label#zeitler} *KITian* {ch:label#dozenal} 

`101010010110` {=ch:101010010110 .ch:Set ch:value}=`2710` {ch:decimal ^^xsd:integer} -  **Zeracrimic** {label}. Also known as *KIVian* {ch:label#dozenal} 

`111010010110` {=ch:111010010110 .ch:Set ch:value}=`3734` {ch:decimal ^^xsd:integer} -  **Dorian 243** {label}. Also known as *Phralian* {ch:label#zeitler} *KIWian* {ch:label#dozenal} 

`100110010110` {=ch:100110010110 .ch:Set ch:value}=`2454` {ch:decimal ^^xsd:integer} -  **Lorimic** {label}. Also known as *KIXian* {ch:label#dozenal} 

`110110010110` {=ch:110110010110 .ch:Set ch:value}=`3478` {ch:decimal ^^xsd:integer} -  **Dorian 24** {label}. Also known as *Kathian* {ch:label#zeitler} *KIYian* {ch:label#dozenal} 

`101110010110` {=ch:101110010110 .ch:Set ch:value}=`2966` {ch:decimal ^^xsd:integer} -  **Dorian 4** {label}. Also known as *Dogian* {ch:label#zeitler} *KIZian* {ch:label#dozenal} 

`111110010110` {=ch:111110010110 .ch:Set ch:value}=`3990` {ch:decimal ^^xsd:integer} -  **Phrodyllic** {label}. Also known as *KIBian* {ch:label#dozenal} 

`100001010110` {=ch:100001010110 .ch:Set ch:value}=`2134` {ch:decimal ^^xsd:integer} -  **Raga Kuntvarali** {label}. Also known as *Raga Kuntalavarali* {ch:label#carnatic} *KICian* {ch:label#dozenal} 

`110001010110` {=ch:110001010110 .ch:Set ch:value}=`3158` {ch:decimal ^^xsd:integer} -  **Raga Rasavali** {label}. Also known as *Kaptimic* {ch:label#zeitler} *KIDian* {ch:label#dozenal} 

`101001010110` {=ch:101001010110 .ch:Set ch:value}=`2646` {ch:decimal ^^xsd:integer} -  **Mixolydian Hexatonic** {label}. Also known as *P'yongjo* {ch:label#korean} *Yosen* {ch:label#unknown} *Narayani* {ch:label#unknown} *Suposhini* {ch:label#unknown} *Andolika* {ch:label#unknown} *Raga Darbar* {ch:label#carnatic} *Gorakh Kalyan* {ch:label#hindustani} *Lothimic* {ch:label#zeitler} *KIFian* {ch:label#dozenal} 

`111001010110` {=ch:111001010110 .ch:Set ch:value}=`3670` {ch:decimal ^^xsd:integer} -  **Mela Vanaspati** {label}. Also known as *Vanaspathi* {ch:label#carnatic} *Dorian 23* {ch:label#bedwell} *Zaptian* {ch:label#zeitler} *KIGian* {ch:label#dozenal} *Vanaspati* {ch:label#melakarta} *4th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100101010110` {=ch:100101010110 .ch:Set ch:value}=`2390` {ch:decimal ^^xsd:integer} -  **Raga Manohari** {label}. Also known as *Hoi Vong Co Day Dao* {ch:label#southeast_asia} *Malavasri* {ch:label#unknown} *Darmic* {ch:label#zeitler} *KIHian* {ch:label#dozenal} 

`110101010110` {=ch:110101010110 .ch:Set ch:value}=`3414` {ch:decimal ^^xsd:integer} -  **Dorian 2** {label}. Also known as *Phrygian 6* {ch:label#western_altered} *Mela Natakapriya* {ch:label#carnatic} *Raga Natabharanam* {ch:label#carnatic} *Jazz Minor Inverse* {ch:label#jazz} *Phrygian-Mixolydian* {ch:label#western_mixed} *Ahiri Todi* {ch:label#unknown} *Javanese Pelog* {ch:label#indonesian} *Pelog* {ch:label#indonesian} *Mixolythian* {ch:label#zeitler} *JANian* {ch:label#dozenal} *Natakapriya* {ch:label#melakarta} *10th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101101010110` {=ch:101101010110 .ch:Set ch:value}=`2902` {ch:decimal ^^xsd:integer} -  **Dorian** {label}. Also known as *Thang Kruat* {ch:label#western} *Modern Dorian* {ch:label#western} *Gregorian Nr.8* {ch:label#western} *Khmer Hepatatonic 5* {ch:label#southeast_asia} *Thang Nawk* {ch:label#thailand} *Greek Phrygian* {ch:label#greek} *Medieval Dorian* {ch:label#medieval} *Medieval Hypomixolydian* {ch:label#medieval} *Kafi That* {ch:label#hindustani} *Kafi Theta* {ch:label#hindustani} *That Kafi* {ch:label#hindustani} *Mela Kharaharapriya* {ch:label#carnatic} *Raga Bageshri* {ch:label#carnatic} *Karakarapriya* {ch:label#carnatic} *Bhimpalasi* {ch:label#unknown} *Nayaki Kanada* {ch:label#unknown} *Sriraga* {ch:label#unknown} *Ritigaula* {ch:label#unknown} *Huseni* {ch:label#unknown} *Kanara* {ch:label#unknown} *Yu* {ch:label#unknown} *Nam* {ch:label#unknown} *Banshikichô [from Bb]* {ch:label#japanese} *Hyojo* {ch:label#japanese} *Oshikicho* {ch:label#japanese} *Banshikicho* {ch:label#japanese} *Mischung 5* {ch:label#schenkerian} *Gregorian Number 8* {ch:label#gregorian_numbered} *Eskimo Heptatonic* {ch:label#exoticisms} *DORian* {ch:label#dozenal} *Kharaharapriya* {ch:label#melakarta} *22nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111101010110` {=ch:111101010110 .ch:Set ch:value}=`3926` {ch:decimal ^^xsd:integer} -  **Adonai Malakh** {label}. Also known as *Adonai Malah* {ch:label#jewish} *Jewish* {ch:label#exoticisms} *Spanish Octamode* {ch:label#exoticisms} *Spanish Octamode Basic* {ch:label#western} *Ragyllic* {ch:label#zeitler} *KILian* {ch:label#dozenal} 

`100011010110` {=ch:100011010110 .ch:Set ch:value}=`2262` {ch:decimal ^^xsd:integer} -  **Raga Khamas** {label}. Also known as *Desya Khamas* {ch:label#unknown} *Bahudari* {ch:label#unknown} *Garimic* {ch:label#zeitler} *KOMian* {ch:label#dozenal} 

`110011010110` {=ch:110011010110 .ch:Set ch:value}=`3286` {ch:decimal ^^xsd:integer} -  **Dominant 2** {label}. Also known as *Harmonic Minor Inverse* {ch:label#western} *Mixolydian 2* {ch:label#western_altered} *Mela Cakravaka* {ch:label#carnatic} *Mela Chakravakam* {ch:label#carnatic} *Raga Ahir Bhairav* {ch:label#carnatic} *Bindumalini* {ch:label#unknown} *Vegavahini* {ch:label#unknown} *Zanjaran* {ch:label#arabic} *Mugham Humayun* {ch:label#azerbaijan} *Aeronian* {ch:label#zeitler} *KONian* {ch:label#dozenal} *Chakravakam* {ch:label#melakarta} *16th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101011010110` {=ch:101011010110 .ch:Set ch:value}=`2774` {ch:decimal ^^xsd:integer} -  **Mixolydian** {label}. Also known as *Modern Mixolydian* {ch:label#western} *Melodic Minor Descending* {ch:label#western} *Hypermixolydian* {ch:label#western} *Khmer Hepatatonic 1* {ch:label#southeast_asia} *Thang Phiang Aw Lang* {ch:label#thailand} *Mugham Rast* {ch:label#azerbaijan} *Greek Hyperlydian* {ch:label#greek} *Greek Hypophrygian* {ch:label#greek} *Greek Ionian* {ch:label#greek} *Greek Iastian* {ch:label#greek} *Greek Hypoerlydian* {ch:label#greek} *Greek Medieval Hypoionian* {ch:label#greek} *Drómos Kioúrdi desc* {ch:label#greek} *That Khammaj* {ch:label#hindustani} *Khamaj That* {ch:label#hindustani} *Khamaj Theta* {ch:label#hindustani} *Harikambhodji* {ch:label#carnatic} *Mela Harikambhoji* {ch:label#carnatic} *Raga Harini* {ch:label#carnatic} *Medieval Mixolydian* {ch:label#medieval} *Janjhuti* {ch:label#unknown} *Khambhavati* {ch:label#unknown} *Surati* {ch:label#unknown} *Balahamsa* {ch:label#unknown} *Devamanohari* {ch:label#unknown} *Enharmonic Byzantine Liturgical* {ch:label#unknown} *Rast Descending* {ch:label#unknown} *Mischung 3* {ch:label#schenkerian} *Gregorian Number 7* {ch:label#gregorian_numbered} *Ching* {ch:label#chinese} *MIXian* {ch:label#dozenal} *Harikambhoji* {ch:label#melakarta} *28th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111011010110` {=ch:111011010110 .ch:Set ch:value}=`3798` {ch:decimal ^^xsd:integer} -  **Lyryllic** {label}. Also known as *KOQian* {ch:label#dozenal} 

`100111010110` {=ch:100111010110 .ch:Set ch:value}=`2518` {ch:decimal ^^xsd:integer} -  **Dominant 2** {label}. Also known as *Mela Vagadhisvari* {ch:label#carnatic} *Vagadhishvari* {ch:label#carnatic} *Raga Bhogachayanata* {ch:label#carnatic} *Mixolydian 2* {ch:label#western_altered} *Nandkauns* {ch:label#unknown} *Ganavaridhi* {ch:label#unknown} *Chayanata* {ch:label#unknown} *Bluesy Rock 'n Roll* {ch:label#jazz} *Ionycrian* {ch:label#zeitler} *KORian* {ch:label#dozenal} *Vagadheeswari* {ch:label#melakarta} *34th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110111010110` {=ch:110111010110 .ch:Set ch:value}=`3542` {ch:decimal ^^xsd:integer} -  **JG Octatonic** {label}. Also known as *Poryllic* {ch:label#zeitler} *KOSian* {ch:label#dozenal} 

`101111010110` {=ch:101111010110 .ch:Set ch:value}=`3030` {ch:decimal ^^xsd:integer} -  **Minor Bebop** {label}. Also known as *Dorian Bebop* {ch:label#jazz} *Bebop Dorian* {ch:label#jazz} *Mixodorian* {ch:label#western_mixed} *Mixolydian/Dorian Mixed* {ch:label#western_mixed} *Raga Zilla* {ch:label#carnatic} *Quartal Octamode 1st Rotation* {ch:label#western} *Mixodyllic* {ch:label#zeitler} *KOTian* {ch:label#dozenal} 

`111111010110` {=ch:111111010110 .ch:Set ch:value}=`4054` {ch:decimal ^^xsd:integer} -  **Sydygic** {label}. Also known as *KOVian* {ch:label#dozenal} 

`100000110110` {=ch:100000110110 .ch:Set ch:value}=`2102` {ch:decimal ^^xsd:integer} -  **KOWian** {label}.

`110000110110` {=ch:110000110110 .ch:Set ch:value}=`3126` {ch:decimal ^^xsd:integer} -  **KOXian** {label}.

`101000110110` {=ch:101000110110 .ch:Set ch:value}=`2614` {ch:decimal ^^xsd:integer} -  **Raga Sarasvati** {label}. Also known as *Socrimic* {ch:label#zeitler} *KOYian* {ch:label#dozenal} 

`111000110110` {=ch:111000110110 .ch:Set ch:value}=`3638` {ch:decimal ^^xsd:integer} -  **Lydian 723** {label}. Also known as *Mela Navanitam* {ch:label#carnatic} *Navanitham* {ch:label#carnatic} *Raga Nabhomani* {ch:label#carnatic} *Dagian* {ch:label#zeitler} *KOZian* {ch:label#dozenal} *Navaneetam* {ch:label#melakarta} *40th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`100100110110` {=ch:100100110110 .ch:Set ch:value}=`2358` {ch:decimal ^^xsd:integer} -  **Raga Madhukauns** {label}. Also known as *Thalimic* {ch:label#zeitler} *KOBian* {ch:label#dozenal} 

`110100110110` {=ch:110100110110 .ch:Set ch:value}=`3382` {ch:decimal ^^xsd:integer} -  **Dorian 24** {label}. Also known as *Mela Sadvidhamargini* {ch:label#carnatic} *Survarnangi* {ch:label#carnatic} *Raga Sthavarajam* {ch:label#carnatic} *Hungarian Major 6th Mode* {ch:label#western} *Alternating Heptamode 4th Rotation* {ch:label#western} *Tivravahini* {ch:label#unknown} *Phrylian* {ch:label#zeitler} *KOCian* {ch:label#dozenal} *Shadvidamargini* {ch:label#melakarta} *46th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101100110110` {=ch:101100110110 .ch:Set ch:value}=`2870` {ch:decimal ^^xsd:integer} -  **Dorian 4** {label}. Also known as *Raga Desisimharavam* {ch:label#carnatic} *Mela Hemavati* {ch:label#carnatic} *Tunisian* {ch:label#unknown} *Souzinak Minor* {ch:label#unknown} *Peiraiotikos Minor* {ch:label#unknown} *Nigriz* {ch:label#unknown} *Pimenikos* {ch:label#unknown} *Kaffa* {ch:label#unknown} *Gnossiennes* {ch:label#unknown} *Ukranian Dorian* {ch:label#exoticisms} *Romanian Scale* {ch:label#exoticisms} *Rumanian Minor* {ch:label#exoticisms} *Ukrainian Minor* {ch:label#exoticisms} *Misheberekh* {ch:label#jewish} *Drómos Nikríz* {ch:label#greek} *Drómos Poimenikó* {ch:label#greek} *Altered Dorian* {ch:label#western} *Katycrian* {ch:label#zeitler} *PROian* {ch:label#dozenal} *Hemavati* {ch:label#melakarta} *58th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111100110110` {=ch:111100110110 .ch:Set ch:value}=`3894` {ch:decimal ^^xsd:integer} -  **Epigyllic** {label}. Also known as *KOFian* {ch:label#dozenal} 

`100010110110` {=ch:100010110110 .ch:Set ch:value}=`2230` {ch:decimal ^^xsd:integer} -  **Raga Vutari** {label}. Also known as *Manimic* {ch:label#zeitler} *KOGian* {ch:label#dozenal} 

`110010110110` {=ch:110010110110 .ch:Set ch:value}=`3254` {ch:decimal ^^xsd:integer} -  **Lydian 72** {label}. Also known as *Mela Ramapriya* {ch:label#carnatic} *Raga Ramamanohari* {ch:label#carnatic} *Romanian Major* {ch:label#exoticisms} *Petrushka* {ch:label#composer} *Epalian* {ch:label#zeitler} *KUHian* {ch:label#dozenal} *Ramapriya* {ch:label#melakarta} *52nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`101010110110` {=ch:101010110110 .ch:Set ch:value}=`2742` {ch:decimal ^^xsd:integer} -  **Acoustic** {label}. Also known as *Lydian Dominant* {ch:label#western} *Overtone Scale* {ch:label#western} *Overtone* {ch:label#western} *Overtone Dominant* {ch:label#western} *Lydian 7* {ch:label#bedwell} *Mixolydian 4* {ch:label#western_altered} *Mela Vacaspati* {ch:label#carnatic} *Raga Bhusavati* {ch:label#carnatic} *Bhusavali* {ch:label#carnatic} *Vachaspathi* {ch:label#carnatic} *Lydian-Mixolydian* {ch:label#western_mixed} *Lydian-Mixolydian Combo* {ch:label#western_mixed} *Bartók* {ch:label#composer} *Lythian* {ch:label#zeitler} *OVTian* {ch:label#dozenal} *Vachaspati* {ch:label#melakarta} *64th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`111010110110` {=ch:111010110110 .ch:Set ch:value}=`3766` {ch:decimal ^^xsd:integer} -  **Aeolyryllic** {label}. Also known as *KUKian* {ch:label#dozenal} 

`100110110110` {=ch:100110110110 .ch:Set ch:value}=`2486` {ch:decimal ^^xsd:integer} -  **Hungarian Major** {label}. Also known as *Mela Nasikabhusani* {ch:label#carnatic} *Raga Nasamani* {ch:label#carnatic} *Nasika Bhushani* {ch:label#carnatic} *Alternating Heptamode 6th Rotation* {ch:label#western} *Mycrian* {ch:label#zeitler} *KULian* {ch:label#dozenal} *Nasikabhushini* {ch:label#melakarta} *70th Melakarta Raga* {ch:label#carnatic_numbered melakarta} 

`110110110110` {=ch:110110110110 .ch:Set ch:value}=`3510` {ch:decimal ^^xsd:integer} -  **Octatonic** {label}. Also known as *Altering Octatonic Mode Basic* {ch:label#western} *Messiaen Mode 2* {ch:label#messiaen} *Second Mode Of Limited Transposition* {ch:label#messiaen} *Messiaen 2nd Mode* {ch:label#messiaen} *Diminished Blues* {ch:label#jazz} *Auxiliary Diminished Blues* {ch:label#jazz} *MinorDimin* {ch:label#zeitler} *JAMian* {ch:label#dozenal} 

`101110110110` {=ch:101110110110 .ch:Set ch:value}=`2998` {ch:decimal ^^xsd:integer} -  **Ionyphyllic** {label}. Also known as *KUNian* {ch:label#dozenal} 

`111110110110` {=ch:111110110110 .ch:Set ch:value}=`4022` {ch:decimal ^^xsd:integer} -  **Pylygic** {label}. Also known as *KUPian* {ch:label#dozenal} 

`100001110110` {=ch:100001110110 .ch:Set ch:value}=`2166` {ch:decimal ^^xsd:integer} -  **KUQian** {label}.

`110001110110` {=ch:110001110110 .ch:Set ch:value}=`3190` {ch:decimal ^^xsd:integer} -  **Lydian 723** {label}. Also known as *Katalian* {ch:label#zeitler} *KURian* {ch:label#dozenal} 

`101001110110` {=ch:101001110110 .ch:Set ch:value}=`2678` {ch:decimal ^^xsd:integer} -  **Lydian 73** {label}. Also known as *Lonian* {ch:label#zeitler} *KUSian* {ch:label#dozenal} 

`111001110110` {=ch:111001110110 .ch:Set ch:value}=`3702` {ch:decimal ^^xsd:integer} -  **Dyryllic** {label}. Also known as *KUTian* {ch:label#dozenal} 

`100101110110` {=ch:100101110110 .ch:Set ch:value}=`2422` {ch:decimal ^^xsd:integer} -  **Lydian 723** {label}. Also known as *Blues Heptatonic II* {ch:label#jazz} *Rythian* {ch:label#zeitler} *KUVian* {ch:label#dozenal} 

`110101110110` {=ch:110101110110 .ch:Set ch:value}=`3446` {ch:decimal ^^xsd:integer} -  **Stylyllic** {label}. Also known as *KUWian* {ch:label#dozenal} 

`101101110110` {=ch:101101110110 .ch:Set ch:value}=`2934` {ch:decimal ^^xsd:integer} -  **Blues Scale II** {label}. Also known as *Aeoloryllic* {ch:label#zeitler} *KUXian* {ch:label#dozenal} 

`111101110110` {=ch:111101110110 .ch:Set ch:value}=`3958` {ch:decimal ^^xsd:integer} -  **Lyrygic** {label}. Also known as *KUYian* {ch:label#dozenal} 

`100011110110` {=ch:100011110110 .ch:Set ch:value}=`2294` {ch:decimal ^^xsd:integer} -  **Lydian 732** {label}. Also known as *Saptian* {ch:label#zeitler} *KUZian* {ch:label#dozenal} 

`110011110110` {=ch:110011110110 .ch:Set ch:value}=`3318` {ch:decimal ^^xsd:integer} -  **Aerythyllic** {label}. Also known as *KUBian* {ch:label#dozenal} 

`101011110110` {=ch:101011110110 .ch:Set ch:value}=`2806` {ch:decimal ^^xsd:integer} -  **Gocryllic** {label}. Also known as *LABian* {ch:label#dozenal} 

`111011110110` {=ch:111011110110 .ch:Set ch:value}=`3830` {ch:decimal ^^xsd:integer} -  **Youlan** {label}. Also known as *Diminishing Nonamode 3rd Rotation* {ch:label#western} *In Descending* {ch:label#japanese} *Danygic* {ch:label#zeitler} *LACian* {ch:label#dozenal} 

`100111110110` {=ch:100111110110 .ch:Set ch:value}=`2550` {ch:decimal ^^xsd:integer} -  **Tharyllic** {label}. Also known as *LADian* {ch:label#dozenal} 

`110111110110` {=ch:110111110110 .ch:Set ch:value}=`3574` {ch:decimal ^^xsd:integer} -  **Mycrygic** {label}. Also known as *LAFian* {ch:label#dozenal} 

`101111110110` {=ch:101111110110 .ch:Set ch:value}=`3062` {ch:decimal ^^xsd:integer} -  **Blues Enneatonic II** {label}. Also known as *Nine Note Blues* {ch:label#western} *Katagygic* {ch:label#zeitler} *LAGian* {ch:label#dozenal} 

`111111110110` {=ch:111111110110 .ch:Set ch:value}=`4086` {ch:decimal ^^xsd:integer} -  **Aerygyllian** {label}. Also known as *LAHian* {ch:label#dozenal} 

`100000001110` {=ch:100000001110 .ch:Set ch:value}=`2062` {ch:decimal ^^xsd:integer} -  **LAJian** {label}.

`110000001110` {=ch:110000001110 .ch:Set ch:value}=`3086` {ch:decimal ^^xsd:integer} -  **LAKian** {label}.

`101000001110` {=ch:101000001110 .ch:Set ch:value}=`2574` {ch:decimal ^^xsd:integer} -  **LALian** {label}.

`111000001110` {=ch:111000001110 .ch:Set ch:value}=`3598` {ch:decimal ^^xsd:integer} -  **LAMian** {label}.

`100100001110` {=ch:100100001110 .ch:Set ch:value}=`2318` {ch:decimal ^^xsd:integer} -  **LANian** {label}.

`110100001110` {=ch:110100001110 .ch:Set ch:value}=`3342` {ch:decimal ^^xsd:integer} -  **LAPian** {label}.

`101100001110` {=ch:101100001110 .ch:Set ch:value}=`2830` {ch:decimal ^^xsd:integer} -  **LAQian** {label}.

`111100001110` {=ch:111100001110 .ch:Set ch:value}=`3854` {ch:decimal ^^xsd:integer} -  **Alt 6534** {label}. Also known as *LARian* {ch:label#dozenal} 

`100010001110` {=ch:100010001110 .ch:Set ch:value}=`2190` {ch:decimal ^^xsd:integer} -  **Ranitonic** {label}. Also known as *LASian* {ch:label#dozenal} 

`110010001110` {=ch:110010001110 .ch:Set ch:value}=`3214` {ch:decimal ^^xsd:integer} -  **Kyptimic** {label}. Also known as *LATian* {ch:label#dozenal} 

`101010001110` {=ch:101010001110 .ch:Set ch:value}=`2702` {ch:decimal ^^xsd:integer} -  **Katothimic** {label}. Also known as *LAVian* {ch:label#dozenal} 

`111010001110` {=ch:111010001110 .ch:Set ch:value}=`3726` {ch:decimal ^^xsd:integer} -  **Alt 653** {label}. Also known as *Godian* {ch:label#zeitler} *LEWian* {ch:label#dozenal} 

`100110001110` {=ch:100110001110 .ch:Set ch:value}=`2446` {ch:decimal ^^xsd:integer} -  **Phrythimic** {label}. Also known as *LEXian* {ch:label#dozenal} 

`110110001110` {=ch:110110001110 .ch:Set ch:value}=`3470` {ch:decimal ^^xsd:integer} -  **Alt 65** {label}. Also known as *Pydian* {ch:label#zeitler} *LEYian* {ch:label#dozenal} 

`101110001110` {=ch:101110001110 .ch:Set ch:value}=`2958` {ch:decimal ^^xsd:integer} -  **Dorian +4** {label}. Also known as *Aeradian* {ch:label#zeitler} *LEZian* {ch:label#dozenal} 

`111110001110` {=ch:111110001110 .ch:Set ch:value}=`3982` {ch:decimal ^^xsd:integer} -  **Phralyllic** {label}. Also known as *LEBian* {ch:label#dozenal} 

`100001001110` {=ch:100001001110 .ch:Set ch:value}=`2126` {ch:decimal ^^xsd:integer} -  **LECian** {label}.

`110001001110` {=ch:110001001110 .ch:Set ch:value}=`3150` {ch:decimal ^^xsd:integer} -  **Katygimic** {label}. Also known as *LEDian* {ch:label#dozenal} 

`101001001110` {=ch:101001001110 .ch:Set ch:value}=`2638` {ch:decimal ^^xsd:integer} -  **Pathimic** {label}. Also known as *LEFian* {ch:label#dozenal} 

`111001001110` {=ch:111001001110 .ch:Set ch:value}=`3662` {ch:decimal ^^xsd:integer} -  **Dominant +23** {label}. Also known as *Pothian* {ch:label#zeitler} *LEGian* {ch:label#dozenal} 

`100101001110` {=ch:100101001110 .ch:Set ch:value}=`2382` {ch:decimal ^^xsd:integer} -  **Ionacrimic** {label}. Also known as *LEHian* {ch:label#dozenal} 

`110101001110` {=ch:110101001110 .ch:Set ch:value}=`3406` {ch:decimal ^^xsd:integer} -  **Dorian +2** {label}. Also known as *Byptian* {ch:label#zeitler} *LEJian* {ch:label#dozenal} 

`101101001110` {=ch:101101001110 .ch:Set ch:value}=`2894` {ch:decimal ^^xsd:integer} -  **Dorian +** {label}. Also known as *Dalian* {ch:label#zeitler} *LEKian* {ch:label#dozenal} 

`111101001110` {=ch:111101001110 .ch:Set ch:value}=`3918` {ch:decimal ^^xsd:integer} -  **Zogyllic** {label}. Also known as *LELian* {ch:label#dozenal} 

`100011001110` {=ch:100011001110 .ch:Set ch:value}=`2254` {ch:decimal ^^xsd:integer} -  **Thogimic** {label}. Also known as *LEMian* {ch:label#dozenal} 

`110011001110` {=ch:110011001110 .ch:Set ch:value}=`3278` {ch:decimal ^^xsd:integer} -  **Dominant +2** {label}. Also known as *Ionygian* {ch:label#zeitler} *LENian* {ch:label#dozenal} 

`101011001110` {=ch:101011001110 .ch:Set ch:value}=`2766` {ch:decimal ^^xsd:integer} -  **Mixolydian Augmented** {label}. Also known as *Dominant +* {ch:label#bedwell} *Lagian* {ch:label#zeitler} *LEPian* {ch:label#dozenal} 

`111011001110` {=ch:111011001110 .ch:Set ch:value}=`3790` {ch:decimal ^^xsd:integer} -  **Thacryllic** {label}. Also known as *LEQian* {ch:label#dozenal} 

`100111001110` {=ch:100111001110 .ch:Set ch:value}=`2510` {ch:decimal ^^xsd:integer} -  **Chromatic Hypodorian Inverse** {label}. Also known as *Dominant +2* {ch:label#bedwell} *Epogian* {ch:label#zeitler} *LIRian* {ch:label#dozenal} 

`110111001110` {=ch:110111001110 .ch:Set ch:value}=`3534` {ch:decimal ^^xsd:integer} -  **Zacryllic** {label}. Also known as *LISian* {ch:label#dozenal} 

`101111001110` {=ch:101111001110 .ch:Set ch:value}=`3022` {ch:decimal ^^xsd:integer} -  **Phrynyllic** {label}. Also known as *LITian* {ch:label#dozenal} 

`111111001110` {=ch:111111001110 .ch:Set ch:value}=`4046` {ch:decimal ^^xsd:integer} -  **Marygic** {label}. Also known as *LIVian* {ch:label#dozenal} 

`100000101110` {=ch:100000101110 .ch:Set ch:value}=`2094` {ch:decimal ^^xsd:integer} -  **LIWian** {label}.

`110000101110` {=ch:110000101110 .ch:Set ch:value}=`3118` {ch:decimal ^^xsd:integer} -  **LIXian** {label}.

`101000101110` {=ch:101000101110 .ch:Set ch:value}=`2606` {ch:decimal ^^xsd:integer} -  **Phrygimic** {label}. Also known as *LIYian* {ch:label#dozenal} 

`111000101110` {=ch:111000101110 .ch:Set ch:value}=`3630` {ch:decimal ^^xsd:integer} -  **Lydian 7+23** {label}. Also known as *Pycrian* {ch:label#zeitler} *LIZian* {ch:label#dozenal} 

`100100101110` {=ch:100100101110 .ch:Set ch:value}=`2350` {ch:decimal ^^xsd:integer} -  **Thagimic** {label}. Also known as *LIBian* {ch:label#dozenal} 

`110100101110` {=ch:110100101110 .ch:Set ch:value}=`3374` {ch:decimal ^^xsd:integer} -  **Lydian 7+23** {label}. Also known as *Solian* {ch:label#zeitler} *LICian* {ch:label#dozenal} 

`101100101110` {=ch:101100101110 .ch:Set ch:value}=`2862` {ch:decimal ^^xsd:integer} -  **Lydian 7+3** {label}. Also known as *Katyrian* {ch:label#zeitler} *THOian* {ch:label#dozenal} 

`111100101110` {=ch:111100101110 .ch:Set ch:value}=`3886` {ch:decimal ^^xsd:integer} -  **Aeolyllic** {label}. Also known as *LIFian* {ch:label#dozenal} 

`100010101110` {=ch:100010101110 .ch:Set ch:value}=`2222` {ch:decimal ^^xsd:integer} -  **Dathimic** {label}. Also known as *LIGian* {ch:label#dozenal} 

`110010101110` {=ch:110010101110 .ch:Set ch:value}=`3246` {ch:decimal ^^xsd:integer} -  **Lydian 7+2** {label}. Also known as *Persichetti Scale* {ch:label#composer} *Epyphian* {ch:label#zeitler} *LIHian* {ch:label#dozenal} 

`101010101110` {=ch:101010101110 .ch:Set ch:value}=`2734` {ch:decimal ^^xsd:integer} -  **Lydian 7+** {label}. Also known as *Aeroptian* {ch:label#zeitler} *LIJian* {ch:label#dozenal} 

`111010101110` {=ch:111010101110 .ch:Set ch:value}=`3758` {ch:decimal ^^xsd:integer} -  **Mixoryllic** {label}. Also known as *LIKian* {ch:label#dozenal} 

`100110101110` {=ch:100110101110 .ch:Set ch:value}=`2478` {ch:decimal ^^xsd:integer} -  **Lydian 7+2** {label}. Also known as *Korian* {ch:label#zeitler} *LILian* {ch:label#dozenal} 

`110110101110` {=ch:110110101110 .ch:Set ch:value}=`3502` {ch:decimal ^^xsd:integer} -  **Mixopyryllic** {label}. Also known as *LOMian* {ch:label#dozenal} 

`101110101110` {=ch:101110101110 .ch:Set ch:value}=`2990` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 6 Rotation 1** {label}. Also known as *Epotyllic* {ch:label#zeitler} *LONian* {ch:label#dozenal} 

`111110101110` {=ch:111110101110 .ch:Set ch:value}=`4014` {ch:decimal ^^xsd:integer} -  **Aerocrygic** {label}. Also known as *LOPian* {ch:label#dozenal} 

`100001101110` {=ch:100001101110 .ch:Set ch:value}=`2158` {ch:decimal ^^xsd:integer} -  **LOQian** {label}.

`110001101110` {=ch:110001101110 .ch:Set ch:value}=`3182` {ch:decimal ^^xsd:integer} -  **Lydian 7+23** {label}. Also known as *Thalian* {ch:label#zeitler} *LORian* {ch:label#dozenal} 

`101001101110` {=ch:101001101110 .ch:Set ch:value}=`2670` {ch:decimal ^^xsd:integer} -  **Lydian 7+3** {label}. Also known as *Ionylian* {ch:label#zeitler} *LOSian* {ch:label#dozenal} 

`111001101110` {=ch:111001101110 .ch:Set ch:value}=`3694` {ch:decimal ^^xsd:integer} -  **Salyllic** {label}. Also known as *LOTian* {ch:label#dozenal} 

`100101101110` {=ch:100101101110 .ch:Set ch:value}=`2414` {ch:decimal ^^xsd:integer} -  **Lydian 7+23** {label}. Also known as *Ionopian* {ch:label#zeitler} *LOVian* {ch:label#dozenal} 

`110101101110` {=ch:110101101110 .ch:Set ch:value}=`3438` {ch:decimal ^^xsd:integer} -  **Moptyllic** {label}. Also known as *LOWian* {ch:label#dozenal} 

`101101101110` {=ch:101101101110 .ch:Set ch:value}=`2926` {ch:decimal ^^xsd:integer} -  **Ionidyllic** {label}. Also known as *LOXian* {ch:label#dozenal} 

`111101101110` {=ch:111101101110 .ch:Set ch:value}=`3950` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode Basic** {label}. Also known as *Rocrygic* {ch:label#zeitler} *LOYian* {ch:label#dozenal} 

`100011101110` {=ch:100011101110 .ch:Set ch:value}=`2286` {ch:decimal ^^xsd:integer} -  **Lydian 7+32** {label}. Also known as *Katacrian* {ch:label#zeitler} *LOZian* {ch:label#dozenal} 

`110011101110` {=ch:110011101110 .ch:Set ch:value}=`3310` {ch:decimal ^^xsd:integer} -  **Lynyllic** {label}. Also known as *LOBian* {ch:label#dozenal} 

`101011101110` {=ch:101011101110 .ch:Set ch:value}=`2798` {ch:decimal ^^xsd:integer} -  **Epicryllic** {label}. Also known as *SIVian* {ch:label#dozenal} 

`111011101110` {=ch:111011101110 .ch:Set ch:value}=`3822` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 3 Rotation 1** {label}. Also known as *Messiaen Mode 3 Inverse* {ch:label#messiaen} *Tcherepnin Mode III* {ch:label#western} *Tcherepnin Mode 3* {ch:label#western} *Tcherepnin Nonatonic Mode 3* {ch:label#composer} *Stynygic* {ch:label#zeitler} *LODian* {ch:label#dozenal} 

`100111101110` {=ch:100111101110 .ch:Set ch:value}=`2542` {ch:decimal ^^xsd:integer} -  **Zagyllic** {label}. Also known as *LOFian* {ch:label#dozenal} 

`110111101110` {=ch:110111101110 .ch:Set ch:value}=`3566` {ch:decimal ^^xsd:integer} -  **Thydygic** {label}. Also known as *LOGian* {ch:label#dozenal} 

`101111101110` {=ch:101111101110 .ch:Set ch:value}=`3054` {ch:decimal ^^xsd:integer} -  **Sacrygic** {label}. Also known as *LUHian* {ch:label#dozenal} 

`111111101110` {=ch:111111101110 .ch:Set ch:value}=`4078` {ch:decimal ^^xsd:integer} -  **Rocryllian** {label}. Also known as *LUJian* {ch:label#dozenal} 

`100000011110` {=ch:100000011110 .ch:Set ch:value}=`2078` {ch:decimal ^^xsd:integer} -  **LUKian** {label}.

`110000011110` {=ch:110000011110 .ch:Set ch:value}=`3102` {ch:decimal ^^xsd:integer} -  **LULian** {label}.

`101000011110` {=ch:101000011110 .ch:Set ch:value}=`2590` {ch:decimal ^^xsd:integer} -  **LUMian** {label}.

`111000011110` {=ch:111000011110 .ch:Set ch:value}=`3614` {ch:decimal ^^xsd:integer} -  **Alt 6534** {label}. Also known as *LUNian* {ch:label#dozenal} 

`100100011110` {=ch:100100011110 .ch:Set ch:value}=`2334` {ch:decimal ^^xsd:integer} -  **Aeolycrimic** {label}. Also known as *LUPian* {ch:label#dozenal} 

`110100011110` {=ch:110100011110 .ch:Set ch:value}=`3358` {ch:decimal ^^xsd:integer} -  **Dorian +24** {label}. Also known as *Stogian* {ch:label#zeitler} *LUQian* {ch:label#dozenal} 

`101100011110` {=ch:101100011110 .ch:Set ch:value}=`2846` {ch:decimal ^^xsd:integer} -  **Dorian +4** {label}. Also known as *Mocrian* {ch:label#zeitler} *LURian* {ch:label#dozenal} 

`111100011110` {=ch:111100011110 .ch:Set ch:value}=`3870` {ch:decimal ^^xsd:integer} -  **Mycryllic** {label}. Also known as *LUSian* {ch:label#dozenal} 

`100010011110` {=ch:100010011110 .ch:Set ch:value}=`2206` {ch:decimal ^^xsd:integer} -  **Galimic** {label}. Also known as *LUTian* {ch:label#dozenal} 

`110010011110` {=ch:110010011110 .ch:Set ch:value}=`3230` {ch:decimal ^^xsd:integer} -  **Dominant +24** {label}. Also known as *Dathian* {ch:label#zeitler} *LUVian* {ch:label#dozenal} 

`101010011110` {=ch:101010011110 .ch:Set ch:value}=`2718` {ch:decimal ^^xsd:integer} -  **Dominant +4** {label}. Also known as *Aeranian* {ch:label#zeitler} *LUWian* {ch:label#dozenal} 

`111010011110` {=ch:111010011110 .ch:Set ch:value}=`3742` {ch:decimal ^^xsd:integer} -  **Malyllic** {label}. Also known as *LUXian* {ch:label#dozenal} 

`100110011110` {=ch:100110011110 .ch:Set ch:value}=`2462` {ch:decimal ^^xsd:integer} -  **Dominant +24** {label}. Also known as *Zarian* {ch:label#zeitler} *LUYian* {ch:label#dozenal} 

`110110011110` {=ch:110110011110 .ch:Set ch:value}=`3486` {ch:decimal ^^xsd:integer} -  **Ionoyllic** {label}. Also known as *LUZian* {ch:label#dozenal} 

`101110011110` {=ch:101110011110 .ch:Set ch:value}=`2974` {ch:decimal ^^xsd:integer} -  **Mathyllic** {label}. Also known as *LUBian* {ch:label#dozenal} 

`111110011110` {=ch:111110011110 .ch:Set ch:value}=`3998` {ch:decimal ^^xsd:integer} -  **Gonygic** {label}. Also known as *MABian* {ch:label#dozenal} 

`100001011110` {=ch:100001011110 .ch:Set ch:value}=`2142` {ch:decimal ^^xsd:integer} -  **MACian** {label}.

`110001011110` {=ch:110001011110 .ch:Set ch:value}=`3166` {ch:decimal ^^xsd:integer} -  **Dominant +234** {label}. Also known as *Sonian* {ch:label#zeitler} *MADian* {ch:label#dozenal} 

`101001011110` {=ch:101001011110 .ch:Set ch:value}=`2654` {ch:decimal ^^xsd:integer} -  **Dominant +34** {label}. Also known as *Pyrian* {ch:label#zeitler} *MAFian* {ch:label#dozenal} 

`111001011110` {=ch:111001011110 .ch:Set ch:value}=`3678` {ch:decimal ^^xsd:integer} -  **Katolyllic** {label}. Also known as *MAGian* {ch:label#dozenal} 

`100101011110` {=ch:100101011110 .ch:Set ch:value}=`2398` {ch:decimal ^^xsd:integer} -  **Dominant +234** {label}. Also known as *Soptian* {ch:label#zeitler} *MAHian* {ch:label#dozenal} 

`110101011110` {=ch:110101011110 .ch:Set ch:value}=`3422` {ch:decimal ^^xsd:integer} -  **Epocryllic** {label}. Also known as *MAJian* {ch:label#dozenal} 

`101101011110` {=ch:101101011110 .ch:Set ch:value}=`2910` {ch:decimal ^^xsd:integer} -  **Raga Mukhari** {label}. Also known as *Gregorian Nr.1* {ch:label#western} *Quartal Octamode 6th Rotation* {ch:label#western} *Anandabhairavi* {ch:label#hindustani} *Deshi* {ch:label#unknown} *Manji* {ch:label#unknown} *Gregorian Number 1* {ch:label#gregorian_numbered} *Dorian/Aeolian Mixed* {ch:label#western_mixed} *Gadyllic* {ch:label#zeitler} *MAKian* {ch:label#dozenal} 

`111101011110` {=ch:111101011110 .ch:Set ch:value}=`3934` {ch:decimal ^^xsd:integer} -  **Diatonic Dorian Mixed** {label}. Also known as *Mixed Chromatic Dorian* {ch:label#western_mixed} *Chromatic Dorian Mixed* {ch:label#western} *Godygic* {ch:label#zeitler} *MALian* {ch:label#dozenal} 

`100011011110` {=ch:100011011110 .ch:Set ch:value}=`2270` {ch:decimal ^^xsd:integer} -  **Dominant +324** {label}. Also known as *Zorian* {ch:label#zeitler} *MAMian* {ch:label#dozenal} 

`110011011110` {=ch:110011011110 .ch:Set ch:value}=`3294` {ch:decimal ^^xsd:integer} -  **Aerynyllic** {label}. Also known as *MANian* {ch:label#dozenal} 

`101011011110` {=ch:101011011110 .ch:Set ch:value}=`2782` {ch:decimal ^^xsd:integer} -  **Spanish Octamode 6th Rotation** {label}. Also known as *Zyryllic* {ch:label#zeitler} *MAPian* {ch:label#dozenal} 

`111011011110` {=ch:111011011110 .ch:Set ch:value}=`3806` {ch:decimal ^^xsd:integer} -  **Ionocrygic** {label}. Also known as *MAQian* {ch:label#dozenal} 

`100111011110` {=ch:100111011110 .ch:Set ch:value}=`2526` {ch:decimal ^^xsd:integer} -  **Dagyllic** {label}. Also known as *MARian* {ch:label#dozenal} 

`110111011110` {=ch:110111011110 .ch:Set ch:value}=`3550` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode 6th Rotation** {label}. Also known as *Aeradygic* {ch:label#zeitler} *MASian* {ch:label#dozenal} 

`101111011110` {=ch:101111011110 .ch:Set ch:value}=`3038` {ch:decimal ^^xsd:integer} -  **Houseini** {label}. Also known as *Drómos Houzeïni* {ch:label#greek} *Modes of Major Pentatonic Mixed* {ch:label#western_mixed} *Gadygic* {ch:label#zeitler} *MATian* {ch:label#dozenal} 

`111111011110` {=ch:111111011110 .ch:Set ch:value}=`4062` {ch:decimal ^^xsd:integer} -  **Soryllian** {label}. Also known as *MAVian* {ch:label#dozenal} 

`100000111110` {=ch:100000111110 .ch:Set ch:value}=`2110` {ch:decimal ^^xsd:integer} -  **MEWian** {label}.

`110000111110` {=ch:110000111110 .ch:Set ch:value}=`3134` {ch:decimal ^^xsd:integer} -  **Dominant +234** {label}. Also known as *MEXian* {ch:label#dozenal} 

`101000111110` {=ch:101000111110 .ch:Set ch:value}=`2622` {ch:decimal ^^xsd:integer} -  **Dominant +34** {label}. Also known as *Dydian* {ch:label#zeitler} *MEYian* {ch:label#dozenal} 

`111000111110` {=ch:111000111110 .ch:Set ch:value}=`3646` {ch:decimal ^^xsd:integer} -  **Phryptyllic** {label}. Also known as *MEZian* {ch:label#dozenal} 

`100100111110` {=ch:100100111110 .ch:Set ch:value}=`2366` {ch:decimal ^^xsd:integer} -  **Dominant +234** {label}. Also known as *Katoptian* {ch:label#zeitler} *MEBian* {ch:label#dozenal} 

`110100111110` {=ch:110100111110 .ch:Set ch:value}=`3390` {ch:decimal ^^xsd:integer} -  **Sideways Scale** {label}. Also known as *Dimygian* {ch:label#western} *Aeolacryllic* {ch:label#zeitler} *MECian* {ch:label#dozenal} 

`101100111110` {=ch:101100111110 .ch:Set ch:value}=`2878` {ch:decimal ^^xsd:integer} -  **Raga Cintamani** {label}. Also known as *Staryllic* {ch:label#zeitler} *MEDian* {ch:label#dozenal} 

`111100111110` {=ch:111100111110 .ch:Set ch:value}=`3902` {ch:decimal ^^xsd:integer} -  **Zacrygic** {label}. Also known as *MEFian* {ch:label#dozenal} 

`100010111110` {=ch:100010111110 .ch:Set ch:value}=`2238` {ch:decimal ^^xsd:integer} -  **Dominant +234** {label}. Also known as *Gydian* {ch:label#zeitler} *MEGian* {ch:label#dozenal} 

`110010111110` {=ch:110010111110 .ch:Set ch:value}=`3262` {ch:decimal ^^xsd:integer} -  **Lolyllic** {label}. Also known as *MEHian* {ch:label#dozenal} 

`101010111110` {=ch:101010111110 .ch:Set ch:value}=`2750` {ch:decimal ^^xsd:integer} -  **Gygyllic** {label}. Also known as *MEJian* {ch:label#dozenal} 

`111010111110` {=ch:111010111110 .ch:Set ch:value}=`3774` {ch:decimal ^^xsd:integer} -  **Stonygic** {label}. Also known as *MEKian* {ch:label#dozenal} 

`100110111110` {=ch:100110111110 .ch:Set ch:value}=`2494` {ch:decimal ^^xsd:integer} -  **Stacryllic** {label}. Also known as *EGGian* {ch:label#dozenal} 

`110110111110` {=ch:110110111110 .ch:Set ch:value}=`3518` {ch:decimal ^^xsd:integer} -  **Raphygic** {label}. Also known as *MEMian* {ch:label#dozenal} 

`101110111110` {=ch:101110111110 .ch:Set ch:value}=`3006` {ch:decimal ^^xsd:integer} -  **Mocrygic** {label}. Also known as *MENian* {ch:label#dozenal} 

`111110111110` {=ch:111110111110 .ch:Set ch:value}=`4030` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 7 Rotation 4** {label}. Also known as *Epiryllian* {ch:label#zeitler} *MEPian* {ch:label#dozenal} 

`100001111110` {=ch:100001111110 .ch:Set ch:value}=`2174` {ch:decimal ^^xsd:integer} -  **Dominant +342** {label}. Also known as *MEQian* {ch:label#dozenal} 

`110001111110` {=ch:110001111110 .ch:Set ch:value}=`3198` {ch:decimal ^^xsd:integer} -  **Palyllic** {label}. Also known as *MIRian* {ch:label#dozenal} 

`101001111110` {=ch:101001111110 .ch:Set ch:value}=`2686` {ch:decimal ^^xsd:integer} -  **Katycryllic** {label}. Also known as *MISian* {ch:label#dozenal} 

`111001111110` {=ch:111001111110 .ch:Set ch:value}=`3710` {ch:decimal ^^xsd:integer} -  **Zodygic** {label}. Also known as *MITian* {ch:label#dozenal} 

`100101111110` {=ch:100101111110 .ch:Set ch:value}=`2430` {ch:decimal ^^xsd:integer} -  **Mixolydyllic** {label}. Also known as *MIVian* {ch:label#dozenal} 

`110101111110` {=ch:110101111110 .ch:Set ch:value}=`3454` {ch:decimal ^^xsd:integer} -  **Boptygic** {label}. Also known as *MIWian* {ch:label#dozenal} 

`101101111110` {=ch:101101111110 .ch:Set ch:value}=`2942` {ch:decimal ^^xsd:integer} -  **Kiourdi** {label}. Also known as *Mathygic* {ch:label#zeitler} *ISHian* {ch:label#dozenal} 

`111101111110` {=ch:111101111110 .ch:Set ch:value}=`3966` {ch:decimal ^^xsd:integer} -  **Gadyllian** {label}. Also known as *MIYian* {ch:label#dozenal} 

`100011111110` {=ch:100011111110 .ch:Set ch:value}=`2302` {ch:decimal ^^xsd:integer} -  **Stolyllic** {label}. Also known as *MIZian* {ch:label#dozenal} 

`110011111110` {=ch:110011111110 .ch:Set ch:value}=`3326` {ch:decimal ^^xsd:integer} -  **Aerythygic** {label}. Also known as *MIBian* {ch:label#dozenal} 

`101011111110` {=ch:101011111110 .ch:Set ch:value}=`2814` {ch:decimal ^^xsd:integer} -  **Sythygic** {label}. Also known as *MICian* {ch:label#dozenal} 

`111011111110` {=ch:111011111110 .ch:Set ch:value}=`3838` {ch:decimal ^^xsd:integer} -  **Danyllian** {label}. Also known as *MIDian* {ch:label#dozenal} 

`100111111110` {=ch:100111111110 .ch:Set ch:value}=`2558` {ch:decimal ^^xsd:integer} -  **Aeolacrygic** {label}. Also known as *MIFian* {ch:label#dozenal} 

`110111111110` {=ch:110111111110 .ch:Set ch:value}=`3582` {ch:decimal ^^xsd:integer} -  **Lythyllian** {label}. Also known as *MIGian* {ch:label#dozenal} 

`101111111110` {=ch:101111111110 .ch:Set ch:value}=`3070` {ch:decimal ^^xsd:integer} -  **Katogyllian** {label}. Also known as *MIHian* {ch:label#dozenal} 

`111111111110` {=ch:111111111110 .ch:Set ch:value}=`4094` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode** {label}. Also known as *Undecatonic Chromatic* {ch:label#western} *Monatic* {ch:label#zeitler} *ANTian* {ch:label#dozenal} 

`100000000001` {=ch:100000000001 .ch:Set ch:value}=`2049` {ch:decimal ^^xsd:integer} -  **Major Seventh Ditone** {label}. Also known as *Duotonic Chromatic Descending* {ch:label#western} *Eian* {ch:label#dozenal} 

`110000000001` {=ch:110000000001 .ch:Set ch:value}=`3073` {ch:decimal ^^xsd:integer} -  **Tritonic Chromatic 2** {label}. Also known as *MILian* {ch:label#dozenal} 

`101000000001` {=ch:101000000001 .ch:Set ch:value}=`2561` {ch:decimal ^^xsd:integer} -  **POWian** {label}.

`111000000001` {=ch:111000000001 .ch:Set ch:value}=`3585` {ch:decimal ^^xsd:integer} -  **Tetratonic Chromatic 2** {label}. Also known as *MONian* {ch:label#dozenal} 

`100100000001` {=ch:100100000001 .ch:Set ch:value}=`2305` {ch:decimal ^^xsd:integer} -  **MOPian** {label}.

`110100000001` {=ch:110100000001 .ch:Set ch:value}=`3329` {ch:decimal ^^xsd:integer} -  **MOQian** {label}.

`101100000001` {=ch:101100000001 .ch:Set ch:value}=`2817` {ch:decimal ^^xsd:integer} -  **MORian** {label}.

`111100000001` {=ch:111100000001 .ch:Set ch:value}=`3841` {ch:decimal ^^xsd:integer} -  **Pentatonic Chromatic 2** {label}. Also known as *MOSian* {ch:label#dozenal} 

`100010000001` {=ch:100010000001 .ch:Set ch:value}=`2177` {ch:decimal ^^xsd:integer} -  **MOTian** {label}.

`110010000001` {=ch:110010000001 .ch:Set ch:value}=`3201` {ch:decimal ^^xsd:integer} -  **MOVian** {label}.

`101010000001` {=ch:101010000001 .ch:Set ch:value}=`2689` {ch:decimal ^^xsd:integer} -  **MOWian** {label}.

`111010000001` {=ch:111010000001 .ch:Set ch:value}=`3713` {ch:decimal ^^xsd:integer} -  **MOXian** {label}.

`100110000001` {=ch:100110000001 .ch:Set ch:value}=`2433` {ch:decimal ^^xsd:integer} -  **MOYian** {label}.

`110110000001` {=ch:110110000001 .ch:Set ch:value}=`3457` {ch:decimal ^^xsd:integer} -  **MOZian** {label}.

`101110000001` {=ch:101110000001 .ch:Set ch:value}=`2945` {ch:decimal ^^xsd:integer} -  **MOBian** {label}.

`111110000001` {=ch:111110000001 .ch:Set ch:value}=`3969` {ch:decimal ^^xsd:integer} -  **Hexatonic Chromatic 4** {label}. Also known as *MOCian* {ch:label#dozenal} 

`100001000001` {=ch:100001000001 .ch:Set ch:value}=`2113` {ch:decimal ^^xsd:integer} -  **MODian** {label}.

`110001000001` {=ch:110001000001 .ch:Set ch:value}=`3137` {ch:decimal ^^xsd:integer} -  **MOFian** {label}.

`101001000001` {=ch:101001000001 .ch:Set ch:value}=`2625` {ch:decimal ^^xsd:integer} -  **MOGian** {label}.

`111001000001` {=ch:111001000001 .ch:Set ch:value}=`3649` {ch:decimal ^^xsd:integer} -  **MUHian** {label}.

`100101000001` {=ch:100101000001 .ch:Set ch:value}=`2369` {ch:decimal ^^xsd:integer} -  **MUJian** {label}.

`110101000001` {=ch:110101000001 .ch:Set ch:value}=`3393` {ch:decimal ^^xsd:integer} -  **MUKian** {label}.

`101101000001` {=ch:101101000001 .ch:Set ch:value}=`2881` {ch:decimal ^^xsd:integer} -  **MULian** {label}.

`111101000001` {=ch:111101000001 .ch:Set ch:value}=`3905` {ch:decimal ^^xsd:integer} -  **MUMian** {label}.

`100011000001` {=ch:100011000001 .ch:Set ch:value}=`2241` {ch:decimal ^^xsd:integer} -  **MUNian** {label}.

`110011000001` {=ch:110011000001 .ch:Set ch:value}=`3265` {ch:decimal ^^xsd:integer} -  **Raga Megharanji** {label}. Also known as *MUPian* {ch:label#dozenal} 

`101011000001` {=ch:101011000001 .ch:Set ch:value}=`2753` {ch:decimal ^^xsd:integer} -  **MUQian** {label}.

`111011000001` {=ch:111011000001 .ch:Set ch:value}=`3777` {ch:decimal ^^xsd:integer} -  **MURian** {label}.

`100111000001` {=ch:100111000001 .ch:Set ch:value}=`2497` {ch:decimal ^^xsd:integer} -  **RIGian** {label}.

`110111000001` {=ch:110111000001 .ch:Set ch:value}=`3521` {ch:decimal ^^xsd:integer} -  **MUTian** {label}.

`101111000001` {=ch:101111000001 .ch:Set ch:value}=`3009` {ch:decimal ^^xsd:integer} -  **MUVian** {label}.

`111111000001` {=ch:111111000001 .ch:Set ch:value}=`4033` {ch:decimal ^^xsd:integer} -  **Alt 73456** {label}. Also known as *Arcane minor* {ch:label#bedwell} *Chromatic Heptamode 6th Rotation* {ch:label#western} *MUWian* {ch:label#dozenal} 

`100000100001` {=ch:100000100001 .ch:Set ch:value}=`2081` {ch:decimal ^^xsd:integer} -  **MUXian** {label}.

`110000100001` {=ch:110000100001 .ch:Set ch:value}=`3105` {ch:decimal ^^xsd:integer} -  **MUYian** {label}.

`101000100001` {=ch:101000100001 .ch:Set ch:value}=`2593` {ch:decimal ^^xsd:integer} -  **Raga Sumukam** {label}. Also known as *JAJian* {ch:label#dozenal} 

`111000100001` {=ch:111000100001 .ch:Set ch:value}=`3617` {ch:decimal ^^xsd:integer} -  **MUBian** {label}.

`100100100001` {=ch:100100100001 .ch:Set ch:value}=`2337` {ch:decimal ^^xsd:integer} -  **NABian** {label}.

`110100100001` {=ch:110100100001 .ch:Set ch:value}=`3361` {ch:decimal ^^xsd:integer} -  **NACian** {label}.

`101100100001` {=ch:101100100001 .ch:Set ch:value}=`2849` {ch:decimal ^^xsd:integer} -  **NADian** {label}.

`111100100001` {=ch:111100100001 .ch:Set ch:value}=`3873` {ch:decimal ^^xsd:integer} -  **NAFian** {label}.

`100010100001` {=ch:100010100001 .ch:Set ch:value}=`2209` {ch:decimal ^^xsd:integer} -  **Raga Nigamagamini** {label}. Also known as *NAGian* {ch:label#dozenal} 

`110010100001` {=ch:110010100001 .ch:Set ch:value}=`3233` {ch:decimal ^^xsd:integer} -  **NAHian** {label}.

`101010100001` {=ch:101010100001 .ch:Set ch:value}=`2721` {ch:decimal ^^xsd:integer} -  **Raga Kumurdaki** {label}. Also known as *Raga Kumudki* {ch:label#carnatic} *NAJian* {ch:label#dozenal} 

`111010100001` {=ch:111010100001 .ch:Set ch:value}=`3745` {ch:decimal ^^xsd:integer} -  **NAKian** {label}.

`100110100001` {=ch:100110100001 .ch:Set ch:value}=`2465` {ch:decimal ^^xsd:integer} -  **NALian** {label}.

`110110100001` {=ch:110110100001 .ch:Set ch:value}=`3489` {ch:decimal ^^xsd:integer} -  **NAMian** {label}.

`101110100001` {=ch:101110100001 .ch:Set ch:value}=`2977` {ch:decimal ^^xsd:integer} -  **NANian** {label}.

`111110100001` {=ch:111110100001 .ch:Set ch:value}=`4001` {ch:decimal ^^xsd:integer} -  **Alt 73456** {label}. Also known as *Arcane* {ch:label#bedwell} *NAPian* {ch:label#dozenal} 

`100001100001` {=ch:100001100001 .ch:Set ch:value}=`2145` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 5 Truncation 2** {label}. Also known as *Messiaen 5th Mode Truncated Inversed* {ch:label#messiaen} *HOTian* {ch:label#dozenal} 

`110001100001` {=ch:110001100001 .ch:Set ch:value}=`3169` {ch:decimal ^^xsd:integer} -  **NARian** {label}.

`101001100001` {=ch:101001100001 .ch:Set ch:value}=`2657` {ch:decimal ^^xsd:integer} -  **NASian** {label}.

`111001100001` {=ch:111001100001 .ch:Set ch:value}=`3681` {ch:decimal ^^xsd:integer} -  **NATian** {label}.

`100101100001` {=ch:100101100001 .ch:Set ch:value}=`2401` {ch:decimal ^^xsd:integer} -  **NAVian** {label}.

`110101100001` {=ch:110101100001 .ch:Set ch:value}=`3425` {ch:decimal ^^xsd:integer} -  **NEWian** {label}.

`101101100001` {=ch:101101100001 .ch:Set ch:value}=`2913` {ch:decimal ^^xsd:integer} -  **NEXian** {label}.

`111101100001` {=ch:111101100001 .ch:Set ch:value}=`3937` {ch:decimal ^^xsd:integer} -  **Alt 73456** {label}. Also known as *Quixotic minor* {ch:label#bedwell} *NEYian* {ch:label#dozenal} 

`100011100001` {=ch:100011100001 .ch:Set ch:value}=`2273` {ch:decimal ^^xsd:integer} -  **NEZian** {label}.

`110011100001` {=ch:110011100001 .ch:Set ch:value}=`3297` {ch:decimal ^^xsd:integer} -  **NEBian** {label}.

`101011100001` {=ch:101011100001 .ch:Set ch:value}=`2785` {ch:decimal ^^xsd:integer} -  **NECian** {label}.

`111011100001` {=ch:111011100001 .ch:Set ch:value}=`3809` {ch:decimal ^^xsd:integer} -  **Alt 7356** {label}. Also known as *Acerbic minor* {ch:label#bedwell} *NEDian* {ch:label#dozenal} 

`100111100001` {=ch:100111100001 .ch:Set ch:value}=`2529` {ch:decimal ^^xsd:integer} -  **NEFian** {label}.

`110111100001` {=ch:110111100001 .ch:Set ch:value}=`3553` {ch:decimal ^^xsd:integer} -  **Alt 756** {label}. Also known as *Acerbic* {ch:label#bedwell} *NEGian* {ch:label#dozenal} 

`101111100001` {=ch:101111100001 .ch:Set ch:value}=`3041` {ch:decimal ^^xsd:integer} -  **Alt 2756** {label}. Also known as *Labyrinthine* {ch:label#bedwell} *NEHian* {ch:label#dozenal} 

`111111100001` {=ch:111111100001 .ch:Set ch:value}=`4065` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 2** {label}. Also known as *Chromatic Octamode 7th Rotation* {ch:label#western} *NEJian* {ch:label#dozenal} 

`100000010001` {=ch:100000010001 .ch:Set ch:value}=`2065` {ch:decimal ^^xsd:integer} -  **Major Seventh Omit 3** {label}. Also known as *BANian* {ch:label#dozenal} 

`110000010001` {=ch:110000010001 .ch:Set ch:value}=`3089` {ch:decimal ^^xsd:integer} -  **NELian** {label}.

`101000010001` {=ch:101000010001 .ch:Set ch:value}=`2577` {ch:decimal ^^xsd:integer} -  **NEMian** {label}.

`111000010001` {=ch:111000010001 .ch:Set ch:value}=`3601` {ch:decimal ^^xsd:integer} -  **NENian** {label}.

`100100010001` {=ch:100100010001 .ch:Set ch:value}=`2321` {ch:decimal ^^xsd:integer} -  **Dygic** {label}. Also known as *ESSian* {ch:label#dozenal} *Zyphic* {ch:label#zeitler} 

`110100010001` {=ch:110100010001 .ch:Set ch:value}=`3345` {ch:decimal ^^xsd:integer} -  **Ionothitonic** {label}. Also known as *NEQian* {ch:label#dozenal} *Zylitonic* {ch:label#zeitler} 

`101100010001` {=ch:101100010001 .ch:Set ch:value}=`2833` {ch:decimal ^^xsd:integer} -  **Zagitonic** {label}. Also known as *NIRian* {ch:label#dozenal} *Dolitonic* {ch:label#zeitler} 

`111100010001` {=ch:111100010001 .ch:Set ch:value}=`3857` {ch:decimal ^^xsd:integer} -  **Thydimic** {label}. Also known as *NISian* {ch:label#dozenal} *Ponimic* {ch:label#zeitler} 

`100010010001` {=ch:100010010001 .ch:Set ch:value}=`2193` {ch:decimal ^^xsd:integer} -  **Major Seventh** {label}. Also known as *Karen 4 Tone Type 5* {ch:label#southeast_asia} *Thaptic* {ch:label#zeitler} *JEMian* {ch:label#dozenal} 

`110010010001` {=ch:110010010001 .ch:Set ch:value}=`3217` {ch:decimal ^^xsd:integer} -  **Zalitonic** {label}. Also known as *NIVian* {ch:label#dozenal} *Molitonic* {ch:label#zeitler} 

`101010010001` {=ch:101010010001 .ch:Set ch:value}=`2705` {ch:decimal ^^xsd:integer} -  **Raga Hamsadhvani** {label}. Also known as *Raga Hansdhwani* {ch:label#carnatic} *Raga Haunsadhwani* {ch:label#carnatic} *Aerathitonic* {ch:label#zeitler} *NIWian* {ch:label#dozenal} *Magitonic* {ch:label#zeitler} 

`111010010001` {=ch:111010010001 .ch:Set ch:value}=`3729` {ch:decimal ^^xsd:integer} -  **Dyptimic** {label}. Also known as *NIXian* {ch:label#dozenal} *Starimic* {ch:label#zeitler} 

`100110010001` {=ch:100110010001 .ch:Set ch:value}=`2449` {ch:decimal ^^xsd:integer} -  **Ionagitonic** {label}. Also known as *NIYian* {ch:label#dozenal} *Zacritonic* {ch:label#zeitler} 

`110110010001` {=ch:110110010001 .ch:Set ch:value}=`3473` {ch:decimal ^^xsd:integer} -  **Dorimic** {label}. Also known as *NIZian* {ch:label#dozenal} *Lathimic* {ch:label#zeitler} 

`101110010001` {=ch:101110010001 .ch:Set ch:value}=`2961` {ch:decimal ^^xsd:integer} -  **Ionocrimic** {label}. Also known as *NIBian* {ch:label#dozenal} *Bygimic* {ch:label#zeitler} 

`111110010001` {=ch:111110010001 .ch:Set ch:value}=`3985` {ch:decimal ^^xsd:integer} -  **Alt 73465** {label}. Also known as *Byzantine minor* {ch:label#bedwell} *Mygian* {ch:label#zeitler} *NICian* {ch:label#dozenal} *Thadian* {ch:label#zeitler} 

`100001010001` {=ch:100001010001 .ch:Set ch:value}=`2129` {ch:decimal ^^xsd:integer} -  **NIDian** {label}.

`110001010001` {=ch:110001010001 .ch:Set ch:value}=`3153` {ch:decimal ^^xsd:integer} -  **Raga Gauri** {label}. Also known as *Ionythitonic* {ch:label#zeitler} *NIFian* {ch:label#dozenal} *Zathitonic* {ch:label#zeitler} 

`101001010001` {=ch:101001010001 .ch:Set ch:value}=`2641` {ch:decimal ^^xsd:integer} -  **Raga Desh** {label}. Also known as *Tcherepnin Major Pentatonic* {ch:label#composer} *Nam xuan* {ch:label#unknown} *Daritonic* {ch:label#zeitler} *NIGian* {ch:label#dozenal} *Gathitonic* {ch:label#zeitler} 

`111001010001` {=ch:111001010001 .ch:Set ch:value}=`3665` {ch:decimal ^^xsd:integer} -  **Ranimic** {label}. Also known as *NIHian* {ch:label#dozenal} *Stalimic* {ch:label#zeitler} 

`100101010001` {=ch:100101010001 .ch:Set ch:value}=`2385` {ch:decimal ^^xsd:integer} -  **Kagitonic** {label}. Also known as *NIJian* {ch:label#dozenal} *Aeolanitonic* {ch:label#zeitler} 

`110101010001` {=ch:110101010001 .ch:Set ch:value}=`3409` {ch:decimal ^^xsd:integer} -  **Phrydimic** {label}. Also known as *NIKian* {ch:label#dozenal} *Katanimic* {ch:label#zeitler} 

`101101010001` {=ch:101101010001 .ch:Set ch:value}=`2897` {ch:decimal ^^xsd:integer} -  **Raga Sindhura Kafi** {label}. Also known as *Poptimic* {ch:label#zeitler} *GROian* {ch:label#dozenal} *Rycrimic* {ch:label#zeitler} 

`111101010001` {=ch:111101010001 .ch:Set ch:value}=`3921` {ch:decimal ^^xsd:integer} -  **Arcadian minor** {label}. Also known as *Alt 73456* {ch:label#bedwell} *Konian* {ch:label#zeitler} *NOMian* {ch:label#dozenal} *Pythian* {ch:label#zeitler} 

`100011010001` {=ch:100011010001 .ch:Set ch:value}=`2257` {ch:decimal ^^xsd:integer} -  **Ionian Pentatonic** {label}. Also known as *Raga Gambhiranata* {ch:label#carnatic} *Pelog Degung Modern* {ch:label#african} *Ryukyu* {ch:label#unknown} *Vong co* {ch:label#unknown} *Batti Major* {ch:label#ethiopian} *Gonitonic* {ch:label#zeitler} *KIKian* {ch:label#dozenal} *Zolitonic* {ch:label#zeitler} 

`110011010001` {=ch:110011010001 .ch:Set ch:value}=`3281` {ch:decimal ^^xsd:integer} -  **Raga Gaula** {label}. Also known as *Katadimic* {ch:label#zeitler} *NOPian* {ch:label#dozenal} *Katythimic* {ch:label#zeitler} 

`101011010001` {=ch:101011010001 .ch:Set ch:value}=`2769` {ch:decimal ^^xsd:integer} -  **Raga Nalinakanti** {label}. Also known as *Kedaram* {ch:label#unknown} *Vilasini* {ch:label#unknown} *Ionyptimic* {ch:label#zeitler} *NOQian* {ch:label#dozenal} *Dyrimic* {ch:label#zeitler} 

`111011010001` {=ch:111011010001 .ch:Set ch:value}=`3793` {ch:decimal ^^xsd:integer} -  **Arcadian** {label}. Also known as *Alt 7356* {ch:label#bedwell} *Macrian* {ch:label#zeitler} *NORian* {ch:label#dozenal} *Aeopian* {ch:label#zeitler} 

`100111010001` {=ch:100111010001 .ch:Set ch:value}=`2513` {ch:decimal ^^xsd:integer} -  **Donimic** {label}. Also known as *NOSian* {ch:label#dozenal} *Aerycrimic* {ch:label#zeitler} 

`110111010001` {=ch:110111010001 .ch:Set ch:value}=`3537` {ch:decimal ^^xsd:integer} -  **Exotic minor** {label}. Also known as *Alt 756* {ch:label#bedwell} *Bathian* {ch:label#zeitler} *ATLian* {ch:label#dozenal} *Katogian* {ch:label#zeitler} 

`101111010001` {=ch:101111010001 .ch:Set ch:value}=`3025` {ch:decimal ^^xsd:integer} -  **Alt 2756** {label}. Also known as *Melancholic minor* {ch:label#bedwell} *Epothian* {ch:label#zeitler} *NOVian* {ch:label#dozenal} *Epycrian* {ch:label#zeitler} 

`111111010001` {=ch:111111010001 .ch:Set ch:value}=`4049` {ch:decimal ^^xsd:integer} -  **Dacryllic** {label}. Also known as *NOWian* {ch:label#dozenal} *Stycryllic* {ch:label#zeitler} 

`100000110001` {=ch:100000110001 .ch:Set ch:value}=`2097` {ch:decimal ^^xsd:integer} -  **NOXian** {label}.

`110000110001` {=ch:110000110001 .ch:Set ch:value}=`3121` {ch:decimal ^^xsd:integer} -  **NOYian** {label}.

`101000110001` {=ch:101000110001 .ch:Set ch:value}=`2609` {ch:decimal ^^xsd:integer} -  **Raga Vaijayanti** {label}. Also known as *Hamsanadam* {ch:label#carnatic} *African Pentatonic 2* {ch:label#western} *Dygitonic* {ch:label#zeitler} *NOZian* {ch:label#dozenal} *Paptitonic* {ch:label#zeitler} 

`111000110001` {=ch:111000110001 .ch:Set ch:value}=`3633` {ch:decimal ^^xsd:integer} -  **Raga Vijayasri** {label}. Also known as *Aeolimic* {ch:label#zeitler} *NOBian* {ch:label#dozenal} *Daptimic* {ch:label#zeitler} 

`100100110001` {=ch:100100110001 .ch:Set ch:value}=`2353` {ch:decimal ^^xsd:integer} -  **Raga Multani** {label}. Also known as *Batti Mineur* {ch:label#ethiopian} *Kygitonic* {ch:label#zeitler} *NOCian* {ch:label#dozenal} *Lycritonic* {ch:label#zeitler} 

`110100110001` {=ch:110100110001 .ch:Set ch:value}=`3377` {ch:decimal ^^xsd:integer} -  **Zodimic** {label}. Also known as *NODian* {ch:label#dozenal} *Phralimic* {ch:label#zeitler} 

`101100110001` {=ch:101100110001 .ch:Set ch:value}=`2865` {ch:decimal ^^xsd:integer} -  **Raga Amarasenapriya** {label}. Also known as *Logimic* {ch:label#zeitler} *NOFian* {ch:label#dozenal} *Solimic* {ch:label#zeitler} 

`111100110001` {=ch:111100110001 .ch:Set ch:value}=`3889` {ch:decimal ^^xsd:integer} -  **Alt 7346** {label}. Also known as *Acentric minor* {ch:label#bedwell} *Dylian* {ch:label#zeitler} *NOGian* {ch:label#dozenal} *Parian* {ch:label#zeitler} 

`100010110001` {=ch:100010110001 .ch:Set ch:value}=`2225` {ch:decimal ^^xsd:integer} -  **Lydian Pentatonic** {label}. Also known as *Raga Amritavarshini* {ch:label#carnatic} *Malashri* {ch:label#unknown} *Shilangi* {ch:label#unknown} *Chinese* {ch:label#unknown} *Batti Lydian* {ch:label#ethiopian} *Hirajoshi* {ch:label#japanese} *Zolitonic* {ch:label#zeitler} *NUHian* {ch:label#dozenal} *Gonitonic* {ch:label#zeitler} 

`110010110001` {=ch:110010110001 .ch:Set ch:value}=`3249` {ch:decimal ^^xsd:integer} -  **Raga Mandari** {label}. Also known as *Gamakakriya* {ch:label#unknown} *Hamsanarayani* {ch:label#unknown} *Gogimic* {ch:label#zeitler} *NUJian* {ch:label#dozenal} *Epygimic* {ch:label#zeitler} 

`101010110001` {=ch:101010110001 .ch:Set ch:value}=`2737` {ch:decimal ^^xsd:integer} -  **Raga Caturangini** {label}. Also known as *Ratnakanthi* {ch:label#unknown} *Phrolimic* {ch:label#zeitler} *NUKian* {ch:label#dozenal} *Bylimic* {ch:label#zeitler} 

`111010110001` {=ch:111010110001 .ch:Set ch:value}=`3761` {ch:decimal ^^xsd:integer} -  **Phlegmatic minor** {label}. Also known as *Alt 736* {ch:label#bedwell} *Lycrian* {ch:label#zeitler} *NULian* {ch:label#dozenal} *Ionythian* {ch:label#zeitler} 

`100110110001` {=ch:100110110001 .ch:Set ch:value}=`2481` {ch:decimal ^^xsd:integer} -  **Raga Rasamanjari** {label}. Also known as *Ionophimic* {ch:label#zeitler} *NUMian* {ch:label#dozenal} *Laptimic* {ch:label#zeitler} 

`110110110001` {=ch:110110110001 .ch:Set ch:value}=`3505` {ch:decimal ^^xsd:integer} -  **Exotic** {label}. Also known as *Alt 76* {ch:label#bedwell} *Padian* {ch:label#zeitler} *NUNian* {ch:label#dozenal} *Stygian* {ch:label#zeitler} 

`101110110001` {=ch:101110110001 .ch:Set ch:value}=`2993` {ch:decimal ^^xsd:integer} -  **Nomadic minor** {label}. Also known as *Alt 276* {ch:label#bedwell} *Pygian* {ch:label#zeitler} *NUPian* {ch:label#dozenal} *Stythian* {ch:label#zeitler} 

`111110110001` {=ch:111110110001 .ch:Set ch:value}=`4017` {ch:decimal ^^xsd:integer} -  **Poptyllic** {label}. Also known as *NUQian* {ch:label#dozenal} *Dolyllic* {ch:label#zeitler} 

`100001110001` {=ch:100001110001 .ch:Set ch:value}=`2161` {ch:decimal ^^xsd:integer} -  **NURian** {label}.

`110001110001` {=ch:110001110001 .ch:Set ch:value}=`3185` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 5** {label}. Also known as *Messiaen 5th Mode* {ch:label#messiaen} *Fifth Mode Of Limited Transposition* {ch:label#messiaen} *Thodimic* {ch:label#zeitler} *NUSian* {ch:label#dozenal} *Thonimic* {ch:label#zeitler} 

`101001110001` {=ch:101001110001 .ch:Set ch:value}=`2673` {ch:decimal ^^xsd:integer} -  **Kagimic** {label}. Also known as *NUTian* {ch:label#dozenal} *Mythimic* {ch:label#zeitler} 

`111001110001` {=ch:111001110001 .ch:Set ch:value}=`3697` {ch:decimal ^^xsd:integer} -  **Apathetic minor** {label}. Also known as *Locrian 736* {ch:label#bedwell} *Dyrian* {ch:label#zeitler} *NUVian* {ch:label#dozenal} *Ionarian* {ch:label#zeitler} 

`100101110001` {=ch:100101110001 .ch:Set ch:value}=`2417` {ch:decimal ^^xsd:integer} -  **Rathimic** {label}. Also known as *NUWian* {ch:label#dozenal} *Kanimic* {ch:label#zeitler} 

`110101110001` {=ch:110101110001 .ch:Set ch:value}=`3441` {ch:decimal ^^xsd:integer} -  **Pacific minor** {label}. Also known as *Locrian 76* {ch:label#bedwell} *Aeolyptian* {ch:label#zeitler} *NUXian* {ch:label#dozenal} *Thacrian* {ch:label#zeitler} 

`101101110001` {=ch:101101110001 .ch:Set ch:value}=`2929` {ch:decimal ^^xsd:integer} -  **Supine** {label}. Also known as *Locrian 276* {ch:label#bedwell} *Aerogian* {ch:label#zeitler} *NUYian* {ch:label#dozenal} *Aeolathian* {ch:label#zeitler} 

`111101110001` {=ch:111101110001 .ch:Set ch:value}=`3953` {ch:decimal ^^xsd:integer} -  **Lodyllic** {label}. Also known as *NUZian* {ch:label#dozenal} *Thagyllic* {ch:label#zeitler} 

`100011110001` {=ch:100011110001 .ch:Set ch:value}=`2289` {ch:decimal ^^xsd:integer} -  **Mocrimic** {label}. Also known as *NUBian* {ch:label#dozenal} 

`110011110001` {=ch:110011110001 .ch:Set ch:value}=`3313` {ch:decimal ^^xsd:integer} -  **Pacific** {label}. Also known as *Locrian 376* {ch:label#bedwell} *Zydian* {ch:label#zeitler} *OSHian* {ch:label#dozenal} *Aeolacrian* {ch:label#zeitler} 

`101011110001` {=ch:101011110001 .ch:Set ch:value}=`2801` {ch:decimal ^^xsd:integer} -  **Bucolic** {label}. Also known as *Ionian 56* {ch:label#bedwell} *Gorian* {ch:label#zeitler} *OTTian* {ch:label#dozenal} *Zogian* {ch:label#zeitler} 

`111011110001` {=ch:111011110001 .ch:Set ch:value}=`3825` {ch:decimal ^^xsd:integer} -  **Kogyllic** {label}. Also known as *PHLian* {ch:label#dozenal} *Pynyllic* {ch:label#zeitler} 

`100111110001` {=ch:100111110001 .ch:Set ch:value}=`2545` {ch:decimal ^^xsd:integer} -  **Ionian 526** {label}. Also known as *Thylian* {ch:label#zeitler} *OBOian* {ch:label#dozenal} *Thycrian* {ch:label#zeitler} 

`110111110001` {=ch:110111110001 .ch:Set ch:value}=`3569` {ch:decimal ^^xsd:integer} -  **Phraptyllic** {label}. Also known as *OBUian* {ch:label#dozenal} *Aeoladyllic* {ch:label#zeitler} 

`101111110001` {=ch:101111110001 .ch:Set ch:value}=`3057` {ch:decimal ^^xsd:integer} -  **Bydyllic** {label}. Also known as *STRian* {ch:label#dozenal} *Phroryllic* {ch:label#zeitler} 

`111111110001` {=ch:111111110001 .ch:Set ch:value}=`4081` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 2** {label}. Also known as *Chromatic Nonamode 8th Rotation* {ch:label#western} *Stanygic* {ch:label#zeitler} *OTHian* {ch:label#dozenal} *Manygic* {ch:label#zeitler} 

`100000001001` {=ch:100000001001 .ch:Set ch:value}=`2057` {ch:decimal ^^xsd:integer} -  **OLLian** {label}.

`110000001001` {=ch:110000001001 .ch:Set ch:value}=`3081` {ch:decimal ^^xsd:integer} -  **OCOian** {label}.

`101000001001` {=ch:101000001001 .ch:Set ch:value}=`2569` {ch:decimal ^^xsd:integer} -  **OCUian** {label}.

`111000001001` {=ch:111000001001 .ch:Set ch:value}=`3593` {ch:decimal ^^xsd:integer} -  **Raga Kumarapriya** {label}. Also known as *OTRian* {ch:label#dozenal} 

`100100001001` {=ch:100100001001 .ch:Set ch:value}=`2313` {ch:decimal ^^xsd:integer} -  **OSRian** {label}.

`110100001001` {=ch:110100001001 .ch:Set ch:value}=`3337` {ch:decimal ^^xsd:integer} -  **ORKian** {label}.

`101100001001` {=ch:101100001001 .ch:Set ch:value}=`2825` {ch:decimal ^^xsd:integer} -  **ODOian** {label}.

`111100001001` {=ch:111100001001 .ch:Set ch:value}=`3849` {ch:decimal ^^xsd:integer} -  **ODUian** {label}.

`100010001001` {=ch:100010001001 .ch:Set ch:value}=`2185` {ch:decimal ^^xsd:integer} -  **Zyphic** {label}. Also known as *GUMian* {ch:label#dozenal} *Dygic* {ch:label#zeitler} 

`110010001001` {=ch:110010001001 .ch:Set ch:value}=`3209` {ch:decimal ^^xsd:integer} -  **Doptitonic** {label}. Also known as *OSTian* {ch:label#dozenal} *Aeraphitonic* {ch:label#zeitler} 

`101010001001` {=ch:101010001001 .ch:Set ch:value}=`2697` {ch:decimal ^^xsd:integer} -  **Pynitonic** {label}. Also known as *OMPian* {ch:label#dozenal} *Katagitonic* {ch:label#zeitler} 

`111010001001` {=ch:111010001001 .ch:Set ch:value}=`3721` {ch:decimal ^^xsd:integer} -  **Epalimic** {label}. Also known as *OFOian* {ch:label#dozenal} *Phragimic* {ch:label#zeitler} 

`100110001001` {=ch:100110001001 .ch:Set ch:value}=`2441` {ch:decimal ^^xsd:integer} -  **Styditonic** {label}. Also known as *OFUian* {ch:label#dozenal} *Kyritonic* {ch:label#zeitler} 

`110110001001` {=ch:110110001001 .ch:Set ch:value}=`3465` {ch:decimal ^^xsd:integer} -  **Dylimic** {label}. Also known as *OTWian* {ch:label#dozenal} *Katathimic* {ch:label#zeitler} 

`101110001001` {=ch:101110001001 .ch:Set ch:value}=`2953` {ch:decimal ^^xsd:integer} -  **Stynimic** {label}. Also known as *OPLian* {ch:label#dozenal} *Ionylimic* {ch:label#zeitler} 

`111110001001` {=ch:111110001001 .ch:Set ch:value}=`3977` {ch:decimal ^^xsd:integer} -  **Byzantine** {label}. Also known as *Alt 7345* {ch:label#bedwell} *Epydian* {ch:label#zeitler} *OLFian* {ch:label#dozenal} *Kythian* {ch:label#zeitler} 

`100001001001` {=ch:100001001001 .ch:Set ch:value}=`2121` {ch:decimal ^^xsd:integer} -  **OGOian** {label}.

`110001001001` {=ch:110001001001 .ch:Set ch:value}=`3145` {ch:decimal ^^xsd:integer} -  **Raga Kshanika** {label}. Also known as *Ragitonic* {ch:label#zeitler} *OGUian* {ch:label#dozenal} *Stolitonic* {ch:label#zeitler} 

`101001001001` {=ch:101001001001 .ch:Set ch:value}=`2633` {ch:decimal ^^xsd:integer} -  **Raga Priyadharshini** {label}. Also known as *Myditonic* {ch:label#zeitler} *ONBian* {ch:label#dozenal} *Mixitonic* {ch:label#zeitler} 

`111001001001` {=ch:111001001001 .ch:Set ch:value}=`3657` {ch:decimal ^^xsd:integer} -  **Tharimic** {label}. Also known as *OCLian* {ch:label#dozenal} *Epynimic* {ch:label#zeitler} 

`100101001001` {=ch:100101001001 .ch:Set ch:value}=`2377` {ch:decimal ^^xsd:integer} -  **Gothitonic** {label}. Also known as *OMSian* {ch:label#dozenal} *Thoditonic* {ch:label#zeitler} 

`110101001001` {=ch:110101001001 .ch:Set ch:value}=`3401` {ch:decimal ^^xsd:integer} -  **Raga Viyogavarali** {label}. Also known as *Thothimic* {ch:label#zeitler} *OHOian* {ch:label#dozenal} *Palimic* {ch:label#zeitler} 

`101101001001` {=ch:101101001001 .ch:Set ch:value}=`2889` {ch:decimal ^^xsd:integer} -  **Raga Ghantana** {label}. Also known as *Kaushiranjani* {ch:label#unknown} *Kaishikiranjani* {ch:label#unknown} *Aerogimic* {ch:label#zeitler} *OHUian* {ch:label#dozenal} *Thoptimic* {ch:label#zeitler} 

`111101001001` {=ch:111101001001 .ch:Set ch:value}=`3913` {ch:decimal ^^xsd:integer} -  **Alt 7345** {label}. Also known as *Acentric* {ch:label#bedwell} *Gynian* {ch:label#zeitler} *OJUian* {ch:label#dozenal} *Bonian* {ch:label#zeitler} 

`100011001001` {=ch:100011001001 .ch:Set ch:value}=`2249` {ch:decimal ^^xsd:integer} -  **Raga Girija** {label}. Also known as *Bacovia Pentatonic* {ch:label#east_european} *Batti Major 5* {ch:label#ethiopian} *Lycritonic* {ch:label#zeitler} *ORTian* {ch:label#dozenal} *Kygitonic* {ch:label#zeitler} 

`110011001001` {=ch:110011001001 .ch:Set ch:value}=`3273` {ch:decimal ^^xsd:integer} -  **Raga Lalita** {label}. Also known as *Sohini* {ch:label#unknown} *Hamsanandi* {ch:label#unknown} *Lalit Bhairav* {ch:label#hindustani} *Katycrimic* {ch:label#zeitler} *ORFian* {ch:label#dozenal} *Ionodimic* {ch:label#zeitler} 

`101011001001` {=ch:101011001001 .ch:Set ch:value}=`2761` {ch:decimal ^^xsd:integer} -  **Raga Sarasanana** {label}. Also known as *Ionaptimic* {ch:label#zeitler} *ORRian* {ch:label#dozenal} *Dagimic* {ch:label#zeitler} 

`111011001001` {=ch:111011001001 .ch:Set ch:value}=`3785` {ch:decimal ^^xsd:integer} -  **Unorthodox minor** {label}. Also known as *Alt 735* {ch:label#bedwell} *Gadian* {ch:label#zeitler} *ORMian* {ch:label#dozenal} *Epagian* {ch:label#zeitler} 

`100111001001` {=ch:100111001001 .ch:Set ch:value}=`2505` {ch:decimal ^^xsd:integer} -  **Docrimic** {label}. Also known as *OLOian* {ch:label#dozenal} *Mydimic* {ch:label#zeitler} 

`110111001001` {=ch:110111001001 .ch:Set ch:value}=`3529` {ch:decimal ^^xsd:integer} -  **Unorthodox** {label}. Also known as *Alt 75* {ch:label#bedwell} *Kataptian* {ch:label#zeitler} *OLUian* {ch:label#dozenal} *Stalian* {ch:label#zeitler} 

`101111001001` {=ch:101111001001 .ch:Set ch:value}=`3017` {ch:decimal ^^xsd:integer} -  **Alt 275** {label}. Also known as *Melancholic* {ch:label#bedwell} *Sythian* {ch:label#zeitler} *ODRian* {ch:label#dozenal} *Gacrian* {ch:label#zeitler} 

`111111001001` {=ch:111111001001 .ch:Set ch:value}=`4041` {ch:decimal ^^xsd:integer} -  **Laryllic** {label}. Also known as *MOMian* {ch:label#dozenal} *Zaryllic* {ch:label#zeitler} 

`100000101001` {=ch:100000101001 .ch:Set ch:value}=`2089` {ch:decimal ^^xsd:integer} -  **OFFian** {label}.

`110000101001` {=ch:110000101001 .ch:Set ch:value}=`3113` {ch:decimal ^^xsd:integer} -  **OMOian** {label}.

`101000101001` {=ch:101000101001 .ch:Set ch:value}=`2601` {ch:decimal ^^xsd:integer} -  **Dyptitonic** {label}. Also known as *OMUian* {ch:label#dozenal} *Docritonic* {ch:label#zeitler} 

`111000101001` {=ch:111000101001 .ch:Set ch:value}=`3625` {ch:decimal ^^xsd:integer} -  **Aeolaptimic** {label}. Also known as *SCOian* {ch:label#dozenal} *Podimic* {ch:label#zeitler} 

`100100101001` {=ch:100100101001 .ch:Set ch:value}=`2345` {ch:decimal ^^xsd:integer} -  **Bartók Gamma Chord** {label}. Also known as *Thoditonic* {ch:label#zeitler} *OSKian* {ch:label#dozenal} *Gothitonic* {ch:label#zeitler} 

`110100101001` {=ch:110100101001 .ch:Set ch:value}=`3369` {ch:decimal ^^xsd:integer} -  **Raga Gurjari Todi** {label}. Also known as *Stathimic* {ch:label#zeitler} *OLTian* {ch:label#dozenal} *Mixolimic* {ch:label#zeitler} 

`101100101001` {=ch:101100101001 .ch:Set ch:value}=`2857` {ch:decimal ^^xsd:integer} -  **Takemitsu Linea Mode 1** {label}. Also known as *Takemitsu Tree Line Mode 1* {ch:label#composer} *Takemitsu Linea I* {ch:label#western} *Takemitsu Linea 1* {ch:label#western} *Sorimic* {ch:label#zeitler} *ONOian* {ch:label#dozenal} *Stythimic* {ch:label#zeitler} 

`111100101001` {=ch:111100101001 .ch:Set ch:value}=`3881` {ch:decimal ^^xsd:integer} -  **Alt 734** {label}. Also known as *Soporific* {ch:label#bedwell} *Katorian* {ch:label#zeitler} *ONUian* {ch:label#dozenal} *Morian* {ch:label#zeitler} 

`100010101001` {=ch:100010101001 .ch:Set ch:value}=`2217` {ch:decimal ^^xsd:integer} -  **Karen 5 tone Type 2** {label}. Also known as *Aeolanitonic* {ch:label#zeitler} *OTRian* {ch:label#dozenal} *Kagitonic* {ch:label#zeitler} 

`110010101001` {=ch:110010101001 .ch:Set ch:value}=`3241` {ch:decimal ^^xsd:integer} -  **Paptimic** {label}. Also known as *OBRian* {ch:label#dozenal} *Dalimic* {ch:label#zeitler} 

`101010101001` {=ch:101010101001 .ch:Set ch:value}=`2729` {ch:decimal ^^xsd:integer} -  **Eskimo Hexatonic 2** {label}. Also known as *Thynimic* {ch:label#zeitler} *ONKian* {ch:label#dozenal} *Aeragimic* {ch:label#zeitler} 

`111010101001` {=ch:111010101001 .ch:Set ch:value}=`3753` {ch:decimal ^^xsd:integer} -  **Phlegmatic** {label}. Also known as *Alt 73* {ch:label#bedwell} *Molian* {ch:label#zeitler} *OPOian* {ch:label#dozenal} *Phraptian* {ch:label#zeitler} 

`100110101001` {=ch:100110101001 .ch:Set ch:value}=`2473` {ch:decimal ^^xsd:integer} -  **Zathimic** {label}. Also known as *OPUian* {ch:label#dozenal} *Mothimic* {ch:label#zeitler} 

`110110101001` {=ch:110110101001 .ch:Set ch:value}=`3497` {ch:decimal ^^xsd:integer} -  **Alt 7** {label}. Also known as *Zoptian* {ch:label#zeitler} *ORGian* {ch:label#dozenal} *Phrolian* {ch:label#zeitler} 

`101110101001` {=ch:101110101001 .ch:Set ch:value}=`2985` {ch:decimal ^^xsd:integer} -  **Eccentric** {label}. Also known as *Alt 27* {ch:label#bedwell} *Stagian* {ch:label#zeitler} *OGGian* {ch:label#dozenal} *Epacrian* {ch:label#zeitler} 

`111110101001` {=ch:111110101001 .ch:Set ch:value}=`4009` {ch:decimal ^^xsd:integer} -  **Zanyllic** {label}. Also known as *KIJian* {ch:label#dozenal} *Phranyllic* {ch:label#zeitler} 

`100001101001` {=ch:100001101001 .ch:Set ch:value}=`2153` {ch:decimal ^^xsd:integer} -  **OROian** {label}.

`110001101001` {=ch:110001101001 .ch:Set ch:value}=`3177` {ch:decimal ^^xsd:integer} -  **Lycrimic** {label}. Also known as *ORUian* {ch:label#dozenal} *Rothimic* {ch:label#zeitler} 

`101001101001` {=ch:101001101001 .ch:Set ch:value}=`2665` {ch:decimal ^^xsd:integer} -  **T4 First Rotation** {label}. Also known as *Messiaen Mode 2 Truncation 2* {ch:label#messiaen} *Katalimic* {ch:label#zeitler} *FRUian* {ch:label#dozenal} *Aeradimic* {ch:label#zeitler} 

`111001101001` {=ch:111001101001 .ch:Set ch:value}=`3689` {ch:decimal ^^xsd:integer} -  **Apathetic** {label}. Also known as *Locrian 73* {ch:label#bedwell} *Zylian* {ch:label#zeitler} *OSPian* {ch:label#dozenal} *Katocrian* {ch:label#zeitler} 

`100101101001` {=ch:100101101001 .ch:Set ch:value}=`2409` {ch:decimal ^^xsd:integer} -  **Zacrimic** {label}. Also known as *OSSian* {ch:label#dozenal} 

`110101101001` {=ch:110101101001 .ch:Set ch:value}=`3433` {ch:decimal ^^xsd:integer} -  **Locrian 7** {label}. Also known as *Aeolorian* {ch:label#zeitler} *OSOian* {ch:label#dozenal} *Thonian* {ch:label#zeitler} 

`101101101001` {=ch:101101101001 .ch:Set ch:value}=`2921` {ch:decimal ^^xsd:integer} -  **Harmonic Minor 5** {label}. Also known as *Locrian 2 7* {ch:label#western_altered} *Harmonic minor 5* {ch:label#bedwell} *Hungarian Major 3rd Mode* {ch:label#western} *Alternating Heptamode 1st Rotation* {ch:label#western} *Phrydian* {ch:label#zeitler} *OSUian* {ch:label#dozenal} *Pogian* {ch:label#zeitler} 

`111101101001` {=ch:111101101001 .ch:Set ch:value}=`3945` {ch:decimal ^^xsd:integer} -  **Lothyllic** {label}. Also known as *ONTian* {ch:label#dozenal} *Lydyllic* {ch:label#zeitler} 

`100011101001` {=ch:100011101001 .ch:Set ch:value}=`2281` {ch:decimal ^^xsd:integer} -  **Kanimic** {label}. Also known as *OLVian* {ch:label#dozenal} *Rathimic* {ch:label#zeitler} 

`110011101001` {=ch:110011101001 .ch:Set ch:value}=`3305` {ch:decimal ^^xsd:integer} -  **Raga Lalita** {label}. Also known as *Raga Suddha Pancama* {ch:label#carnatic} *Persian* {ch:label#bedwell} *Chromatic Hypolydian Inverse* {ch:label#chromatic} *Paptian* {ch:label#zeitler} *OBSian* {ch:label#dozenal} *Epathian* {ch:label#zeitler} 

`101011101001` {=ch:101011101001 .ch:Set ch:value}=`2793` {ch:decimal ^^xsd:integer} -  **Harmonic Major 5** {label}. Also known as *Harm. Maj 5* {ch:label#bedwell} *Malian* {ch:label#zeitler} *OTOian* {ch:label#dozenal} *Eporian* {ch:label#zeitler} 

`111011101001` {=ch:111011101001 .ch:Set ch:value}=`3817` {ch:decimal ^^xsd:integer} -  **Thorcryllic** {label}. Also known as *OTUian* {ch:label#dozenal} *Zoryllic* {ch:label#zeitler} 

`100111101001` {=ch:100111101001 .ch:Set ch:value}=`2537` {ch:decimal ^^xsd:integer} -  **Harm. Maj 52** {label}. Also known as *Rorian* {ch:label#zeitler} *OBBian* {ch:label#dozenal} *Laptian* {ch:label#zeitler} 

`110111101001` {=ch:110111101001 .ch:Set ch:value}=`3561` {ch:decimal ^^xsd:integer} -  **Katoryllic** {label}. Also known as *ONSian* {ch:label#dozenal} *Pothyllic* {ch:label#zeitler} 

`101111101001` {=ch:101111101001 .ch:Set ch:value}=`3049` {ch:decimal ^^xsd:integer} -  **Kadyllic** {label}. Also known as *OYOian* {ch:label#dozenal} *Aeronyllic* {ch:label#zeitler} 

`111111101001` {=ch:111111101001 .ch:Set ch:value}=`4073` {ch:decimal ^^xsd:integer} -  **Gythygic** {label}. Also known as *PABian* {ch:label#dozenal} *Sathygic* {ch:label#zeitler} 

`100000011001` {=ch:100000011001 .ch:Set ch:value}=`2073` {ch:decimal ^^xsd:integer} -  **PACian** {label}.

`110000011001` {=ch:110000011001 .ch:Set ch:value}=`3097` {ch:decimal ^^xsd:integer} -  **Raga Deshgaur** {label}. Also known as *PADian* {ch:label#dozenal} 

`101000011001` {=ch:101000011001 .ch:Set ch:value}=`2585` {ch:decimal ^^xsd:integer} -  **PAFian** {label}.

`111000011001` {=ch:111000011001 .ch:Set ch:value}=`3609` {ch:decimal ^^xsd:integer} -  **PAGian** {label}.

`100100011001` {=ch:100100011001 .ch:Set ch:value}=`2329` {ch:decimal ^^xsd:integer} -  **Kyritonic** {label}. Also known as *PAHian* {ch:label#dozenal} *Styditonic* {ch:label#zeitler} 

`110100011001` {=ch:110100011001 .ch:Set ch:value}=`3353` {ch:decimal ^^xsd:integer} -  **Panimic** {label}. Also known as *PAJian* {ch:label#dozenal} *Phraptimic* {ch:label#zeitler} 

`101100011001` {=ch:101100011001 .ch:Set ch:value}=`2841` {ch:decimal ^^xsd:integer} -  **Zadimic** {label}. Also known as *PAKian* {ch:label#dozenal} *Sothimic* {ch:label#zeitler} 

`111100011001` {=ch:111100011001 .ch:Set ch:value}=`3865` {ch:decimal ^^xsd:integer} -  **Alt 5734** {label}. Also known as *Cryptic minor* {ch:label#bedwell} *Thagian* {ch:label#zeitler} *PALian* {ch:label#dozenal} *Starian* {ch:label#zeitler} 

`100010011001` {=ch:100010011001 .ch:Set ch:value}=`2201` {ch:decimal ^^xsd:integer} -  **Zacritonic** {label}. Also known as *PAMian* {ch:label#dozenal} *Ionagitonic* {ch:label#zeitler} 

`110010011001` {=ch:110010011001 .ch:Set ch:value}=`3225` {ch:decimal ^^xsd:integer} -  **Raga Bauli** {label}. Also known as *Aerynimic* {ch:label#zeitler} *PANian* {ch:label#dozenal} *Ionalimic* {ch:label#zeitler} 

`101010011001` {=ch:101010011001 .ch:Set ch:value}=`2713` {ch:decimal ^^xsd:integer} -  **Raga Latika** {label}. Also known as *Stonimic* {ch:label#zeitler} *PAPian* {ch:label#dozenal} *Porimic* {ch:label#zeitler} 

`111010011001` {=ch:111010011001 .ch:Set ch:value}=`3737` {ch:decimal ^^xsd:integer} -  **Bohemian minor** {label}. Also known as *Alt 573* {ch:label#bedwell} *Bothian* {ch:label#zeitler} *PAQian* {ch:label#dozenal} *Phrocrian* {ch:label#zeitler} 

`100110011001` {=ch:100110011001 .ch:Set ch:value}=`2457` {ch:decimal ^^xsd:integer} -  **Augmented** {label}. Also known as *Messiaen Mode 3 Truncated Inverse* {ch:label#messiaen} *T2 First Rotation* {ch:label#messiaen} *Messiaen Mode 3 Truncated Rotation 1* {ch:label#messiaen} *Genus Tertium* {ch:label#greek} *Raga Devamani* {ch:label#carnatic} *Ionythimic* {ch:label#zeitler} *PARian* {ch:label#dozenal} 

`110110011001` {=ch:110110011001 .ch:Set ch:value}=`3481` {ch:decimal ^^xsd:integer} -  **Neapoitan Minor 4** {label}. Also known as *Ionocrian* {ch:label#zeitler} *PASian* {ch:label#dozenal} *Katathian* {ch:label#zeitler} 

`101110011001` {=ch:101110011001 .ch:Set ch:value}=`2969` {ch:decimal ^^xsd:integer} -  **Harmonic minor 4** {label}. Also known as *Sagian* {ch:label#zeitler} *PATian* {ch:label#dozenal} *Tholian* {ch:label#zeitler} 

`111110011001` {=ch:111110011001 .ch:Set ch:value}=`3993` {ch:decimal ^^xsd:integer} -  **Ionathyllic** {label}. Also known as *PAVian* {ch:label#dozenal} *Ioniptyllic* {ch:label#zeitler} 

`100001011001` {=ch:100001011001 .ch:Set ch:value}=`2137` {ch:decimal ^^xsd:integer} -  **Raga Devaranjani** {label}. Also known as *Raga Devaranji* {ch:label#carnatic} *PEWian* {ch:label#dozenal} 

`110001011001` {=ch:110001011001 .ch:Set ch:value}=`3161` {ch:decimal ^^xsd:integer} -  **Raga Padi** {label}. Also known as *Morimic* {ch:label#zeitler} *PEXian* {ch:label#dozenal} *Kodimic* {ch:label#zeitler} 

`101001011001` {=ch:101001011001 .ch:Set ch:value}=`2649` {ch:decimal ^^xsd:integer} -  **Raga Bhinna Pancama** {label}. Also known as *Staptimic* {ch:label#zeitler} *PEYian* {ch:label#dozenal} *Aeolythimic* {ch:label#zeitler} 

`111001011001` {=ch:111001011001 .ch:Set ch:value}=`3673` {ch:decimal ^^xsd:integer} -  **Neapolitan minor 3** {label}. Also known as *Mela Ganamurti* {ch:label#carnatic} *Ganamurthi* {ch:label#carnatic} *Mela Ganamurthi* {ch:label#carnatic} *Ganamurti* {ch:label#melakarta} *Eparian* {ch:label#zeitler} *PEZian* {ch:label#dozenal} *3rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ranian* {ch:label#zeitler} 

`100101011001` {=ch:100101011001 .ch:Set ch:value}=`2393` {ch:decimal ^^xsd:integer} -  **Raga Takka** {label}. Also known as *Mothimic* {ch:label#zeitler} *PEBian* {ch:label#dozenal} *Zathimic* {ch:label#zeitler} 

`110101011001` {=ch:110101011001 .ch:Set ch:value}=`3417` {ch:decimal ^^xsd:integer} -  **Neapolitan Minor** {label}. Also known as *Double Harmonic* {ch:label#western} *Neapolitan Minor v1* {ch:label#western} *Minor Neapolitan* {ch:label#western} *Mela Dhenuka* {ch:label#carnatic} *Raga Bhinnasadjam* {ch:label#carnatic} *Dhunibinnashadjam* {ch:label#carnatic} *Takka* {ch:label#unknown} *Hungarian Romani* {ch:label#exoticisms} *Aerylian* {ch:label#zeitler} *EGRian* {ch:label#dozenal} *Dhenuka* {ch:label#melakarta} *9th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Golian* {ch:label#zeitler} 

`101101011001` {=ch:101101011001 .ch:Set ch:value}=`2905` {ch:decimal ^^xsd:integer} -  **Harmonic Minor** {label}. Also known as *Kiravani* {ch:label#carnatic} *Mela Kiravani* {ch:label#carnatic} *Raga Kiranavali* {ch:label#carnatic} *Mischung 4* {ch:label#schenkerian} *Pilu That* {ch:label#hindustani} *Kirvani* {ch:label#unknown} *Kalyana Vasantha* {ch:label#unknown} *Deshi(3)* {ch:label#unknown} *Sultani Yakah* {ch:label#unknown} *Zhalibny Minor* {ch:label#unknown} *Armoniko minore* {ch:label#unknown} *Mohammedan* {ch:label#unknown} *Mydian* {ch:label#zeitler} *HARian* {ch:label#dozenal} *Keeravani* {ch:label#melakarta} *21st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Palian* {ch:label#zeitler} 

`111101011001` {=ch:111101011001 .ch:Set ch:value}=`3929` {ch:decimal ^^xsd:integer} -  **Harmonic and Neapolitan Minor Mixed** {label}. Also known as *Rycryllic* {ch:label#zeitler} *PEFian* {ch:label#dozenal} *Aeolothyllic* {ch:label#zeitler} 

`100011011001` {=ch:100011011001 .ch:Set ch:value}=`2265` {ch:decimal ^^xsd:integer} -  **Raga Paraju** {label}. Also known as *Raga Paraz* {ch:label#carnatic} *Raga Pharas* {ch:label#carnatic} *Ramamanohari* {ch:label#unknown} *Sindhu Ramakriya* {ch:label#unknown} *Kamalamanohari* {ch:label#unknown} *Laptimic* {ch:label#zeitler} *PEGian* {ch:label#dozenal} *Ionophimic* {ch:label#zeitler} 

`110011011001` {=ch:110011011001 .ch:Set ch:value}=`3289` {ch:decimal ^^xsd:integer} -  **Double Harmonic** {label}. Also known as *Double Harmonic Major* {ch:label#western} *Dromos Hitzazkiar* {ch:label#greek} *Hitzazkiar* {ch:label#greek} *That Bhairav* {ch:label#hindustani} *Bhairav That* {ch:label#hindustani} *Bhairav Theta* {ch:label#hindustani} *Mayamalavagaula* {ch:label#carnatic} *Mela Mayamalavagaula* {ch:label#carnatic} *Raga Paraj* {ch:label#carnatic} *Lalitapancamam* {ch:label#carnatic} *Major Romani* {ch:label#exoticisms} *Hungarian Romani Persian* {ch:label#exoticisms} *Byzantine* {ch:label#exoticisms} *Kalingada* {ch:label#unknown} *Gaulipantu* {ch:label#unknown} *Chromatic 2nd Byzantine Liturgical* {ch:label#unknown} *Hijaz Kar* {ch:label#arabic} *Suzidil* {ch:label#arabic} *Aerynian* {ch:label#zeitler} *PEHian* {ch:label#dozenal} *Mayamalavagowla* {ch:label#melakarta} *15th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Loptian* {ch:label#zeitler} 

`101011011001` {=ch:101011011001 .ch:Set ch:value}=`2777` {ch:decimal ^^xsd:integer} -  **Harmonic Major** {label}. Also known as *Drómos Tabahaniotikó* {ch:label#greek} *Tabahaniotikos* {ch:label#greek} *Mugham Shahnaz* {ch:label#azerbaijan} *Mela Sarasangi* {ch:label#carnatic} *Raga Haripriya* {ch:label#carnatic} *Simhavahini* {ch:label#unknown} *Mischung 2* {ch:label#schenkerian} *Ethiopian* {ch:label#exoticisms} *Aerorian* {ch:label#zeitler} *PEJian* {ch:label#dozenal} *Sarasangi* {ch:label#melakarta} *27th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Bycrian* {ch:label#zeitler} 

`111011011001` {=ch:111011011001 .ch:Set ch:value}=`3801` {ch:decimal ^^xsd:integer} -  **Phroptyllic** {label}. Also known as *PEKian* {ch:label#dozenal} *Maptyllic* {ch:label#zeitler} 

`100111011001` {=ch:100111011001 .ch:Set ch:value}=`2521` {ch:decimal ^^xsd:integer} -  **Ionian 26** {label}. Also known as *Mela Gangeyabhusani* {ch:label#carnatic} *Gangeyabusani* {ch:label#carnatic} *Raga Gangatarangini* {ch:label#carnatic} *Drómos Segáh* {ch:label#western} *Sengiach* {ch:label#greek} *Sengah* {ch:label#greek} *Romani Hexatonic Inverse* {ch:label#exoticisms} *Syrian* {ch:label#zeitler} *PELian* {ch:label#dozenal} *Gangeyabhushani* {ch:label#melakarta} *33rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Barian* {ch:label#zeitler} 

`110111011001` {=ch:110111011001 .ch:Set ch:value}=`3545` {ch:decimal ^^xsd:integer} -  **Layllic** {label}. Also known as *PEMian* {ch:label#dozenal} *Thyptyllic* {ch:label#zeitler} 

`101111011001` {=ch:101111011001 .ch:Set ch:value}=`3033` {ch:decimal ^^xsd:integer} -  **Manyllic** {label}. Also known as *PENian* {ch:label#dozenal} *Doptyllic* {ch:label#zeitler} 

`111111011001` {=ch:111111011001 .ch:Set ch:value}=`4057` {ch:decimal ^^xsd:integer} -  **Aeolocrygic** {label}. Also known as *PEPian* {ch:label#dozenal} *Phrygic* {ch:label#zeitler} 

`100000111001` {=ch:100000111001 .ch:Set ch:value}=`2105` {ch:decimal ^^xsd:integer} -  **PEQian** {label}.

`110000111001` {=ch:110000111001 .ch:Set ch:value}=`3129` {ch:decimal ^^xsd:integer} -  **PIRian** {label}.

`101000111001` {=ch:101000111001 .ch:Set ch:value}=`2617` {ch:decimal ^^xsd:integer} -  **Ralimic** {label}. Also known as *PISian* {ch:label#dozenal} *Pylimic* {ch:label#zeitler} 

`111000111001` {=ch:111000111001 .ch:Set ch:value}=`3641` {ch:decimal ^^xsd:integer} -  **Lydian 263** {label}. Also known as *Mela Jhalavarali* {ch:label#carnatic} *Jharavarali* {ch:label#carnatic} *Raga Varali* {ch:label#carnatic} *Jinavali* {ch:label#carnatic} *Stonian* {ch:label#zeitler} *PITian* {ch:label#dozenal} *Jhalavarali* {ch:label#melakarta} *39th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Thocrian* {ch:label#zeitler} 

`100100111001` {=ch:100100111001 .ch:Set ch:value}=`2361` {ch:decimal ^^xsd:integer} -  **Mydimic** {label}. Also known as *PIVian* {ch:label#dozenal} *Docrimic* {ch:label#zeitler} 

`110100111001` {=ch:110100111001 .ch:Set ch:value}=`3385` {ch:decimal ^^xsd:integer} -  **Neapoitan Minor 4** {label}. Also known as *Todi That* {ch:label#hindustani} *That Todi* {ch:label#hindustani} *Todi Theta* {ch:label#hindustani} *Mela Shubhapantuvarali* {ch:label#carnatic} *Raga Multani* {ch:label#carnatic} *Gamakasamantam* {ch:label#carnatic} *Harsh Minor* {ch:label#western} *Chromatic Lydian Inverse* {ch:label#chromatic} *Ionyphian* {ch:label#zeitler} *PIWian* {ch:label#dozenal} *Shubhapantuvarali* {ch:label#melakarta} *45th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Rothian* {ch:label#zeitler} 

`101100111001` {=ch:101100111001 .ch:Set ch:value}=`2873` {ch:decimal ^^xsd:integer} -  **Double Harmonic Minor** {label}. Also known as *Hungarian Romani Minor* {ch:label#western} *Niavent* {ch:label#greek} *Drómos Nihavént* {ch:label#greek} *Magam Nawa Athar* {ch:label#arabic} *Simmendhamadhyamam* {ch:label#carnatic} *Mela Simhendramadhyama* {ch:label#carnatic} *Raga Madhava Manohari* {ch:label#carnatic} *Hungarian Minor* {ch:label#exoticisms} *Egyptian Heptatonic* {ch:label#exoticisms} *Flamenco Mode* {ch:label#exoticisms} *Hisar* {ch:label#turkish} *Bogian* {ch:label#zeitler} *PIXian* {ch:label#dozenal} *Simhendramadhyamam* {ch:label#melakarta} *57th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Docrian* {ch:label#zeitler} 

`111100111001` {=ch:111100111001 .ch:Set ch:value}=`3897` {ch:decimal ^^xsd:integer} -  **Epyryllic** {label}. Also known as *PIYian* {ch:label#dozenal} *Locryllic* {ch:label#zeitler} 

`100010111001` {=ch:100010111001 .ch:Set ch:value}=`2233` {ch:decimal ^^xsd:integer} -  **Aerycrimic** {label}. Also known as *PIZian* {ch:label#dozenal} *Donimic* {ch:label#zeitler} 

`110010111001` {=ch:110010111001 .ch:Set ch:value}=`3257` {ch:decimal ^^xsd:integer} -  **Chromatic Hypolydian** {label}. Also known as *Composite II* {ch:label#bedwell} *Purvi That* {ch:label#hindustani} *Purvi Theta* {ch:label#hindustani} *That Purvi* {ch:label#hindustani} *Mela Kamavardhani* {ch:label#carnatic} *Raga Shri* {ch:label#carnatic} *Kasiramakriya* {ch:label#carnatic} *Suddharamakriya* {ch:label#carnatic} *Puriya Dhanashri* {ch:label#carnatic} *Pantuvarali* {ch:label#unknown} *Basant* {ch:label#unknown} *Dhipaka* {ch:label#unknown} *Pireotikos* {ch:label#greek} *Drómos Piraiotikó* {ch:label#greek} *Stylian* {ch:label#zeitler} *PIBian* {ch:label#dozenal} *Kamavardhini* {ch:label#melakarta} *51st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionacrian* {ch:label#zeitler} 

`101010111001` {=ch:101010111001 .ch:Set ch:value}=`2745` {ch:decimal ^^xsd:integer} -  **Harm. Major 4** {label}. Also known as *Harmonic Major 4* {ch:label#bedwell} *Harmonic Lydian* {ch:label#western} *Mela Latangi* {ch:label#carnatic} *Raga Gitapriya* {ch:label#carnatic} *Hamsalata* {ch:label#carnatic} *Lathangi* {ch:label#carnatic} *Ryphian* {ch:label#zeitler} *PICian* {ch:label#dozenal} *Latangi* {ch:label#melakarta} *63rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Dolian* {ch:label#zeitler} 

`111010111001` {=ch:111010111001 .ch:Set ch:value}=`3769` {ch:decimal ^^xsd:integer} -  **Dathyllic** {label}. Also known as *PIDian* {ch:label#dozenal} *Aeracryllic* {ch:label#zeitler} 

`100110111001` {=ch:100110111001 .ch:Set ch:value}=`2489` {ch:decimal ^^xsd:integer} -  **Mela Dhatuvardhani** {label}. Also known as *Raga Dhauta Pancama* {ch:label#carnatic} *Lydian 26* {ch:label#bedwell} *Devarashtra* {ch:label#unknown} *Barian* {ch:label#zeitler} *PIFian* {ch:label#dozenal} *Dhatuvardani* {ch:label#melakarta} *69th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Syrian* {ch:label#zeitler} 

`110110111001` {=ch:110110111001 .ch:Set ch:value}=`3513` {ch:decimal ^^xsd:integer} -  **Mirage Scale** {label}. Also known as *Rygyllic* {ch:label#zeitler} *GITian* {ch:label#dozenal} *Dydyllic* {ch:label#zeitler} 

`101110111001` {=ch:101110111001 .ch:Set ch:value}=`3001` {ch:decimal ^^xsd:integer} -  **Aeolaryllic** {label}. Also known as *PIHian* {ch:label#dozenal} *Lonyllic* {ch:label#zeitler} 

`111110111001` {=ch:111110111001 .ch:Set ch:value}=`4025` {ch:decimal ^^xsd:integer} -  **Phradygic** {label}. Also known as *PIJian* {ch:label#dozenal} *Kalygic* {ch:label#zeitler} 

`100001111001` {=ch:100001111001 .ch:Set ch:value}=`2169` {ch:decimal ^^xsd:integer} -  **PIKian** {label}.

`110001111001` {=ch:110001111001 .ch:Set ch:value}=`3193` {ch:decimal ^^xsd:integer} -  **Lydian 263** {label}. Also known as *Danian* {ch:label#zeitler} *PILian* {ch:label#dozenal} *Zathian* {ch:label#zeitler} 

`101001111001` {=ch:101001111001 .ch:Set ch:value}=`2681` {ch:decimal ^^xsd:integer} -  **Lydian 36** {label}. Also known as *Podian* {ch:label#zeitler} *POMian* {ch:label#dozenal} *Aerycrian* {ch:label#zeitler} 

`111001111001` {=ch:111001111001 .ch:Set ch:value}=`3705` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 4** {label}. Also known as *Fourth Mode Of Limited Transposition* {ch:label#messiaen} *Messiaen 4th Mode* {ch:label#messiaen} *Tcherepnin Octatonic Mode 2* {ch:label#composer} *Zygyllic* {ch:label#zeitler} *PONian* {ch:label#dozenal} *Sydyllic* {ch:label#zeitler} 

`100101111001` {=ch:100101111001 .ch:Set ch:value}=`2425` {ch:decimal ^^xsd:integer} -  **Lydian 623** {label}. Also known as *Laptian* {ch:label#zeitler} *POPian* {ch:label#dozenal} *Rorian* {ch:label#zeitler} 

`110101111001` {=ch:110101111001 .ch:Set ch:value}=`3449` {ch:decimal ^^xsd:integer} -  **Half-Diminished Bebop** {label}. Also known as *Half Diminished Bebop* {ch:label#jazz} *Thonyllic* {ch:label#zeitler} *POQian* {ch:label#dozenal} *Bacryllic* {ch:label#zeitler} 

`101101111001` {=ch:101101111001 .ch:Set ch:value}=`2937` {ch:decimal ^^xsd:integer} -  **Algerian** {label}. Also known as *Sabiren* {ch:label#unknown} *Katadyllic* {ch:label#zeitler} *PORian* {ch:label#dozenal} *Aeolathyllic* {ch:label#zeitler} 

`111101111001` {=ch:111101111001 .ch:Set ch:value}=`3961` {ch:decimal ^^xsd:integer} -  **Dydygic** {label}. Also known as *POSian* {ch:label#dozenal} *Mixolydygic* {ch:label#zeitler} 

`100011111001` {=ch:100011111001 .ch:Set ch:value}=`2297` {ch:decimal ^^xsd:integer} -  **Lydian 632** {label}. Also known as *Thycrian* {ch:label#zeitler} *POTian* {ch:label#dozenal} *Thylian* {ch:label#zeitler} 

`110011111001` {=ch:110011111001 .ch:Set ch:value}=`3321` {ch:decimal ^^xsd:integer} -  **Raga Ramkali** {label}. Also known as *Raga Ramakri* {ch:label#carnatic} *Sogyllic* {ch:label#zeitler} *POVian* {ch:label#dozenal} *Ionycryllic* {ch:label#zeitler} 

`101011111001` {=ch:101011111001 .ch:Set ch:value}=`2809` {ch:decimal ^^xsd:integer} -  **Rydyllic** {label}. Also known as *UFRian* {ch:label#dozenal} *Gythyllic* {ch:label#zeitler} 

`111011111001` {=ch:111011111001 .ch:Set ch:value}=`3833` {ch:decimal ^^xsd:integer} -  **Zoptygic** {label}. Also known as *POXian* {ch:label#dozenal} *Dycrygic* {ch:label#zeitler} 

`100111111001` {=ch:100111111001 .ch:Set ch:value}=`2553` {ch:decimal ^^xsd:integer} -  **Aeolaptyllic** {label}. Also known as *POYian* {ch:label#dozenal} 

`110111111001` {=ch:110111111001 .ch:Set ch:value}=`3577` {ch:decimal ^^xsd:integer} -  **Bythygic** {label}. Also known as *POZian* {ch:label#dozenal} *Loptygic* {ch:label#zeitler} 

`101111111001` {=ch:101111111001 .ch:Set ch:value}=`3065` {ch:decimal ^^xsd:integer} -  **Dothygic** {label}. Also known as *POBian* {ch:label#dozenal} *Zothygic* {ch:label#zeitler} 

`111111111001` {=ch:111111111001 .ch:Set ch:value}=`4089` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 2** {label}. Also known as *Chromatic Decamode 9th Rotation* {ch:label#western} *Zogyllian* {ch:label#zeitler} *POCian* {ch:label#dozenal} *Katoryllian* {ch:label#zeitler} 

`100000000101` {=ch:100000000101 .ch:Set ch:value}=`2053` {ch:decimal ^^xsd:integer} -  **PODian** {label}.

`110000000101` {=ch:110000000101 .ch:Set ch:value}=`3077` {ch:decimal ^^xsd:integer} -  **POFian** {label}.

`101000000101` {=ch:101000000101 .ch:Set ch:value}=`2565` {ch:decimal ^^xsd:integer} -  **POGian** {label}.

`111000000101` {=ch:111000000101 .ch:Set ch:value}=`3589` {ch:decimal ^^xsd:integer} -  **PUHian** {label}.

`100100000101` {=ch:100100000101 .ch:Set ch:value}=`2309` {ch:decimal ^^xsd:integer} -  **PUJian** {label}.

`110100000101` {=ch:110100000101 .ch:Set ch:value}=`3333` {ch:decimal ^^xsd:integer} -  **PUKian** {label}.

`101100000101` {=ch:101100000101 .ch:Set ch:value}=`2821` {ch:decimal ^^xsd:integer} -  **PULian** {label}.

`111100000101` {=ch:111100000101 .ch:Set ch:value}=`3845` {ch:decimal ^^xsd:integer} -  **PUMian** {label}.

`100010000101` {=ch:100010000101 .ch:Set ch:value}=`2181` {ch:decimal ^^xsd:integer} -  **PUNian** {label}.

`110010000101` {=ch:110010000101 .ch:Set ch:value}=`3205` {ch:decimal ^^xsd:integer} -  **PUPian** {label}.

`101010000101` {=ch:101010000101 .ch:Set ch:value}=`2693` {ch:decimal ^^xsd:integer} -  **Raga Neroshta** {label}. Also known as *PUQian* {ch:label#dozenal} 

`111010000101` {=ch:111010000101 .ch:Set ch:value}=`3717` {ch:decimal ^^xsd:integer} -  **PURian** {label}.

`100110000101` {=ch:100110000101 .ch:Set ch:value}=`2437` {ch:decimal ^^xsd:integer} -  **OTLian** {label}.

`110110000101` {=ch:110110000101 .ch:Set ch:value}=`3461` {ch:decimal ^^xsd:integer} -  **PUTian** {label}.

`101110000101` {=ch:101110000101 .ch:Set ch:value}=`2949` {ch:decimal ^^xsd:integer} -  **PUVian** {label}.

`111110000101` {=ch:111110000101 .ch:Set ch:value}=`3973` {ch:decimal ^^xsd:integer} -  **Alt 67345** {label}. Also known as *Quixotic* {ch:label#bedwell} *PUWian* {ch:label#dozenal} 

`100001000101` {=ch:100001000101 .ch:Set ch:value}=`2117` {ch:decimal ^^xsd:integer} -  **PUXian** {label}.

`110001000101` {=ch:110001000101 .ch:Set ch:value}=`3141` {ch:decimal ^^xsd:integer} -  **Rolitonic** {label}. Also known as *PUYian* {ch:label#dozenal} *Kanitonic* {ch:label#zeitler} 

`101001000101` {=ch:101001000101 .ch:Set ch:value}=`2629` {ch:decimal ^^xsd:integer} -  **Raga Rasranjani** {label}. Also known as *Koptitonic* {ch:label#zeitler} *PUZian* {ch:label#dozenal} *Aeolythitonic* {ch:label#zeitler} 

`111001000101` {=ch:111001000101 .ch:Set ch:value}=`3653` {ch:decimal ^^xsd:integer} -  **Malimic** {label}. Also known as *PUBian* {ch:label#dozenal} *Sathimic* {ch:label#zeitler} 

`100101000101` {=ch:100101000101 .ch:Set ch:value}=`2373` {ch:decimal ^^xsd:integer} -  **Marga Hindolam** {label}. Also known as *Rajeshwari* {ch:label#carnatic} *Docritonic* {ch:label#zeitler} *QABian* {ch:label#dozenal} *Dyptitonic* {ch:label#zeitler} 

`110101000101` {=ch:110101000101 .ch:Set ch:value}=`3397` {ch:decimal ^^xsd:integer} -  **Gadimic** {label}. Also known as *QACian* {ch:label#dozenal} *Sydimic* {ch:label#zeitler} 

`101101000101` {=ch:101101000101 .ch:Set ch:value}=`2885` {ch:decimal ^^xsd:integer} -  **Rylimic** {label}. Also known as *QADian* {ch:label#dozenal} *Byrimic* {ch:label#zeitler} 

`111101000101` {=ch:111101000101 .ch:Set ch:value}=`3909` {ch:decimal ^^xsd:integer} -  **Alt 67345** {label}. Also known as *Mercurial minor* {ch:label#bedwell} *Aerolian* {ch:label#zeitler} *QAFian* {ch:label#dozenal} *Rydian* {ch:label#zeitler} 

`100011000101` {=ch:100011000101 .ch:Set ch:value}=`2245` {ch:decimal ^^xsd:integer} -  **Raga Bhinna Shadja** {label}. Also known as *Kaushikdhvani* {ch:label#unknown} *Hindolita* {ch:label#unknown} *Paptitonic* {ch:label#zeitler} *QAGian* {ch:label#dozenal} *Dygitonic* {ch:label#zeitler} 

`110011000101` {=ch:110011000101 .ch:Set ch:value}=`3269` {ch:decimal ^^xsd:integer} -  **Raga Vasanta** {label}. Also known as *Chayavati* {ch:label#unknown} *Lyrimic* {ch:label#zeitler} *QAHian* {ch:label#dozenal} *Lodimic* {ch:label#zeitler} 

`101011000101` {=ch:101011000101 .ch:Set ch:value}=`2757` {ch:decimal ^^xsd:integer} -  **Raga Hamsa Vinodini** {label}. Also known as *Aeolanimic* {ch:label#zeitler} *QAJian* {ch:label#dozenal} *Stolimic* {ch:label#zeitler} 

`111011000101` {=ch:111011000101 .ch:Set ch:value}=`3781` {ch:decimal ^^xsd:integer} -  **Alt 6735** {label}. Also known as *Mercurial* {ch:label#bedwell} *Thoptian* {ch:label#zeitler} *QAKian* {ch:label#dozenal} *Gyphian* {ch:label#zeitler} 

`100111000101` {=ch:100111000101 .ch:Set ch:value}=`2501` {ch:decimal ^^xsd:integer} -  **Pylimic** {label}. Also known as *QELian* {ch:label#dozenal} *Ralimic* {ch:label#zeitler} 

`110111000101` {=ch:110111000101 .ch:Set ch:value}=`3525` {ch:decimal ^^xsd:integer} -  **Alt 675** {label}. Also known as *Dysphoric minor* {ch:label#bedwell} *Ionyrian* {ch:label#zeitler} *QEMian* {ch:label#dozenal} *Zocrian* {ch:label#zeitler} 

`101111000101` {=ch:101111000101 .ch:Set ch:value}=`3013` {ch:decimal ^^xsd:integer} -  **Euphoric** {label}. Also known as *Melodic 45* {ch:label#bedwell} *Ionogian* {ch:label#zeitler} *QENian* {ch:label#dozenal} *Thynian* {ch:label#zeitler} 

`111111000101` {=ch:111111000101 .ch:Set ch:value}=`4037` {ch:decimal ^^xsd:integer} -  **Aerylyllic** {label}. Also known as *QEPian* {ch:label#dozenal} *Ionyllic* {ch:label#zeitler} 

`100000100101` {=ch:100000100101 .ch:Set ch:value}=`2085` {ch:decimal ^^xsd:integer} -  **ODWian** {label}.

`110000100101` {=ch:110000100101 .ch:Set ch:value}=`3109` {ch:decimal ^^xsd:integer} -  **QERian** {label}.

`101000100101` {=ch:101000100101 .ch:Set ch:value}=`2597` {ch:decimal ^^xsd:integer} -  **Raga Shubravarni** {label}. Also known as *Aeolythitonic* {ch:label#zeitler} *QESian* {ch:label#dozenal} *Koptitonic* {ch:label#zeitler} 

`111000100101` {=ch:111000100101 .ch:Set ch:value}=`3621` {ch:decimal ^^xsd:integer} -  **Macrimic** {label}. Also known as *QETian* {ch:label#dozenal} *Gylimic* {ch:label#zeitler} 

`100100100101` {=ch:100100100101 .ch:Set ch:value}=`2341` {ch:decimal ^^xsd:integer} -  **Bartók Beta Chord** {label}. Also known as *Mixitonic* {ch:label#zeitler} *QIVian* {ch:label#dozenal} *Myditonic* {ch:label#zeitler} 

`110100100101` {=ch:110100100101 .ch:Set ch:value}=`3365` {ch:decimal ^^xsd:integer} -  **Gocrimic** {label}. Also known as *QIWian* {ch:label#dozenal} *Katolimic* {ch:label#zeitler} 

`101100100101` {=ch:101100100101 .ch:Set ch:value}=`2853` {ch:decimal ^^xsd:integer} -  **Raga Ranjani** {label}. Also known as *Rangini* {ch:label#unknown} *Aeolonimic* {ch:label#zeitler} *QIXian* {ch:label#dozenal} *Baptimic* {ch:label#zeitler} 

`111100100101` {=ch:111100100101 .ch:Set ch:value}=`3877` {ch:decimal ^^xsd:integer} -  **Alt 6734** {label}. Also known as *Cryptic* {ch:label#bedwell} *Dothian* {ch:label#zeitler} *QIYian* {ch:label#dozenal} *Thanian* {ch:label#zeitler} 

`100010100101` {=ch:100010100101 .ch:Set ch:value}=`2213` {ch:decimal ^^xsd:integer} -  **Raga Hindol** {label}. Also known as *Sunada Vinodini* {ch:label#unknown} *Sanjh ka Hindol* {ch:label#unknown} *Gathitonic* {ch:label#zeitler} *QIZian* {ch:label#dozenal} *Daritonic* {ch:label#zeitler} 

`110010100101` {=ch:110010100101 .ch:Set ch:value}=`3237` {ch:decimal ^^xsd:integer} -  **Raga Hamsanandi** {label}. Also known as *Marva* {ch:label#unknown} *Pancama* {ch:label#unknown} *Puriya* {ch:label#unknown} *Sohni* {ch:label#unknown} *Lydimic* {ch:label#zeitler} *QIBian* {ch:label#dozenal} *Thatimic* {ch:label#zeitler} 

`101010100101` {=ch:101010100101 .ch:Set ch:value}=`2725` {ch:decimal ^^xsd:integer} -  **Raga Mruganandana** {label}. Also known as *Zoptimic* {ch:label#zeitler} *QICian* {ch:label#dozenal} *Gonimic* {ch:label#zeitler} 

`111010100101` {=ch:111010100101 .ch:Set ch:value}=`3749` {ch:decimal ^^xsd:integer} -  **Bohemian** {label}. Also known as *Alt 673* {ch:label#bedwell} *Dadian* {ch:label#zeitler} *QIDian* {ch:label#dozenal} *Zothian* {ch:label#zeitler} 

`100110100101` {=ch:100110100101 .ch:Set ch:value}=`2469` {ch:decimal ^^xsd:integer} -  **Aeolythimic** {label}. Also known as *QOFian* {ch:label#dozenal} *Staptimic* {ch:label#zeitler} 

`110110100101` {=ch:110110100101 .ch:Set ch:value}=`3493` {ch:decimal ^^xsd:integer} -  **Dysphoric** {label}. Also known as *Alt 67* {ch:label#bedwell} *Panian* {ch:label#zeitler} *QOGian* {ch:label#dozenal} *Rathian* {ch:label#zeitler} 

`101110100101` {=ch:101110100101 .ch:Set ch:value}=`2981` {ch:decimal ^^xsd:integer} -  **Nomadic** {label}. Also known as *Alt 267* {ch:label#bedwell} *Sygian* {ch:label#zeitler} *QOHian* {ch:label#dozenal} *Ionolian* {ch:label#zeitler} 

`111110100101` {=ch:111110100101 .ch:Set ch:value}=`4005` {ch:decimal ^^xsd:integer} -  **Thocryllic** {label}. Also known as *QOJian* {ch:label#dozenal} *Phradyllic* {ch:label#zeitler} 

`100001100101` {=ch:100001100101 .ch:Set ch:value}=`2149` {ch:decimal ^^xsd:integer} -  **QOKian** {label}.

`110001100101` {=ch:110001100101 .ch:Set ch:value}=`3173` {ch:decimal ^^xsd:integer} -  **Katynimic** {label}. Also known as *QOLian* {ch:label#dozenal} *Zarimic* {ch:label#zeitler} 

`101001100101` {=ch:101001100101 .ch:Set ch:value}=`2661` {ch:decimal ^^xsd:integer} -  **Stydimic** {label}. Also known as *QOMian* {ch:label#dozenal} 

`111001100101` {=ch:111001100101 .ch:Set ch:value}=`3685` {ch:decimal ^^xsd:integer} -  **Supine minor** {label}. Also known as *Locrian 673* {ch:label#bedwell} *Lalian* {ch:label#zeitler} *QONian* {ch:label#dozenal} *Kodian* {ch:label#zeitler} 

`100101100101` {=ch:100101100101 .ch:Set ch:value}=`2405` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 2 Truncation 1** {label}. Also known as *Aeradimic* {ch:label#zeitler} *QUPian* {ch:label#dozenal} *T5 Second Rotation* {ch:label#messiaen} *Katalimic* {ch:label#zeitler} 

`110101100101` {=ch:110101100101 .ch:Set ch:value}=`3429` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 5** {label}. Also known as *Neapoitan Major 5* {ch:label#bedwell} *Byrian* {ch:label#zeitler} *QUQian* {ch:label#dozenal} *Marian* {ch:label#zeitler} 

`101101100101` {=ch:101101100101 .ch:Set ch:value}=`2917` {ch:decimal ^^xsd:integer} -  **Melodic 5** {label}. Also known as *Jeths' Mode* {ch:label#composer} *Gamian* {ch:label#zeitler} *QURian* {ch:label#dozenal} *Kocrian* {ch:label#zeitler} 

`111101100101` {=ch:111101100101 .ch:Set ch:value}=`3941` {ch:decimal ^^xsd:integer} -  **Lylyllic** {label}. Also known as *QUSian* {ch:label#dozenal} *Stathyllic* {ch:label#zeitler} 

`100011100101` {=ch:100011100101 .ch:Set ch:value}=`2277` {ch:decimal ^^xsd:integer} -  **Mythimic** {label}. Also known as *QUTian* {ch:label#dozenal} *Kagimic* {ch:label#zeitler} 

`110011100101` {=ch:110011100101 .ch:Set ch:value}=`3301` {ch:decimal ^^xsd:integer} -  **Persian 6** {label}. Also known as *Chromatic Lydian* {ch:label#chromatic} *Raga Lalit* {ch:label#carnatic} *Bhankar* {ch:label#carnatic} *Gogian* {ch:label#zeitler} *QUVian* {ch:label#dozenal} *Phrynian* {ch:label#zeitler} 

`101011100101` {=ch:101011100101 .ch:Set ch:value}=`2789` {ch:decimal ^^xsd:integer} -  **Ionian 5** {label}. Also known as *Thodian* {ch:label#zeitler} *QUWian* {ch:label#dozenal} *Zolian* {ch:label#zeitler} 

`111011100101` {=ch:111011100101 .ch:Set ch:value}=`3813` {ch:decimal ^^xsd:integer} -  **Rathyllic** {label}. Also known as *QUXian* {ch:label#dozenal} *Aeologyllic* {ch:label#zeitler} 

`100111100101` {=ch:100111100101 .ch:Set ch:value}=`2533` {ch:decimal ^^xsd:integer} -  **Ionian 52** {label}. Also known as *Aerycrian* {ch:label#zeitler} *RABian* {ch:label#dozenal} *Podian* {ch:label#zeitler} 

`110111100101` {=ch:110111100101 .ch:Set ch:value}=`3557` {ch:decimal ^^xsd:integer} -  **Thodyllic** {label}. Also known as *RACian* {ch:label#dozenal} *Thycryllic* {ch:label#zeitler} 

`101111100101` {=ch:101111100101 .ch:Set ch:value}=`3045` {ch:decimal ^^xsd:integer} -  **Ionoryllic** {label}. Also known as *KUMian* {ch:label#dozenal} *Raptyllic* {ch:label#zeitler} 

`111111100101` {=ch:111111100101 .ch:Set ch:value}=`4069` {ch:decimal ^^xsd:integer} -  **Thacrygic** {label}. Also known as *RAFian* {ch:label#dozenal} *Starygic* {ch:label#zeitler} 

`100000010101` {=ch:100000010101 .ch:Set ch:value}=`2069` {ch:decimal ^^xsd:integer} -  **Lahuzu 5tone Type 2** {label}. Also known as *RAGian* {ch:label#dozenal} 

`110000010101` {=ch:110000010101 .ch:Set ch:value}=`3093` {ch:decimal ^^xsd:integer} -  **RAHian** {label}.

`101000010101` {=ch:101000010101 .ch:Set ch:value}=`2581` {ch:decimal ^^xsd:integer} -  **Lahuzu 5 Tone Type 3** {label}. Also known as *RAJian* {ch:label#dozenal} 

`111000010101` {=ch:111000010101 .ch:Set ch:value}=`3605` {ch:decimal ^^xsd:integer} -  **RAKian** {label}.

`100100010101` {=ch:100100010101 .ch:Set ch:value}=`2325` {ch:decimal ^^xsd:integer} -  **Katagitonic** {label}. Also known as *RALian* {ch:label#dozenal} *Pynitonic* {ch:label#zeitler} 

`110100010101` {=ch:110100010101 .ch:Set ch:value}=`3349` {ch:decimal ^^xsd:integer} -  **Sythimic** {label}. Also known as *SCUian* {ch:label#dozenal} *Aeolocrimic* {ch:label#zeitler} 

`101100010101` {=ch:101100010101 .ch:Set ch:value}=`2837` {ch:decimal ^^xsd:integer} -  **Hawaiian** {label}. Also known as *Epythimic* {ch:label#zeitler} *RANian* {ch:label#dozenal} *Aelothimic* {ch:label#zeitler} 

`111100010101` {=ch:111100010101 .ch:Set ch:value}=`3861` {ch:decimal ^^xsd:integer} -  **Erratic minor** {label}. Also known as *Galian* {ch:label#zeitler} *RAPian* {ch:label#dozenal} *Phroptian* {ch:label#zeitler} 

`100010010101` {=ch:100010010101 .ch:Set ch:value}=`2197` {ch:decimal ^^xsd:integer} -  **Raga Mamata** {label}. Also known as *Magitonic* {ch:label#zeitler} *RAQian* {ch:label#dozenal} *Aerathitonic* {ch:label#zeitler} 

`110010010101` {=ch:110010010101 .ch:Set ch:value}=`3221` {ch:decimal ^^xsd:integer} -  **Banimic** {label}. Also known as *RARian* {ch:label#dozenal} *Bycrimic* {ch:label#zeitler} 

`101010010101` {=ch:101010010101 .ch:Set ch:value}=`2709` {ch:decimal ^^xsd:integer} -  **Raga Kumud** {label}. Also known as *Sankara* {ch:label#unknown} *Shankara* {ch:label#unknown} *Prabhati* {ch:label#unknown} *Lydian Hexatonic* {ch:label#western} *Shan Lumjou 6 Tone Type 2* {ch:label#southeast_asia} *Thaptimic* {ch:label#zeitler} *RASian* {ch:label#dozenal} 

`111010010101` {=ch:111010010101 .ch:Set ch:value}=`3733` {ch:decimal ^^xsd:integer} -  **Erratic** {label}. Also known as *Stolian* {ch:label#zeitler} *RATian* {ch:label#dozenal} *Gycrian* {ch:label#zeitler} 

`100110010101` {=ch:100110010101 .ch:Set ch:value}=`2453` {ch:decimal ^^xsd:integer} -  **Porimic** {label}. Also known as *RAVian* {ch:label#dozenal} *Stonimic* {ch:label#zeitler} 

`110110010101` {=ch:110110010101 .ch:Set ch:value}=`3477` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 4** {label}. Also known as *Neapoitan Major 4* {ch:label#bedwell} *Kynian* {ch:label#zeitler} *REWian* {ch:label#dozenal} *Kyptian* {ch:label#zeitler} 

`101110010101` {=ch:101110010101 .ch:Set ch:value}=`2965` {ch:decimal ^^xsd:integer} -  **Melodic 4** {label}. Also known as *Epygian* {ch:label#zeitler} *REXian* {ch:label#dozenal} *Darian* {ch:label#zeitler} 

`111110010101` {=ch:111110010101 .ch:Set ch:value}=`3989` {ch:decimal ^^xsd:integer} -  **Zocryllic** {label}. Also known as *REYian* {ch:label#dozenal} *Sythyllic* {ch:label#zeitler} 

`100001010101` {=ch:100001010101 .ch:Set ch:value}=`2133` {ch:decimal ^^xsd:integer} -  **Raga Puruhutika** {label}. Also known as *Purvaholika* {ch:label#unknown} *REZian* {ch:label#dozenal} 

`110001010101` {=ch:110001010101 .ch:Set ch:value}=`3157` {ch:decimal ^^xsd:integer} -  **Raga Jivantika** {label}. Also known as *Epylimic* {ch:label#zeitler} *REBian* {ch:label#dozenal} *Zyptimic* {ch:label#zeitler} 

`101001010101` {=ch:101001010101 .ch:Set ch:value}=`2645` {ch:decimal ^^xsd:integer} -  **Raga Nagagandhari** {label}. Also known as *Gonimic* {ch:label#zeitler} *RECian* {ch:label#dozenal} *Zoptimic* {ch:label#zeitler} 

`111001010101` {=ch:111001010101 .ch:Set ch:value}=`3669` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 3** {label}. Also known as *Mela Manavati* {ch:label#melakarta} *Manavati* {ch:label#melakarta} *Manavathi* {ch:label#carnatic} *Pylian* {ch:label#zeitler} *REDian* {ch:label#dozenal} *5th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Mothian* {ch:label#zeitler} 

`100101010101` {=ch:100101010101 .ch:Set ch:value}=`2389` {ch:decimal ^^xsd:integer} -  **Aeragimic** {label}. Also known as *REFian* {ch:label#dozenal} *Thynimic* {ch:label#zeitler} 

`110101010101` {=ch:110101010101 .ch:Set ch:value}=`3413` {ch:decimal ^^xsd:integer} -  **Neapolitan Major** {label}. Also known as *Phrygian Major* {ch:label#western} *Mela Kokilapriya* {ch:label#carnatic} *Raga Kokilaravam* {ch:label#carnatic} *Thydian* {ch:label#zeitler} *REGian* {ch:label#dozenal} *Kokilapriya* {ch:label#melakarta} *11th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aeolynian* {ch:label#zeitler} 

`101101010101` {=ch:101101010101 .ch:Set ch:value}=`2901` {ch:decimal ^^xsd:integer} -  **Melodic Minor Ascending** {label}. Also known as *Melodic Minor* {ch:label#western} *Melodic* {ch:label#bedwell} *Heptatonia Seconda* {ch:label#unknown} *Velavali* {ch:label#unknown} *Deshi(2)* {ch:label#unknown} *Jazz Minor* {ch:label#jazz} *Minor-Major* {ch:label#western_mixed} *Mela Gaurimanohari* {ch:label#carnatic} *Raga Patdip* {ch:label#carnatic} *Gaurimanohari* {ch:label#carnatic} *Mischung 1* {ch:label#schenkerian} *Hawaiian* {ch:label#exoticisms} *Bocrian* {ch:label#zeitler} *MELian* {ch:label#dozenal} *Gourimanohari* {ch:label#melakarta} *23rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Larian* {ch:label#zeitler} 

`111101010101` {=ch:111101010101 .ch:Set ch:value}=`3925` {ch:decimal ^^xsd:integer} -  **Gynyllic** {label}. Also known as *REJian* {ch:label#dozenal} *Thyryllic* {ch:label#zeitler} 

`100011010101` {=ch:100011010101 .ch:Set ch:value}=`2261` {ch:decimal ^^xsd:integer} -  **Raga Hari Nata** {label}. Also known as *Shan Lumjou 6 Tone Type 1* {ch:label#southeast_asia} *Genus Secundum* {ch:label#greek} *Bylimic* {ch:label#zeitler} *REKian* {ch:label#dozenal} *Phrolimic* {ch:label#zeitler} 

`110011010101` {=ch:110011010101 .ch:Set ch:value}=`3285` {ch:decimal ^^xsd:integer} -  **Ionian 2** {label}. Also known as *Mela Suryakanta* {ch:label#carnatic} *Churyakantam* {ch:label#carnatic} *Mela Suryakantam* {ch:label#carnatic} *Raga Supradhipam* {ch:label#carnatic} *Mugham Caharkah 2* {ch:label#azerbaijan} *Bhairubahar That* {ch:label#hindustani} *Sowrashtram* {ch:label#unknown} *Jaganmohini* {ch:label#unknown} *Major-Melodic Phrygian* {ch:label#western} *Hungarian Romani Inverse* {ch:label#exoticisms} *Zanian* {ch:label#zeitler} *RELian* {ch:label#dozenal} *Suryakantam* {ch:label#melakarta} *17th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zagian* {ch:label#zeitler} 

`101011010101` {=ch:101011010101 .ch:Set ch:value}=`2773` {ch:decimal ^^xsd:integer} -  **Major** {label}. Also known as *Ionian* {ch:label#western} *Modern Ionian* {ch:label#western} *Khmer Hepatatonic 4* {ch:label#southeast_asia} *Thang Phiang Aw Bon* {ch:label#thailand} *'Ajam 'Ushayran* {ch:label#arabic} *Ajam Ashiran* {ch:label#arabic} *Greek Lydian* {ch:label#greek} *Medieval Ionian* {ch:label#medieval} *Medieval Hypolydian* {ch:label#medieval} *Bilaval That* {ch:label#hindustani} *Bilaval Theta* {ch:label#hindustani} *That Bilaval* {ch:label#hindustani} *Mela Shankarabharanam* {ch:label#carnatic} *Mela Dhirasankarabharana* {ch:label#carnatic} *Raga Atana* {ch:label#carnatic} *Dhirashankarabharanam* {ch:label#carnatic} *Ghana Heptatonic* {ch:label#unknown} *Peruvian Major* {ch:label#unknown} *Matzore* {ch:label#unknown} *Rast Ascending* {ch:label#unknown} *4th Plagal Byzantine* {ch:label#unknown} *Ararai* {ch:label#unknown} *Xin* {ch:label#unknown} *DS2* {ch:label#unknown} *Zè* {ch:label#chinese} *Dastgah-e Rast Panjgah* {ch:label#iranian} *IONian* {ch:label#dozenal} *Dheerasankarabaranam* {ch:label#melakarta} *29th Melakarta Raga* {ch:label#numbered_melakarta} *Lydian* {ch:label#zeitler} 

`111011010101` {=ch:111011010101 .ch:Set ch:value}=`3797` {ch:decimal ^^xsd:integer} -  **Staptyllic** {label}. Also known as *RENian* {ch:label#dozenal} *Rocryllic* {ch:label#zeitler} 

`100111010101` {=ch:100111010101 .ch:Set ch:value}=`2517` {ch:decimal ^^xsd:integer} -  **Ionian 2** {label}. Also known as *Mela Sulini* {ch:label#carnatic} *Raga Sailadesakshi* {ch:label#carnatic} *Raga Trishuli* {ch:label#carnatic} *Chulini* {ch:label#carnatic} *Houzam* {ch:label#unknown} *Drómos Houzám Matzór* {ch:label#greek} *Dolian* {ch:label#zeitler} *OPRian* {ch:label#dozenal} *Shulini* {ch:label#melakarta} *35th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Major 2* {ch:label#western} *Ryphian* {ch:label#zeitler} 

`110111010101` {=ch:110111010101 .ch:Set ch:value}=`3541` {ch:decimal ^^xsd:integer} -  **Stythyllic** {label}. Also known as *REQian* {ch:label#dozenal} *Racryllic* {ch:label#zeitler} 

`101111010101` {=ch:101111010101 .ch:Set ch:value}=`3029` {ch:decimal ^^xsd:integer} -  **Spanish Octamode 1st Rotation** {label}. Also known as *Katagyllic* {ch:label#zeitler} *RIRian* {ch:label#dozenal} *Ionocryllic* {ch:label#zeitler} 

`111111010101` {=ch:111111010101 .ch:Set ch:value}=`4053` {ch:decimal ^^xsd:integer} -  **Sylygic** {label}. Also known as *RISian* {ch:label#dozenal} *Kyrygic* {ch:label#zeitler} 

`100000110101` {=ch:100000110101 .ch:Set ch:value}=`2101` {ch:decimal ^^xsd:integer} -  **RITian** {label}.

`110000110101` {=ch:110000110101 .ch:Set ch:value}=`3125` {ch:decimal ^^xsd:integer} -  **RIVian** {label}.

`101000110101` {=ch:101000110101 .ch:Set ch:value}=`2613` {ch:decimal ^^xsd:integer} -  **Raga Nishadi** {label}. Also known as *Stolimic* {ch:label#zeitler} *RIWian* {ch:label#dozenal} *Aeolanimic* {ch:label#zeitler} 

`111000110101` {=ch:111000110101 .ch:Set ch:value}=`3637` {ch:decimal ^^xsd:integer} -  **Lydian 23** {label}. Also known as *Mela Pavani* {ch:label#carnatic} *Raga Kumbhini* {ch:label#carnatic} *Aeraphian* {ch:label#zeitler} *RIXian* {ch:label#dozenal} *Pavani* {ch:label#melakarta} *41st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kygian* {ch:label#zeitler} 

`100100110101` {=ch:100100110101 .ch:Set ch:value}=`2357` {ch:decimal ^^xsd:integer} -  **Dagimic** {label}. Also known as *RIYian* {ch:label#dozenal} *Ionaptimic* {ch:label#zeitler} 

`110100110101` {=ch:110100110101 .ch:Set ch:value}=`3381` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 4** {label}. Also known as *Mela Suvarnangi* {ch:label#carnatic} *Raga Sauviram* {ch:label#carnatic} *Manian* {ch:label#zeitler} *RIZian* {ch:label#dozenal} *Suvarnangi* {ch:label#melakarta} *47th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Katanian* {ch:label#zeitler} 

`101100110101` {=ch:101100110101 .ch:Set ch:value}=`2869` {ch:decimal ^^xsd:integer} -  **Lydian 3** {label}. Also known as *Melodic Minor 4* {ch:label#western_altered} *Dharmavati* {ch:label#melakarta} *59th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Lydian Diminished* {ch:label#western} *Mela Dharmavati* {ch:label#carnatic} *Raga Arunajualita* {ch:label#carnatic} *Dumyaraga* {ch:label#unknown} *Madhuvanti* {ch:label#unknown} *Ambika* {ch:label#unknown} *Banian* {ch:label#zeitler} *RIBian* {ch:label#dozenal} *Phrothian* {ch:label#zeitler} 

`111100110101` {=ch:111100110101 .ch:Set ch:value}=`3893` {ch:decimal ^^xsd:integer} -  **Katydyllic** {label}. Also known as *RICian* {ch:label#dozenal} *Phrocryllic* {ch:label#zeitler} 

`100010110101` {=ch:100010110101 .ch:Set ch:value}=`2229` {ch:decimal ^^xsd:integer} -  **Dyrimic** {label}. Also known as *RIDian* {ch:label#dozenal} *Ionyptimic* {ch:label#zeitler} 

`110010110101` {=ch:110010110101 .ch:Set ch:value}=`3253` {ch:decimal ^^xsd:integer} -  **Lydian 2** {label}. Also known as *Marva That* {ch:label#hindustani} *That Marva* {ch:label#hindustani} *Marva Theta* {ch:label#hindustani} *Drómos Houzám Minór* {ch:label#greek} *Mela Gamanasrama* {ch:label#carnatic} *Raga Partiravam* {ch:label#carnatic} *Puriya* {ch:label#unknown} *Puriya Kalyan* {ch:label#unknown} *Purvikalyani* {ch:label#unknown} *Sohani* {ch:label#unknown} *Bairari* {ch:label#unknown} *Harsh-intense Major* {ch:label#unknown} *Peiraiotikos* {ch:label#unknown} *Garian* {ch:label#zeitler} *RIFian* {ch:label#dozenal} *Gamanashrama* {ch:label#melakarta} *53rd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Gonian* {ch:label#zeitler} 

`101010110101` {=ch:101010110101 .ch:Set ch:value}=`2741` {ch:decimal ^^xsd:integer} -  **Lydian** {label}. Also known as *Modern Lydian* {ch:label#western} *Kalyan That* {ch:label#hindustani} *Kalyan Theta* {ch:label#hindustani} *That Kalyan* {ch:label#hindustani} *Mela Mecakalyani* {ch:label#carnatic} *Raga Shuddh Kalyan* {ch:label#carnatic} *Ping* {ch:label#unknown} *Gu* {ch:label#unknown} *Rut biscale ascending* {ch:label#unknown} *Kung* {ch:label#japanese} *Thang Chawa* {ch:label#thailand} *Greek Hypolydian* {ch:label#greek} *Greek Medieval Hypolocrian* {ch:label#greek} *Medieval Lydian* {ch:label#medieval} *LYDian* {ch:label#dozenal} *Mechakalyani* {ch:label#melakarta} *65th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionian* {ch:label#zeitler} 

`111010110101` {=ch:111010110101 .ch:Set ch:value}=`3765` {ch:decimal ^^xsd:integer} -  **Quartal Octamode 10th Rotation** {label}. Also known as *Godyllic* {ch:label#zeitler} *RIHian* {ch:label#dozenal} *Aerycryllic* {ch:label#zeitler} 

`100110110101` {=ch:100110110101 .ch:Set ch:value}=`2485` {ch:decimal ^^xsd:integer} -  **Aeolian Harmonic** {label}. Also known as *Lydian 2* {ch:label#bedwell} *Mela Kosalam* {ch:label#carnatic} *Raga Kusumakaram* {ch:label#carnatic} *Bycrian* {ch:label#zeitler} *HAPian* {ch:label#dozenal} *Kosalam* {ch:label#melakarta} *71st Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aerorian* {ch:label#zeitler} 

`110110110101` {=ch:110110110101 .ch:Set ch:value}=`3509` {ch:decimal ^^xsd:integer} -  **Shostakovich** {label}. Also known as *Garyllic* {ch:label#zeitler} *RIKian* {ch:label#dozenal} *Stogyllic* {ch:label#zeitler} 

`101110110101` {=ch:101110110101 .ch:Set ch:value}=`2997` {ch:decimal ^^xsd:integer} -  **Gycryllic** {label}. Also known as *RILian* {ch:label#dozenal} *Ionoptyllic* {ch:label#zeitler} 

`111110110101` {=ch:111110110101 .ch:Set ch:value}=`4021` {ch:decimal ^^xsd:integer} -  **Gothygic** {label}. Also known as *ROMian* {ch:label#dozenal} *Bagygic* {ch:label#zeitler} 

`100001110101` {=ch:100001110101 .ch:Set ch:value}=`2165` {ch:decimal ^^xsd:integer} -  **RONian** {label}.

`110001110101` {=ch:110001110101 .ch:Set ch:value}=`3189` {ch:decimal ^^xsd:integer} -  **Lydian 23** {label}. Also known as *Zyrian* {ch:label#zeitler} *ROPian* {ch:label#dozenal} *Aeolonian* {ch:label#zeitler} 

`101001110101` {=ch:101001110101 .ch:Set ch:value}=`2677` {ch:decimal ^^xsd:integer} -  **Lydian 3** {label}. Also known as *Zolian* {ch:label#zeitler} *ROQian* {ch:label#dozenal} *Thodian* {ch:label#zeitler} 

`111001110101` {=ch:111001110101 .ch:Set ch:value}=`3701` {ch:decimal ^^xsd:integer} -  **Ionyptyllic** {label}. Also known as *RORian* {ch:label#dozenal} *Bagyllic* {ch:label#zeitler} 

`100101110101` {=ch:100101110101 .ch:Set ch:value}=`2421` {ch:decimal ^^xsd:integer} -  **Lydian 23** {label}. Also known as *Eporian* {ch:label#zeitler} *ROSian* {ch:label#dozenal} *Malian* {ch:label#zeitler} 

`110101110101` {=ch:110101110101 .ch:Set ch:value}=`3445` {ch:decimal ^^xsd:integer} -  **Van der Horst Octatonic** {label}. Also known as *Messiaen Mode 6 Rotation 3* {ch:label#messiaen} *Locrian Modified* {ch:label#western} *Van der Horst* {ch:label#western} *Kaptyllic* {ch:label#zeitler} *ROTian* {ch:label#dozenal} *Roryllic* {ch:label#zeitler} 

`101101110101` {=ch:101101110101 .ch:Set ch:value}=`2933` {ch:decimal ^^xsd:integer} -  **Stalyllic** {label}. Also known as *ROVian* {ch:label#dozenal} *Dalyllic* {ch:label#zeitler} 

`111101110101` {=ch:111101110101 .ch:Set ch:value}=`3957` {ch:decimal ^^xsd:integer} -  **Epilygic** {label}. Also known as *ROWian* {ch:label#dozenal} *Porygic* {ch:label#zeitler} 

`100011110101` {=ch:100011110101 .ch:Set ch:value}=`2293` {ch:decimal ^^xsd:integer} -  **Lydian 32** {label}. Also known as *Zogian* {ch:label#zeitler} *ROXian* {ch:label#dozenal} *Gorian* {ch:label#zeitler} 

`110011110101` {=ch:110011110101 .ch:Set ch:value}=`3317` {ch:decimal ^^xsd:integer} -  **Raga Bhatiyar** {label}. Also known as *Zolyllic* {ch:label#zeitler} *ROYian* {ch:label#dozenal} *Lanyllic* {ch:label#zeitler} 

`101011110101` {=ch:101011110101 .ch:Set ch:value}=`2805` {ch:decimal ^^xsd:integer} -  **Ichikotsuchô** {label}. Also known as *Ishikotsucho* {ch:label#japanese} *Sôjô* {ch:label#japanese} *Quartal Octamode 3rd Rotation* {ch:label#western} *Lydionian* {ch:label#western_mixed} *Major/Lydian Mixed* {ch:label#western_mixed} *Raga Yaman Kalyan* {ch:label#carnatic} *Chayanat* {ch:label#unknown} *Bihag* {ch:label#unknown} *Hamir Kalyani* {ch:label#unknown} *Kedar* {ch:label#unknown} *Gaud Sarang* {ch:label#unknown} *Genus Diatonicum Veterum Correctum* {ch:label#greek} *Gregorian Number 5* {ch:label#gregorian_numbered} *Kubilai's Mongol Scale* {ch:label#exoticisms} *Zylyllic* {ch:label#zeitler} *ROZian* {ch:label#dozenal} 

`111011110101` {=ch:111011110101 .ch:Set ch:value}=`3829` {ch:decimal ^^xsd:integer} -  **Zylygic** {label}. Also known as *ROBian* {ch:label#dozenal} *Aerycrygic* {ch:label#zeitler} 

`100111110101` {=ch:100111110101 .ch:Set ch:value}=`2549` {ch:decimal ^^xsd:integer} -  **Gythyllic** {label}. Also known as *ROCian* {ch:label#dozenal} *Rydyllic* {ch:label#zeitler} 

`110111110101` {=ch:110111110101 .ch:Set ch:value}=`3573` {ch:decimal ^^xsd:integer} -  **Barygic** {label}. Also known as *RODian* {ch:label#dozenal} *Kaptygic* {ch:label#zeitler} 

`101111110101` {=ch:101111110101 .ch:Set ch:value}=`3061` {ch:decimal ^^xsd:integer} -  **Zolygic** {label}. Also known as *ROFian* {ch:label#dozenal} *Apinygic* {ch:label#zeitler} 

`111111110101` {=ch:111111110101 .ch:Set ch:value}=`4085` {ch:decimal ^^xsd:integer} -  **Aeradyllian** {label}. Also known as *ROGian* {ch:label#dozenal} *Sydyllian* {ch:label#zeitler} 

`100000001101` {=ch:100000001101 .ch:Set ch:value}=`2061` {ch:decimal ^^xsd:integer} -  **RUHian** {label}.

`110000001101` {=ch:110000001101 .ch:Set ch:value}=`3085` {ch:decimal ^^xsd:integer} -  **RUJian** {label}.

`101000001101` {=ch:101000001101 .ch:Set ch:value}=`2573` {ch:decimal ^^xsd:integer} -  **RUKian** {label}.

`111000001101` {=ch:111000001101 .ch:Set ch:value}=`3597` {ch:decimal ^^xsd:integer} -  **RULian** {label}.

`100100001101` {=ch:100100001101 .ch:Set ch:value}=`2317` {ch:decimal ^^xsd:integer} -  **RUMian** {label}.

`110100001101` {=ch:110100001101 .ch:Set ch:value}=`3341` {ch:decimal ^^xsd:integer} -  **RUNian** {label}.

`101100001101` {=ch:101100001101 .ch:Set ch:value}=`2829` {ch:decimal ^^xsd:integer} -  **RUPian** {label}.

`111100001101` {=ch:111100001101 .ch:Set ch:value}=`3853` {ch:decimal ^^xsd:integer} -  **Alt 67534** {label}. Also known as *RUQian* {ch:label#dozenal} 

`100010001101` {=ch:100010001101 .ch:Set ch:value}=`2189` {ch:decimal ^^xsd:integer} -  **Dolitonic** {label}. Also known as *RURian* {ch:label#dozenal} *Zagitonic* {ch:label#zeitler} 

`110010001101` {=ch:110010001101 .ch:Set ch:value}=`3213` {ch:decimal ^^xsd:integer} -  **Ionygimic** {label}. Also known as *RUSian* {ch:label#dozenal} *Eponimic* {ch:label#zeitler} 

`101010001101` {=ch:101010001101 .ch:Set ch:value}=`2701` {ch:decimal ^^xsd:integer} -  **Aelothimic** {label}. Also known as *RUTian* {ch:label#dozenal} *Epythimic* {ch:label#zeitler} 

`111010001101` {=ch:111010001101 .ch:Set ch:value}=`3725` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 453** {label}. Also known as *Lyptian* {ch:label#zeitler} *RUVian* {ch:label#dozenal} *Kyrian* {ch:label#zeitler} 

`100110001101` {=ch:100110001101 .ch:Set ch:value}=`2445` {ch:decimal ^^xsd:integer} -  **African Pentatonic 3** {label}. Also known as *Sothimic* {ch:label#zeitler} *RUWian* {ch:label#dozenal} *Zadimic* {ch:label#zeitler} 

`110110001101` {=ch:110110001101 .ch:Set ch:value}=`3469` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 45** {label}. Also known as *Sorian* {ch:label#zeitler} *RUXian* {ch:label#dozenal} *Monian* {ch:label#zeitler} 

`101110001101` {=ch:101110001101 .ch:Set ch:value}=`2957` {ch:decimal ^^xsd:integer} -  **Melodic +4** {label}. Also known as *Baptian* {ch:label#zeitler} *RUYian* {ch:label#dozenal} *Thygian* {ch:label#zeitler} 

`111110001101` {=ch:111110001101 .ch:Set ch:value}=`3981` {ch:decimal ^^xsd:integer} -  **Phracryllic** {label}. Also known as *RUZian* {ch:label#dozenal} *Phrycryllic* {ch:label#zeitler} 

`100001001101` {=ch:100001001101 .ch:Set ch:value}=`2125` {ch:decimal ^^xsd:integer} -  **RUBian** {label}.

`110001001101` {=ch:110001001101 .ch:Set ch:value}=`3149` {ch:decimal ^^xsd:integer} -  **Katoptimic** {label}. Also known as *SABian* {ch:label#dozenal} *Phrycrimic* {ch:label#zeitler} 

`101001001101` {=ch:101001001101 .ch:Set ch:value}=`2637` {ch:decimal ^^xsd:integer} -  **Baptimic** {label}. Also known as *SACian* {ch:label#dozenal} *Aeolonimic* {ch:label#zeitler} 

`111001001101` {=ch:111001001101 .ch:Set ch:value}=`3661` {ch:decimal ^^xsd:integer} -  **Ionian +23** {label}. Also known as *Epocrian* {ch:label#zeitler} *SADian* {ch:label#dozenal} *Mixodorian* {ch:label#zeitler} 

`100101001101` {=ch:100101001101 .ch:Set ch:value}=`2381` {ch:decimal ^^xsd:integer} -  **Stythimic** {label}. Also known as *SAFian* {ch:label#dozenal} *Sorimic* {ch:label#zeitler} 

`110101001101` {=ch:110101001101 .ch:Set ch:value}=`3405` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 5** {label}. Also known as *Phrycrian* {ch:label#zeitler} *SAGian* {ch:label#dozenal} *Stynian* {ch:label#zeitler} 

`101101001101` {=ch:101101001101 .ch:Set ch:value}=`2893` {ch:decimal ^^xsd:integer} -  **Melodic +** {label}. Also known as *Hungarian Major 5th Mode* {ch:label#western} *Alternating Heptamode 3rd Rotation* {ch:label#western} *Katothian* {ch:label#zeitler} *SAHian* {ch:label#dozenal} *Lylian* {ch:label#zeitler} 

`111101001101` {=ch:111101001101 .ch:Set ch:value}=`3917` {ch:decimal ^^xsd:integer} -  **Aerogyllic** {label}. Also known as *SAJian* {ch:label#dozenal} *Epaphyllic* {ch:label#zeitler} 

`100011001101` {=ch:100011001101 .ch:Set ch:value}=`2253` {ch:decimal ^^xsd:integer} -  **Solimic** {label}. Also known as *SAKian* {ch:label#dozenal} *Logimic* {ch:label#zeitler} 

`110011001101` {=ch:110011001101 .ch:Set ch:value}=`3277` {ch:decimal ^^xsd:integer} -  **Ionian +2** {label}. Also known as *Major Romani* {ch:label#western} *Socrian* {ch:label#zeitler} *SALian* {ch:label#dozenal} *Zycrian* {ch:label#zeitler} 

`101011001101` {=ch:101011001101 .ch:Set ch:value}=`2765` {ch:decimal ^^xsd:integer} -  **Major Augmented** {label}. Also known as *Ionian Augmented* {ch:label#western} *Ionian +* {ch:label#bedwell} *Ionian 5* {ch:label#western_altered} *Phrothian* {ch:label#zeitler} *SAMian* {ch:label#dozenal} *Banian* {ch:label#zeitler} 

`111011001101` {=ch:111011001101 .ch:Set ch:value}=`3789` {ch:decimal ^^xsd:integer} -  **Stanyllic** {label}. Also known as *SANian* {ch:label#dozenal} *Eporyllic* {ch:label#zeitler} 

`100111001101` {=ch:100111001101 .ch:Set ch:value}=`2509` {ch:decimal ^^xsd:integer} -  **Ionian Augmented 2** {label}. Also known as *Ionian +2* {ch:label#bedwell} *Hungarian Romani Minor 3rd Mode* {ch:label#western} *Docrian* {ch:label#zeitler} *SAPian* {ch:label#dozenal} *Bogian* {ch:label#zeitler} 

`110111001101` {=ch:110111001101 .ch:Set ch:value}=`3533` {ch:decimal ^^xsd:integer} -  **Ganyllic** {label}. Also known as *SAQian* {ch:label#dozenal} *Thadyllic* {ch:label#zeitler} 

`101111001101` {=ch:101111001101 .ch:Set ch:value}=`3021` {ch:decimal ^^xsd:integer} -  **Phrylyllic** {label}. Also known as *SARian* {ch:label#dozenal} *Gyptyllic* {ch:label#zeitler} 

`111111001101` {=ch:111111001101 .ch:Set ch:value}=`4045` {ch:decimal ^^xsd:integer} -  **Stadygic** {label}. Also known as *SASian* {ch:label#dozenal} *Gyptygic* {ch:label#zeitler} 

`100000101101` {=ch:100000101101 .ch:Set ch:value}=`2093` {ch:decimal ^^xsd:integer} -  **SATian** {label}.

`110000101101` {=ch:110000101101 .ch:Set ch:value}=`3117` {ch:decimal ^^xsd:integer} -  **SAVian** {label}.

`101000101101` {=ch:101000101101 .ch:Set ch:value}=`2605` {ch:decimal ^^xsd:integer} -  **Byrimic** {label}. Also known as *SEWian* {ch:label#dozenal} *Rylimic* {ch:label#zeitler} 

`111000101101` {=ch:111000101101 .ch:Set ch:value}=`3629` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 453** {label}. Also known as *Gaptian* {ch:label#zeitler} *IGGian* {ch:label#dozenal} *Boptian* {ch:label#zeitler} 

`100100101101` {=ch:100100101101 .ch:Set ch:value}=`2349` {ch:decimal ^^xsd:integer} -  **Thoptimic** {label}. Also known as *SEYian* {ch:label#dozenal} *Aerogimic* {ch:label#zeitler} 

`110100101101` {=ch:110100101101 .ch:Set ch:value}=`3373` {ch:decimal ^^xsd:integer} -  **Lydian +23** {label}. Also known as *Phrogian* {ch:label#zeitler} *SEZian* {ch:label#dozenal} *Lodian* {ch:label#zeitler} 

`101100101101` {=ch:101100101101 .ch:Set ch:value}=`2861` {ch:decimal ^^xsd:integer} -  **Lydian +3** {label}. Also known as *Lylian* {ch:label#zeitler} *SEBian* {ch:label#dozenal} *Katothian* {ch:label#zeitler} 

`111100101101` {=ch:111100101101 .ch:Set ch:value}=`3885` {ch:decimal ^^xsd:integer} -  **Aeragyllic** {label}. Also known as *SECian* {ch:label#dozenal} *Styryllic* {ch:label#zeitler} 

`100010101101` {=ch:100010101101 .ch:Set ch:value}=`2221` {ch:decimal ^^xsd:integer} -  **Rycrimic** {label}. Also known as *SEDian* {ch:label#dozenal} *Poptimic* {ch:label#zeitler} 

`110010101101` {=ch:110010101101 .ch:Set ch:value}=`3245` {ch:decimal ^^xsd:integer} -  **Lydian +2** {label}. Also known as *Kagian* {ch:label#zeitler} *SEFian* {ch:label#dozenal} *Aeracrian* {ch:label#zeitler} 

`101010101101` {=ch:101010101101 .ch:Set ch:value}=`2733` {ch:decimal ^^xsd:integer} -  **Lydian Augmented** {label}. Also known as *Lydian +* {ch:label#bedwell} *Lydian 5* {ch:label#western_altered} *Larian* {ch:label#zeitler} *HINian* {ch:label#dozenal} *Bocrian* {ch:label#zeitler} 

`111010101101` {=ch:111010101101 .ch:Set ch:value}=`3757` {ch:decimal ^^xsd:integer} -  **Spanish Octamode 10th Rotation** {label}. Also known as *Gothyllic* {ch:label#zeitler} *SEHian* {ch:label#dozenal} *Goptyllic* {ch:label#zeitler} 

`100110101101` {=ch:100110101101 .ch:Set ch:value}=`2477` {ch:decimal ^^xsd:integer} -  **Lydian Augmented 2** {label}. Also known as *Aeolian 1* {ch:label#western_altered} *Aeolian Flat* {ch:label#western_altered} *Palian* {ch:label#zeitler} *SEJian* {ch:label#dozenal} *Mydian* {ch:label#zeitler} 

`110110101101` {=ch:110110101101 .ch:Set ch:value}=`3501` {ch:decimal ^^xsd:integer} -  **Magen Abot 2** {label}. Also known as *Magen Abot II* {ch:label#jewish} *Mogyllic* {ch:label#zeitler} *SEKian* {ch:label#dozenal} *Katodyllic* {ch:label#zeitler} 

`101110101101` {=ch:101110101101 .ch:Set ch:value}=`2989` {ch:decimal ^^xsd:integer} -  **Mocryllic** {label}. Also known as *SELian* {ch:label#dozenal} *Ionacryllic* {ch:label#zeitler} 

`111110101101` {=ch:111110101101 .ch:Set ch:value}=`4013` {ch:decimal ^^xsd:integer} -  **Katygic** {label}. Also known as *SEMian* {ch:label#dozenal} *Dathygic* {ch:label#zeitler} 

`100001101101` {=ch:100001101101 .ch:Set ch:value}=`2157` {ch:decimal ^^xsd:integer} -  **SENian** {label}.

`110001101101` {=ch:110001101101 .ch:Set ch:value}=`3181` {ch:decimal ^^xsd:integer} -  **Lydian +23** {label}. Also known as *Aeolydian* {ch:label#zeitler} *ARGian* {ch:label#dozenal} *Rolian* {ch:label#zeitler} 

`101001101101` {=ch:101001101101 .ch:Set ch:value}=`2669` {ch:decimal ^^xsd:integer} -  **Nohkan Flute Scale** {label}. Also known as *Lydian +3* {ch:label#bedwell} *Alternating Heptamode 5th Rotation* {ch:label#western} *Hungarian Major 7th Mode* {ch:label#western} *Kocrian* {ch:label#zeitler} *SEQian* {ch:label#dozenal} *Gamian* {ch:label#zeitler} 

`111001101101` {=ch:111001101101 .ch:Set ch:value}=`3693` {ch:decimal ^^xsd:integer} -  **Molyllic** {label}. Also known as *SIRian* {ch:label#dozenal} *Epaptyllic* {ch:label#zeitler} 

`100101101101` {=ch:100101101101 .ch:Set ch:value}=`2413` {ch:decimal ^^xsd:integer} -  **Lydian +23** {label}. Also known as *Pogian* {ch:label#zeitler} *OPSian* {ch:label#dozenal} *Phrydian* {ch:label#zeitler} 

`110101101101` {=ch:110101101101 .ch:Set ch:value}=`3437` {ch:decimal ^^xsd:integer} -  **Baryllic** {label}. Also known as *SITian* {ch:label#dozenal} *Gathyllic* {ch:label#zeitler} 

`101101101101` {=ch:101101101101 .ch:Set ch:value}=`2925` {ch:decimal ^^xsd:integer} -  **Diminished** {label}. Also known as *Octatonic 2* {ch:label#western} *Whole-Half Step Scale* {ch:label#western} *Auxiliary Diminished* {ch:label#western} *Altering Octatonic Mode Rotation* {ch:label#western} *Messiaen 2nd Mode Inversed* {ch:label#messiaen} *Messiaen Mode 2 Rotation 1* {ch:label#messiaen} *Messiaen Mode 2 Inverse* {ch:label#messiaen} *Modus Conjunctus* {ch:label#composer} *Pijper's Scale* {ch:label#composer} *Arabian A* {ch:label#exoticisms} *MajorDimin* {ch:label#zeitler} *VILian* {ch:label#dozenal} *MajorDimin.* {ch:label#zeitler} 

`111101101101` {=ch:111101101101 .ch:Set ch:value}=`3949` {ch:decimal ^^xsd:integer} -  **Rodygic** {label}. Also known as *SIWian* {ch:label#dozenal} *Koptygic* {ch:label#zeitler} 

`100011101101` {=ch:100011101101 .ch:Set ch:value}=`2285` {ch:decimal ^^xsd:integer} -  **Lydian +32** {label}. Also known as *Aeolathian* {ch:label#zeitler} *UTLian* {ch:label#dozenal} *Aerogian* {ch:label#zeitler} 

`110011101101` {=ch:110011101101 .ch:Set ch:value}=`3309` {ch:decimal ^^xsd:integer} -  **Zathyllic** {label}. Also known as *SIYian* {ch:label#dozenal} *Bycryllic* {ch:label#zeitler} 

`101011101101` {=ch:101011101101 .ch:Set ch:value}=`2797` {ch:decimal ^^xsd:integer} -  **Dalyllic** {label}. Also known as *SIZian* {ch:label#dozenal} *Stalyllic* {ch:label#zeitler} 

`111011101101` {=ch:111011101101 .ch:Set ch:value}=`3821` {ch:decimal ^^xsd:integer} -  **Modygic** {label}. Also known as *SIBian* {ch:label#dozenal} *Epyrygic* {ch:label#zeitler} 

`100111101101` {=ch:100111101101 .ch:Set ch:value}=`2541` {ch:decimal ^^xsd:integer} -  **Aeolathyllic** {label}. Also known as *SICian* {ch:label#dozenal} *Katadyllic* {ch:label#zeitler} 

`110111101101` {=ch:110111101101 .ch:Set ch:value}=`3565` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode 2nd Rotation** {label}. Also known as *Goptygic* {ch:label#zeitler} *SIDian* {ch:label#dozenal} *Aeolorygic* {ch:label#zeitler} 

`101111101101` {=ch:101111101101 .ch:Set ch:value}=`3053` {ch:decimal ^^xsd:integer} -  **Laptygic** {label}. Also known as *SIFian* {ch:label#dozenal} *Zycrygic* {ch:label#zeitler} 

`111111101101` {=ch:111111101101 .ch:Set ch:value}=`4077` {ch:decimal ^^xsd:integer} -  **Dathyllian** {label}. Also known as *SIGian* {ch:label#dozenal} *Gothyllian* {ch:label#zeitler} 

`100000011101` {=ch:100000011101 .ch:Set ch:value}=`2077` {ch:decimal ^^xsd:integer} -  **SIHian** {label}.

`110000011101` {=ch:110000011101 .ch:Set ch:value}=`3101` {ch:decimal ^^xsd:integer} -  **SIJian** {label}.

`101000011101` {=ch:101000011101 .ch:Set ch:value}=`2589` {ch:decimal ^^xsd:integer} -  **SIKian** {label}.

`111000011101` {=ch:111000011101 .ch:Set ch:value}=`3613` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 534** {label}. Also known as *SILian* {ch:label#dozenal} 

`100100011101` {=ch:100100011101 .ch:Set ch:value}=`2333` {ch:decimal ^^xsd:integer} -  **Ionylimic** {label}. Also known as *SOMian* {ch:label#dozenal} *Stynimic* {ch:label#zeitler} 

`110100011101` {=ch:110100011101 .ch:Set ch:value}=`3357` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 54** {label}. Also known as *Thorian* {ch:label#zeitler} *SONian* {ch:label#dozenal} *Phrodian* {ch:label#zeitler} 

`101100011101` {=ch:101100011101 .ch:Set ch:value}=`2845` {ch:decimal ^^xsd:integer} -  **Melodic +4** {label}. Also known as *Thygian* {ch:label#zeitler} *SOPian* {ch:label#dozenal} *Baptian* {ch:label#zeitler} 

`111100011101` {=ch:111100011101 .ch:Set ch:value}=`3869` {ch:decimal ^^xsd:integer} -  **Dygyllic** {label}. Also known as *SOQian* {ch:label#dozenal} *Bygyllic* {ch:label#zeitler} 

`100010011101` {=ch:100010011101 .ch:Set ch:value}=`2205` {ch:decimal ^^xsd:integer} -  **Bygimic** {label}. Also known as *SORian* {ch:label#dozenal} *Ionocrimic* {ch:label#zeitler} 

`110010011101` {=ch:110010011101 .ch:Set ch:value}=`3229` {ch:decimal ^^xsd:integer} -  **Ionian +24** {label}. Also known as *Bygian* {ch:label#zeitler} *SOSian* {ch:label#dozenal} *Aeolaptian* {ch:label#zeitler} 

`101010011101` {=ch:101010011101 .ch:Set ch:value}=`2717` {ch:decimal ^^xsd:integer} -  **Ionian +4** {label}. Also known as *Darian* {ch:label#zeitler} *SOTian* {ch:label#dozenal} *Epygian* {ch:label#zeitler} 

`111010011101` {=ch:111010011101 .ch:Set ch:value}=`3741` {ch:decimal ^^xsd:integer} -  **Madyllic** {label}. Also known as *SOVian* {ch:label#dozenal} *Zydyllic* {ch:label#zeitler} 

`100110011101` {=ch:100110011101 .ch:Set ch:value}=`2461` {ch:decimal ^^xsd:integer} -  **Ionian +24** {label}. Also known as *Tholian* {ch:label#zeitler} *SOWian* {ch:label#dozenal} *Sagian* {ch:label#zeitler} 

`110110011101` {=ch:110110011101 .ch:Set ch:value}=`3485` {ch:decimal ^^xsd:integer} -  **Aeolynyllic** {label}. Also known as *SOXian* {ch:label#dozenal} *Kyptyllic* {ch:label#zeitler} 

`101110011101` {=ch:101110011101 .ch:Set ch:value}=`2973` {ch:decimal ^^xsd:integer} -  **Panyllic** {label}. Also known as *SOYian* {ch:label#dozenal} 

`111110011101` {=ch:111110011101 .ch:Set ch:value}=`3997` {ch:decimal ^^xsd:integer} -  **Gaptygic** {label}. Also known as *SOZian* {ch:label#dozenal} *Dogygic* {ch:label#zeitler} 

`100001011101` {=ch:100001011101 .ch:Set ch:value}=`2141` {ch:decimal ^^xsd:integer} -  **SOBian** {label}.

`110001011101` {=ch:110001011101 .ch:Set ch:value}=`3165` {ch:decimal ^^xsd:integer} -  **Ionian +234** {label}. Also known as *Gyptian* {ch:label#zeitler} *SOCian* {ch:label#dozenal} *Mylian* {ch:label#zeitler} 

`101001011101` {=ch:101001011101 .ch:Set ch:value}=`2653` {ch:decimal ^^xsd:integer} -  **Ionian +34** {label}. Also known as *Ionolian* {ch:label#zeitler} *SODian* {ch:label#dozenal} *Sygian* {ch:label#zeitler} 

`111001011101` {=ch:111001011101 .ch:Set ch:value}=`3677` {ch:decimal ^^xsd:integer} -  **Zythyllic** {label}. Also known as *SOFian* {ch:label#dozenal} *Katylyllic* {ch:label#zeitler} 

`100101011101` {=ch:100101011101 .ch:Set ch:value}=`2397` {ch:decimal ^^xsd:integer} -  **Ionian +234** {label}. Also known as *Epacrian* {ch:label#zeitler} *SOGian* {ch:label#dozenal} *Stagian* {ch:label#zeitler} 

`110101011101` {=ch:110101011101 .ch:Set ch:value}=`3421` {ch:decimal ^^xsd:integer} -  **Neapolitan Major and Minor Mixed** {label}. Also known as *Thanyllic* {ch:label#zeitler} *SUHian* {ch:label#dozenal} *Aerothyllic* {ch:label#zeitler} 

`101101011101` {=ch:101101011101 .ch:Set ch:value}=`2909` {ch:decimal ^^xsd:integer} -  **Bebop Minor** {label}. Also known as *Bebop Melodic Minor* {ch:label#jazz} *Melodic Minor Bebop* {ch:label#jazz} *Minor Bebop* {ch:label#jazz} *Zirafkend* {ch:label#arabic} *Ionacryllic* {ch:label#zeitler} *SUJian* {ch:label#dozenal} *Mocryllic* {ch:label#zeitler} 

`111101011101` {=ch:111101011101 .ch:Set ch:value}=`3933` {ch:decimal ^^xsd:integer} -  **Zanygic** {label}. Also known as *SUKian* {ch:label#dozenal} *Ionidygic* {ch:label#zeitler} 

`100011011101` {=ch:100011011101 .ch:Set ch:value}=`2269` {ch:decimal ^^xsd:integer} -  **Ionian +324** {label}. Also known as *Stythian* {ch:label#zeitler} *SULian* {ch:label#dozenal} *Pygian* {ch:label#zeitler} 

`110011011101` {=ch:110011011101 .ch:Set ch:value}=`3293` {ch:decimal ^^xsd:integer} -  **Raga Saurashtra** {label}. Also known as *Sanyllic* {ch:label#zeitler} *SUMian* {ch:label#dozenal} *Saryllic* {ch:label#zeitler} 

`101011011101` {=ch:101011011101 .ch:Set ch:value}=`2781` {ch:decimal ^^xsd:integer} -  **Major Bebop** {label}. Also known as *Bebop Major* {ch:label#jazz} *Harris' Diminished 6th* {ch:label#composer} *Altered Mixolydian* {ch:label#western} *Ionoptyllic* {ch:label#zeitler} *SUNian* {ch:label#dozenal} *Gycryllic* {ch:label#zeitler} 

`111011011101` {=ch:111011011101 .ch:Set ch:value}=`3805` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode** {label}. Also known as *Mixed/Permuted Dorian Mode* {ch:label#western} *Diminishing Nonamode 10th Rotation* {ch:label#western} *Chromatic and Permuted Diatonic Dorian Mixed* {ch:label#western_mixed} *Zyrygic* {ch:label#zeitler} *SUPian* {ch:label#dozenal} *Moptygic* {ch:label#zeitler} 

`100111011101` {=ch:100111011101 .ch:Set ch:value}=`2525` {ch:decimal ^^xsd:integer} -  **Lonyllic** {label}. Also known as *SUQian* {ch:label#dozenal} *Aeolaryllic* {ch:label#zeitler} 

`110111011101` {=ch:110111011101 .ch:Set ch:value}=`3549` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 3 Rotation 2** {label}. Also known as *Genus Chromaticum* {ch:label#greek} *Tcherepnin Mode I* {ch:label#western} *Tcherepnin Nonatonic Mode 1* {ch:label#composer} *Tcherepnin Mode 1* {ch:label#composer} *Augmented Nine* {ch:label#western_altered} *Zydygic* {ch:label#zeitler} *SURian* {ch:label#dozenal} *Phronygic* {ch:label#zeitler} 

`101111011101` {=ch:101111011101 .ch:Set ch:value}=`3037` {ch:decimal ^^xsd:integer} -  **Gycrygic** {label}. Also known as *ASKian* {ch:label#dozenal} *Staptygic* {ch:label#zeitler} 

`111111011101` {=ch:111111011101 .ch:Set ch:value}=`4061` {ch:decimal ^^xsd:integer} -  **Zyryllian** {label}. Also known as *SUTian* {ch:label#dozenal} *Staptyllian* {ch:label#zeitler} 

`100000111101` {=ch:100000111101 .ch:Set ch:value}=`2109` {ch:decimal ^^xsd:integer} -  **SUVian** {label}.

`110000111101` {=ch:110000111101 .ch:Set ch:value}=`3133` {ch:decimal ^^xsd:integer} -  **Ionian +234** {label}. Also known as *SUWian* {ch:label#dozenal} 

`101000111101` {=ch:101000111101 .ch:Set ch:value}=`2621` {ch:decimal ^^xsd:integer} -  **Ionian +34** {label}. Also known as *Thynian* {ch:label#zeitler} *SUXian* {ch:label#dozenal} *Ionogian* {ch:label#zeitler} 

`111000111101` {=ch:111000111101 .ch:Set ch:value}=`3645` {ch:decimal ^^xsd:integer} -  **Laptyllic** {label}. Also known as *SUYian* {ch:label#dozenal} *Zycryllic* {ch:label#zeitler} 

`100100111101` {=ch:100100111101 .ch:Set ch:value}=`2365` {ch:decimal ^^xsd:integer} -  **Ionian +234** {label}. Also known as *Gacrian* {ch:label#zeitler} *SUZian* {ch:label#dozenal} *Sythian* {ch:label#zeitler} 

`110100111101` {=ch:110100111101 .ch:Set ch:value}=`3389` {ch:decimal ^^xsd:integer} -  **Mydyllic** {label}. Also known as *SUBian* {ch:label#dozenal} *Socryllic* {ch:label#zeitler} 

`101100111101` {=ch:101100111101 .ch:Set ch:value}=`2877` {ch:decimal ^^xsd:integer} -  **Gyptyllic** {label}. Also known as *TABian* {ch:label#dozenal} *Phrylyllic* {ch:label#zeitler} 

`111100111101` {=ch:111100111101 .ch:Set ch:value}=`3901` {ch:decimal ^^xsd:integer} -  **Aeracrygic** {label}. Also known as *TACian* {ch:label#dozenal} *Bycrygic* {ch:label#zeitler} 

`100010111101` {=ch:100010111101 .ch:Set ch:value}=`2237` {ch:decimal ^^xsd:integer} -  **Ionian +234** {label}. Also known as *Epycrian* {ch:label#zeitler} *TADian* {ch:label#dozenal} *Epothian* {ch:label#zeitler} 

`110010111101` {=ch:110010111101 .ch:Set ch:value}=`3261` {ch:decimal ^^xsd:integer} -  **Rythyllic** {label}. Also known as *TAFian* {ch:label#dozenal} *Dodyllic* {ch:label#zeitler} 

`101010111101` {=ch:101010111101 .ch:Set ch:value}=`2749` {ch:decimal ^^xsd:integer} -  **Ionocryllic** {label}. Also known as *TAGian* {ch:label#dozenal} *Katagyllic* {ch:label#zeitler} 

`111010111101` {=ch:111010111101 .ch:Set ch:value}=`3773` {ch:decimal ^^xsd:integer} -  **Epithygic** {label}. Also known as *TAHian* {ch:label#dozenal} *Sorygic* {ch:label#zeitler} 

`100110111101` {=ch:100110111101 .ch:Set ch:value}=`2493` {ch:decimal ^^xsd:integer} -  **Doptyllic** {label}. Also known as *TAJian* {ch:label#dozenal} *Manyllic* {ch:label#zeitler} 

`110110111101` {=ch:110110111101 .ch:Set ch:value}=`3517` {ch:decimal ^^xsd:integer} -  **Gocrygic** {label}. Also known as *TAKian* {ch:label#dozenal} *Epocrygic* {ch:label#zeitler} 

`101110111101` {=ch:101110111101 .ch:Set ch:value}=`3005` {ch:decimal ^^xsd:integer} -  **Nine Tone Scale** {label}. Also known as *Diminishing Nonamode 5th Rotation* {ch:label#western} *Staptygic* {ch:label#zeitler} *TALian* {ch:label#dozenal} *Gycrygic* {ch:label#zeitler} 

`111110111101` {=ch:111110111101 .ch:Set ch:value}=`4029` {ch:decimal ^^xsd:integer} -  **Godyllian** {label}. Also known as *TAMian* {ch:label#dozenal} *Aerycryllian* {ch:label#zeitler} 

`100001111101` {=ch:100001111101 .ch:Set ch:value}=`2173` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 6342** {label}. Also known as *TANian* {ch:label#dozenal} 

`110001111101` {=ch:110001111101 .ch:Set ch:value}=`3197` {ch:decimal ^^xsd:integer} -  **Ionayllic** {label}. Also known as *TAPian* {ch:label#dozenal} *Gylyllic* {ch:label#zeitler} 

`101001111101` {=ch:101001111101 .ch:Set ch:value}=`2685` {ch:decimal ^^xsd:integer} -  **Raptyllic** {label}. Also known as *TAQian* {ch:label#dozenal} *Ionoryllic* {ch:label#zeitler} 

`111001111101` {=ch:111001111101 .ch:Set ch:value}=`3709` {ch:decimal ^^xsd:integer} -  **Panygic** {label}. Also known as *TARian* {ch:label#dozenal} *Locrygic* {ch:label#zeitler} 

`100101111101` {=ch:100101111101 .ch:Set ch:value}=`2429` {ch:decimal ^^xsd:integer} -  **Aeronyllic** {label}. Also known as *TASian* {ch:label#dozenal} *Kadyllic* {ch:label#zeitler} 

`110101111101` {=ch:110101111101 .ch:Set ch:value}=`3453` {ch:decimal ^^xsd:integer} -  **Stalygic** {label}. Also known as *TATian* {ch:label#dozenal} *Katarygic* {ch:label#zeitler} 

`101101111101` {=ch:101101111101 .ch:Set ch:value}=`2941` {ch:decimal ^^xsd:integer} -  **Zycrygic** {label}. Also known as *TAVian* {ch:label#dozenal} *Laptygic* {ch:label#zeitler} 

`111101111101` {=ch:111101111101 .ch:Set ch:value}=`3965` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 7** {label}. Also known as *Seventh Mode Of Limited Transposition* {ch:label#messiaen} *Lyryllian* {ch:label#zeitler} *TEWian* {ch:label#dozenal} *Thydyllian* {ch:label#zeitler} 

`100011111101` {=ch:100011111101 .ch:Set ch:value}=`2301` {ch:decimal ^^xsd:integer} -  **Phroryllic** {label}. Also known as *TEXian* {ch:label#dozenal} *Bydyllic* {ch:label#zeitler} 

`110011111101` {=ch:110011111101 .ch:Set ch:value}=`3325` {ch:decimal ^^xsd:integer} -  **Madygic** {label}. Also known as *TEYian* {ch:label#dozenal} *Epygic* {ch:label#zeitler} 

`101011111101` {=ch:101011111101 .ch:Set ch:value}=`2813` {ch:decimal ^^xsd:integer} -  **Apinygic** {label}. Also known as *TEZian* {ch:label#dozenal} *Zolygic* {ch:label#zeitler} 

`111011111101` {=ch:111011111101 .ch:Set ch:value}=`3837` {ch:decimal ^^xsd:integer} -  **Solyllian** {label}. Also known as *TEBian* {ch:label#dozenal} *Garyllian* {ch:label#zeitler} 

`100111111101` {=ch:100111111101 .ch:Set ch:value}=`2557` {ch:decimal ^^xsd:integer} -  **Zothygic** {label}. Also known as *TECian* {ch:label#dozenal} *Dothygic* {ch:label#zeitler} 

`110111111101` {=ch:110111111101 .ch:Set ch:value}=`3581` {ch:decimal ^^xsd:integer} -  **Goptyllian** {label}. Also known as *TEDian* {ch:label#dozenal} *Epocryllian* {ch:label#zeitler} 

`101111111101` {=ch:101111111101 .ch:Set ch:value}=`3069` {ch:decimal ^^xsd:integer} -  **Bacryllian** {label}. Also known as *TEFian* {ch:label#dozenal} 

`111111111101` {=ch:111111111101 .ch:Set ch:value}=`4093` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 2** {label}. Also known as *Undecatonic Chromatic 2* {ch:label#western} *Chromatic Undecamode 10th Rotation* {ch:label#western} *Solatic* {ch:label#zeitler} *RAYian* {ch:label#dozenal} *Aerycratic* {ch:label#zeitler} 

`100000000011` {=ch:100000000011 .ch:Set ch:value}=`2051` {ch:decimal ^^xsd:integer} -  **Tritonic Chromatic Descending** {label}. Also known as *TEHian* {ch:label#dozenal} 

`110000000011` {=ch:110000000011 .ch:Set ch:value}=`3075` {ch:decimal ^^xsd:integer} -  **Tetratonic Chromatic 3** {label}. Also known as *ATRian* {ch:label#dozenal} 

`101000000011` {=ch:101000000011 .ch:Set ch:value}=`2563` {ch:decimal ^^xsd:integer} -  **TEKian** {label}.

`111000000011` {=ch:111000000011 .ch:Set ch:value}=`3587` {ch:decimal ^^xsd:integer} -  **Pentatonic Chromatic 3** {label}. Also known as *TELian* {ch:label#dozenal} 

`100100000011` {=ch:100100000011 .ch:Set ch:value}=`2307` {ch:decimal ^^xsd:integer} -  **TEMian** {label}.

`110100000011` {=ch:110100000011 .ch:Set ch:value}=`3331` {ch:decimal ^^xsd:integer} -  **REHian** {label}.

`101100000011` {=ch:101100000011 .ch:Set ch:value}=`2819` {ch:decimal ^^xsd:integer} -  **TEPian** {label}.

`111100000011` {=ch:111100000011 .ch:Set ch:value}=`3843` {ch:decimal ^^xsd:integer} -  **Hexatonic Chromatic 3** {label}. Also known as *TEQian* {ch:label#dozenal} 

`100010000011` {=ch:100010000011 .ch:Set ch:value}=`2179` {ch:decimal ^^xsd:integer} -  **TIRian** {label}.

`110010000011` {=ch:110010000011 .ch:Set ch:value}=`3203` {ch:decimal ^^xsd:integer} -  **TISian** {label}.

`101010000011` {=ch:101010000011 .ch:Set ch:value}=`2691` {ch:decimal ^^xsd:integer} -  **BUQian** {label}.

`111010000011` {=ch:111010000011 .ch:Set ch:value}=`3715` {ch:decimal ^^xsd:integer} -  **TIVian** {label}.

`100110000011` {=ch:100110000011 .ch:Set ch:value}=`2435` {ch:decimal ^^xsd:integer} -  **TIWian** {label}.

`110110000011` {=ch:110110000011 .ch:Set ch:value}=`3459` {ch:decimal ^^xsd:integer} -  **TIXian** {label}.

`101110000011` {=ch:101110000011 .ch:Set ch:value}=`2947` {ch:decimal ^^xsd:integer} -  **TIYian** {label}.

`111110000011` {=ch:111110000011 .ch:Set ch:value}=`3971` {ch:decimal ^^xsd:integer} -  **Alt 76345** {label}. Also known as *Chromatic Heptamode 5th Rotation* {ch:label#western} *ADRian* {ch:label#dozenal} 

`100001000011` {=ch:100001000011 .ch:Set ch:value}=`2115` {ch:decimal ^^xsd:integer} -  **TIBian** {label}.

`110001000011` {=ch:110001000011 .ch:Set ch:value}=`3139` {ch:decimal ^^xsd:integer} -  **TICian** {label}.

`101001000011` {=ch:101001000011 .ch:Set ch:value}=`2627` {ch:decimal ^^xsd:integer} -  **TIDian** {label}.

`111001000011` {=ch:111001000011 .ch:Set ch:value}=`3651` {ch:decimal ^^xsd:integer} -  **TIFian** {label}.

`100101000011` {=ch:100101000011 .ch:Set ch:value}=`2371` {ch:decimal ^^xsd:integer} -  **TIGian** {label}.

`110101000011` {=ch:110101000011 .ch:Set ch:value}=`3395` {ch:decimal ^^xsd:integer} -  **TIHian** {label}.

`101101000011` {=ch:101101000011 .ch:Set ch:value}=`2883` {ch:decimal ^^xsd:integer} -  **TIJian** {label}.

`111101000011` {=ch:111101000011 .ch:Set ch:value}=`3907` {ch:decimal ^^xsd:integer} -  **Alt 76345** {label}. Also known as *TIKian* {ch:label#dozenal} 

`100011000011` {=ch:100011000011 .ch:Set ch:value}=`2243` {ch:decimal ^^xsd:integer} -  **TILian** {label}.

`110011000011` {=ch:110011000011 .ch:Set ch:value}=`3267` {ch:decimal ^^xsd:integer} -  **TOMian** {label}.

`101011000011` {=ch:101011000011 .ch:Set ch:value}=`2755` {ch:decimal ^^xsd:integer} -  **TONian** {label}.

`111011000011` {=ch:111011000011 .ch:Set ch:value}=`3779` {ch:decimal ^^xsd:integer} -  **Alt 7635** {label}. Also known as *TOPian* {ch:label#dozenal} 

`100111000011` {=ch:100111000011 .ch:Set ch:value}=`2499` {ch:decimal ^^xsd:integer} -  **TOQian** {label}.

`110111000011` {=ch:110111000011 .ch:Set ch:value}=`3523` {ch:decimal ^^xsd:integer} -  **Alt 765** {label}. Also known as *TORian* {ch:label#dozenal} 

`101111000011` {=ch:101111000011 .ch:Set ch:value}=`3011` {ch:decimal ^^xsd:integer} -  **Melodic 465** {label}. Also known as *TOSian* {ch:label#dozenal} 

`111111000011` {=ch:111111000011 .ch:Set ch:value}=`4035` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 3** {label}. Also known as *Chromatic Octamode 6th Rotation* {ch:label#western} *TOTian* {ch:label#dozenal} 

`100000100011` {=ch:100000100011 .ch:Set ch:value}=`2083` {ch:decimal ^^xsd:integer} -  **TOVian** {label}.

`110000100011` {=ch:110000100011 .ch:Set ch:value}=`3107` {ch:decimal ^^xsd:integer} -  **TOWian** {label}.

`101000100011` {=ch:101000100011 .ch:Set ch:value}=`2595` {ch:decimal ^^xsd:integer} -  **Kanitonic** {label}. Also known as *TOXian* {ch:label#dozenal} *Rolitonic* {ch:label#zeitler} 

`111000100011` {=ch:111000100011 .ch:Set ch:value}=`3619` {ch:decimal ^^xsd:integer} -  **Polimic** {label}. Also known as *TOYian* {ch:label#dozenal} *Thanimic* {ch:label#zeitler} 

`100100100011` {=ch:100100100011 .ch:Set ch:value}=`2339` {ch:decimal ^^xsd:integer} -  **Stolitonic** {label}. Also known as *TOZian* {ch:label#dozenal} *Ragitonic* {ch:label#zeitler} 

`110100100011` {=ch:110100100011 .ch:Set ch:value}=`3363` {ch:decimal ^^xsd:integer} -  **Ryrimic** {label}. Also known as *TOBian* {ch:label#dozenal} *Rogimic* {ch:label#zeitler} 

`101100100011` {=ch:101100100011 .ch:Set ch:value}=`2851` {ch:decimal ^^xsd:integer} -  **Phrycrimic** {label}. Also known as *TOCian* {ch:label#dozenal} *Katoptimic* {ch:label#zeitler} 

`111100100011` {=ch:111100100011 .ch:Set ch:value}=`3875` {ch:decimal ^^xsd:integer} -  **Alt 7634** {label}. Also known as *Pacrian* {ch:label#zeitler} *TODian* {ch:label#dozenal} *Aeryptian* {ch:label#zeitler} 

`100010100011` {=ch:100010100011 .ch:Set ch:value}=`2211` {ch:decimal ^^xsd:integer} -  **Zathitonic** {label}. Also known as *TOFian* {ch:label#dozenal} *Ionythitonic* {ch:label#zeitler} 

`110010100011` {=ch:110010100011 .ch:Set ch:value}=`3235` {ch:decimal ^^xsd:integer} -  **Ladimic** {label}. Also known as *TOGian* {ch:label#dozenal} *Pothimic* {ch:label#zeitler} 

`101010100011` {=ch:101010100011 .ch:Set ch:value}=`2723` {ch:decimal ^^xsd:integer} -  **Zyptimic** {label}. Also known as *GRUian* {ch:label#dozenal} *Epylimic* {ch:label#zeitler} 

`111010100011` {=ch:111010100011 .ch:Set ch:value}=`3747` {ch:decimal ^^xsd:integer} -  **Alt 763** {label}. Also known as *Stocrian* {ch:label#zeitler} *TUJian* {ch:label#dozenal} *Myrian* {ch:label#zeitler} 

`100110100011` {=ch:100110100011 .ch:Set ch:value}=`2467` {ch:decimal ^^xsd:integer} -  **Kodimic** {label}. Also known as *TUKian* {ch:label#dozenal} *Morimic* {ch:label#zeitler} 

`110110100011` {=ch:110110100011 .ch:Set ch:value}=`3491` {ch:decimal ^^xsd:integer} -  **Alt 76** {label}. Also known as *Rogian* {ch:label#zeitler} *TULian* {ch:label#dozenal} *Tharian* {ch:label#zeitler} 

`101110100011` {=ch:101110100011 .ch:Set ch:value}=`2979` {ch:decimal ^^xsd:integer} -  **Alt 276** {label}. Also known as *Mylian* {ch:label#zeitler} *TUMian* {ch:label#dozenal} *Gyptian* {ch:label#zeitler} 

`111110100011` {=ch:111110100011 .ch:Set ch:value}=`4003` {ch:decimal ^^xsd:integer} -  **Thynyllic** {label}. Also known as *TUNian* {ch:label#dozenal} *Sadyllic* {ch:label#zeitler} 

`100001100011` {=ch:100001100011 .ch:Set ch:value}=`2147` {ch:decimal ^^xsd:integer} -  **TUPian** {label}.

`110001100011` {=ch:110001100011 .ch:Set ch:value}=`3171` {ch:decimal ^^xsd:integer} -  **Zythimic** {label}. Also known as *TUQian* {ch:label#dozenal} 

`101001100011` {=ch:101001100011 .ch:Set ch:value}=`2659` {ch:decimal ^^xsd:integer} -  **Zarimic** {label}. Also known as *TURian* {ch:label#dozenal} *Katynimic* {ch:label#zeitler} 

`111001100011` {=ch:111001100011 .ch:Set ch:value}=`3683` {ch:decimal ^^xsd:integer} -  **Locrian 763** {label}. Also known as *Eponian* {ch:label#zeitler} *EFRian* {ch:label#dozenal} *Dycrian* {ch:label#zeitler} 

`100101100011` {=ch:100101100011 .ch:Set ch:value}=`2403` {ch:decimal ^^xsd:integer} -  **Rothimic** {label}. Also known as *TUTian* {ch:label#dozenal} *Lycrimic* {ch:label#zeitler} 

`110101100011` {=ch:110101100011 .ch:Set ch:value}=`3427` {ch:decimal ^^xsd:integer} -  **Locrian 76** {label}. Also known as *Daptian* {ch:label#zeitler} *TUVian* {ch:label#dozenal} *Zacrian* {ch:label#zeitler} 

`101101100011` {=ch:101101100011 .ch:Set ch:value}=`2915` {ch:decimal ^^xsd:integer} -  **Melodic 56** {label}. Also known as *Rolian* {ch:label#zeitler} *TUWian* {ch:label#dozenal} *Aeolydian* {ch:label#zeitler} 

`111101100011` {=ch:111101100011 .ch:Set ch:value}=`3939` {ch:decimal ^^xsd:integer} -  **Mixonyllic** {label}. Also known as *TUXian* {ch:label#dozenal} *Dogyllic* {ch:label#zeitler} 

`100011100011` {=ch:100011100011 .ch:Set ch:value}=`2275` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 5 Rotation 1** {label}. Also known as *Thonimic* {ch:label#zeitler} *BROian* {ch:label#dozenal} *Thodimic* {ch:label#zeitler} 

`110011100011` {=ch:110011100011 .ch:Set ch:value}=`3299` {ch:decimal ^^xsd:integer} -  **Ionian 256** {label}. Also known as *Koptian* {ch:label#zeitler} *TUZian* {ch:label#dozenal} *Syptian* {ch:label#zeitler} 

`101011100011` {=ch:101011100011 .ch:Set ch:value}=`2787` {ch:decimal ^^xsd:integer} -  **Ionian 56** {label}. Also known as *Aeolonian* {ch:label#zeitler} *TUBian* {ch:label#dozenal} *Zyrian* {ch:label#zeitler} 

`111011100011` {=ch:111011100011 .ch:Set ch:value}=`3811` {ch:decimal ^^xsd:integer} -  **Bynyllic** {label}. Also known as *URMian* {ch:label#dozenal} *Epogyllic* {ch:label#zeitler} 

`100111100011` {=ch:100111100011 .ch:Set ch:value}=`2531` {ch:decimal ^^xsd:integer} -  **Ionian 526** {label}. Also known as *Zathian* {ch:label#zeitler} *USRian* {ch:label#dozenal} *Danian* {ch:label#zeitler} 

`110111100011` {=ch:110111100011 .ch:Set ch:value}=`3555` {ch:decimal ^^xsd:integer} -  **Raryllic** {label}. Also known as *SCRian* {ch:label#dozenal} *Pylyllic* {ch:label#zeitler} 

`101111100011` {=ch:101111100011 .ch:Set ch:value}=`3043` {ch:decimal ^^xsd:integer} -  **Gylyllic** {label}. Also known as *UBOian* {ch:label#dozenal} *Ionayllic* {ch:label#zeitler} 

`111111100011` {=ch:111111100011 .ch:Set ch:value}=`4067` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 3** {label}. Also known as *Chromatic Nonamode 7th Rotation* {ch:label#western} *Thaptygic* {ch:label#zeitler} *UBUian* {ch:label#dozenal} *Aeolarygic* {ch:label#zeitler} 

`100000010011` {=ch:100000010011 .ch:Set ch:value}=`2067` {ch:decimal ^^xsd:integer} -  **URTian** {label}.

`110000010011` {=ch:110000010011 .ch:Set ch:value}=`3091` {ch:decimal ^^xsd:integer} -  **ETRian** {label}.

`101000010011` {=ch:101000010011 .ch:Set ch:value}=`2579` {ch:decimal ^^xsd:integer} -  **UTWian** {label}.

`111000010011` {=ch:111000010011 .ch:Set ch:value}=`3603` {ch:decimal ^^xsd:integer} -  **UCOian** {label}.

`100100010011` {=ch:100100010011 .ch:Set ch:value}=`2323` {ch:decimal ^^xsd:integer} -  **Aeraphitonic** {label}. Also known as *UCUian* {ch:label#dozenal} *Doptitonic* {ch:label#zeitler} 

`110100010011` {=ch:110100010011 .ch:Set ch:value}=`3347` {ch:decimal ^^xsd:integer} -  **Epacrimic** {label}. Also known as *UTHian* {ch:label#dozenal} *Synimic* {ch:label#zeitler} 

`101100010011` {=ch:101100010011 .ch:Set ch:value}=`2835` {ch:decimal ^^xsd:integer} -  **Eponimic** {label}. Also known as *URKian* {ch:label#dozenal} *Ionygimic* {ch:label#zeitler} 

`111100010011` {=ch:111100010011 .ch:Set ch:value}=`3859` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 634** {label}. Also known as *Katydian* {ch:label#zeitler} *UCLian* {ch:label#dozenal} *Aeolarian* {ch:label#zeitler} 

`100010010011` {=ch:100010010011 .ch:Set ch:value}=`2195` {ch:decimal ^^xsd:integer} -  **Molitonic** {label}. Also known as *UDOian* {ch:label#dozenal} *Zalitonic* {ch:label#zeitler} 

`110010010011` {=ch:110010010011 .ch:Set ch:value}=`3219` {ch:decimal ^^xsd:integer} -  **Ionaphimic** {label}. Also known as *UDUian* {ch:label#dozenal} 

`101010010011` {=ch:101010010011 .ch:Set ch:value}=`2707` {ch:decimal ^^xsd:integer} -  **Bycrimic** {label}. Also known as *UMSian* {ch:label#dozenal} *Banimic* {ch:label#zeitler} 

`111010010011` {=ch:111010010011 .ch:Set ch:value}=`3731` {ch:decimal ^^xsd:integer} -  **Alt 5763** {label}. Also known as *Thyphian* {ch:label#zeitler} *UNSian* {ch:label#dozenal} *Aeryrian* {ch:label#zeitler} 

`100110010011` {=ch:100110010011 .ch:Set ch:value}=`2451` {ch:decimal ^^xsd:integer} -  **Ionalimic** {label}. Also known as *ULFian* {ch:label#dozenal} *Aerynimic* {ch:label#zeitler} 

`110110010011` {=ch:110110010011 .ch:Set ch:value}=`3475` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 46** {label}. Also known as *Aeolocrian* {ch:label#zeitler} *UFOian* {ch:label#dozenal} *Kylian* {ch:label#zeitler} 

`101110010011` {=ch:101110010011 .ch:Set ch:value}=`2963` {ch:decimal ^^xsd:integer} -  **Melodic 64** {label}. Also known as *Aeolaptian* {ch:label#zeitler} *UFUian* {ch:label#dozenal} *Bygian* {ch:label#zeitler} 

`111110010011` {=ch:111110010011 .ch:Set ch:value}=`3987` {ch:decimal ^^xsd:integer} -  **Kataptyllic** {label}. Also known as *USHian* {ch:label#dozenal} *Loryllic* {ch:label#zeitler} 

`100001010011` {=ch:100001010011 .ch:Set ch:value}=`2131` {ch:decimal ^^xsd:integer} -  **UNBian** {label}.

`110001010011` {=ch:110001010011 .ch:Set ch:value}=`3155` {ch:decimal ^^xsd:integer} -  **Pothimic** {label}. Also known as *UNTian* {ch:label#dozenal} *Ladimic* {ch:label#zeitler} 

`101001010011` {=ch:101001010011 .ch:Set ch:value}=`2643` {ch:decimal ^^xsd:integer} -  **Raga Brindabani Sarang** {label}. Also known as *Megh* {ch:label#carnatic} *Megh Malhar* {ch:label#carnatic} *Thatimic* {ch:label#zeitler} *UGOian* {ch:label#dozenal} *Lydimic* {ch:label#zeitler} 

`111001010011` {=ch:111001010011 .ch:Set ch:value}=`3667` {ch:decimal ^^xsd:integer} -  **Ionian 263** {label}. Also known as *Mela Tanarupi* {ch:label#carnatic} *Danarupi* {ch:label#carnatic} *Epythian* {ch:label#zeitler} *UGUian* {ch:label#dozenal} *Tanarupi* {ch:label#melakarta} *6th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kaptian* {ch:label#zeitler} 

`100101010011` {=ch:100101010011 .ch:Set ch:value}=`2387` {ch:decimal ^^xsd:integer} -  **Dalimic** {label}. Also known as *UPSian* {ch:label#dozenal} *Paptimic* {ch:label#zeitler} 

`110101010011` {=ch:110101010011 .ch:Set ch:value}=`3411` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 6** {label}. Also known as *Mela Rupavati* {ch:label#carnatic} *Rupavathi* {ch:label#carnatic} *Staptian* {ch:label#zeitler} *UTRian* {ch:label#dozenal} *Rupavati* {ch:label#melakarta} *12th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Ionathian* {ch:label#zeitler} 

`101101010011` {=ch:101101010011 .ch:Set ch:value}=`2899` {ch:decimal ^^xsd:integer} -  **Melodic 6** {label}. Also known as *Mela Varunapriya* {ch:label#carnatic} *Viravasantham* {ch:label#carnatic} *Aeracrian* {ch:label#zeitler} *DEFian* {ch:label#dozenal} *Varunapriya* {ch:label#melakarta} *24th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Kagian* {ch:label#zeitler} 

`111101010011` {=ch:111101010011 .ch:Set ch:value}=`3923` {ch:decimal ^^xsd:integer} -  **Aeolonyllic** {label}. Also known as *UHOian* {ch:label#dozenal} *Stoptyllic* {ch:label#zeitler} 

`100011010011` {=ch:100011010011 .ch:Set ch:value}=`2259` {ch:decimal ^^xsd:integer} -  **Raga Tilang** {label}. Also known as *Brindabani Tilang* {ch:label#unknown} *Savitri* {ch:label#unknown} *Epygimic* {ch:label#zeitler} *UHUian* {ch:label#dozenal} *Gogimic* {ch:label#zeitler} 

`110011010011` {=ch:110011010011 .ch:Set ch:value}=`3283` {ch:decimal ^^xsd:integer} -  **Mela Hatakambari** {label}. Also known as *Raga Jeyasuddhamalavi* {ch:label#carnatic} *Ionian 26* {ch:label#bedwell} *Zodian* {ch:label#zeitler} *UJUian* {ch:label#dozenal} *Hatakambari* {ch:label#melakarta} *18th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Lyrian* {ch:label#zeitler} 

`101011010011` {=ch:101011010011 .ch:Set ch:value}=`2771` {ch:decimal ^^xsd:integer} -  **Mela Naganandini** {label}. Also known as *Raga Nagabharanam* {ch:label#carnatic} *Naganandhini* {ch:label#carnatic} *Ionian 6* {ch:label#bedwell} *Gonian* {ch:label#zeitler} *UCHian* {ch:label#dozenal} *Naganandini* {ch:label#melakarta} *30th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Garian* {ch:label#zeitler} 

`111011010011` {=ch:111011010011 .ch:Set ch:value}=`3795` {ch:decimal ^^xsd:integer} -  **Daryllic** {label}. Also known as *UTRian* {ch:label#dozenal} *Epothyllic* {ch:label#zeitler} 

`100111010011` {=ch:100111010011 .ch:Set ch:value}=`2515` {ch:decimal ^^xsd:integer} -  **Mela Calanata** {label}. Also known as *Raga None* {ch:label#carnatic} *Ionian 26* {ch:label#bedwell} *Chromatic Dorian Inverse* {ch:label#chromatic} *Ionacrian* {ch:label#zeitler} *UPLian* {ch:label#dozenal} *Chalanata* {ch:label#melakarta} *36th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Stylian* {ch:label#zeitler} 

`110111010011` {=ch:110111010011 .ch:Set ch:value}=`3539` {ch:decimal ^^xsd:integer} -  **Loptyllic** {label}. Also known as *CHOian* {ch:label#dozenal} *Aeoryllic* {ch:label#zeitler} 

`101111010011` {=ch:101111010011 .ch:Set ch:value}=`3027` {ch:decimal ^^xsd:integer} -  **Dodyllic** {label}. Also known as *ULOian* {ch:label#dozenal} *Rythyllic* {ch:label#zeitler} 

`111111010011` {=ch:111111010011 .ch:Set ch:value}=`4051` {ch:decimal ^^xsd:integer} -  **Pyrygic** {label}. Also known as *ULUian* {ch:label#dozenal} *Ionilygic* {ch:label#zeitler} 

`100000110011` {=ch:100000110011 .ch:Set ch:value}=`2099` {ch:decimal ^^xsd:integer} -  **URRian** {label}.

`110000110011` {=ch:110000110011 .ch:Set ch:value}=`3123` {ch:decimal ^^xsd:integer} -  **URFian** {label}.

`101000110011` {=ch:101000110011 .ch:Set ch:value}=`2611` {ch:decimal ^^xsd:integer} -  **Raga Malarani** {label}. Also known as *Lodimic* {ch:label#zeitler} *UCKian* {ch:label#dozenal} *Lyrimic* {ch:label#zeitler} 

`111000110011` {=ch:111000110011 .ch:Set ch:value}=`3635` {ch:decimal ^^xsd:integer} -  **Mela Raghupriya** {label}. Also known as *Raga Ravikriya* {ch:label#carnatic} *Ragupriya* {ch:label#carnatic} *Lydian 263* {ch:label#bedwell} *Ghandarva* {ch:label#hindustani} *Kolian* {ch:label#zeitler} *UMOian* {ch:label#dozenal} *Raghupriya* {ch:label#melakarta} *42nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Katygian* {ch:label#zeitler} 

`100100110011` {=ch:100100110011 .ch:Set ch:value}=`2355` {ch:decimal ^^xsd:integer} -  **Raga Jivantini** {label}. Also known as *Gaurikriya* {ch:label#carnatic} *Ionodimic* {ch:label#zeitler} *UMUian* {ch:label#dozenal} *Katycrimic* {ch:label#zeitler} 

`110100110011` {=ch:110100110011 .ch:Set ch:value}=`3379` {ch:decimal ^^xsd:integer} -  **Mela Divyamani** {label}. Also known as *Dhivyamani* {ch:label#carnatic} *Enigmatic min* {ch:label#bedwell} *Katadian* {ch:label#zeitler} *UBSian* {ch:label#dozenal} *Divyamani* {ch:label#melakarta} *48th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Sothian* {ch:label#zeitler} 

`101100110011` {=ch:101100110011 .ch:Set ch:value}=`2867` {ch:decimal ^^xsd:integer} -  **Lydian 36** {label}. Also known as *Mela Nitimati* {ch:label#carnatic} *Raga Nisada* {ch:label#carnatic} *Kaikavasi* {ch:label#carnatic} *Nithimathi* {ch:label#carnatic} *Howaboot Scale* {ch:label#western} *Zycrian* {ch:label#zeitler} *USPian* {ch:label#dozenal} *Neetimati* {ch:label#melakarta} *60th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Socrian* {ch:label#zeitler} 

`111100110011` {=ch:111100110011 .ch:Set ch:value}=`3891` {ch:decimal ^^xsd:integer} -  **Pythyllic** {label}. Also known as *USKian* {ch:label#dozenal} *Ryryllic* {ch:label#zeitler} 

`100010110011` {=ch:100010110011 .ch:Set ch:value}=`2227` {ch:decimal ^^xsd:integer} -  **Raga Vijayavasanta** {label}. Also known as *Katythimic* {ch:label#zeitler} *UNOian* {ch:label#dozenal} *Katadimic* {ch:label#zeitler} 

`110010110011` {=ch:110010110011 .ch:Set ch:value}=`3251` {ch:decimal ^^xsd:integer} -  **Mela Visvambhari** {label}. Also known as *Raga Vamsavathi* {ch:label#carnatic} *Lydian 26* {ch:label#bedwell} *Lyrian* {ch:label#zeitler} *UNUian* {ch:label#dozenal} *Vishwambari* {ch:label#melakarta} *54th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zodian* {ch:label#zeitler} 

`101010110011` {=ch:101010110011 .ch:Set ch:value}=`2739` {ch:decimal ^^xsd:integer} -  **Lydian #6** {label}. Also known as *Mela Citrambari* {ch:label#carnatic} *Raga Chaturangini* {ch:label#carnatic} *Lydian 6* {ch:label#bedwell} *Zagian* {ch:label#zeitler} *UNKian* {ch:label#dozenal} *Chitrambari* {ch:label#melakarta} *66th Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Zanian* {ch:label#zeitler} 

`111010110011` {=ch:111010110011 .ch:Set ch:value}=`3763` {ch:decimal ^^xsd:integer} -  **Phrathyllic** {label}. Also known as *UPHian* {ch:label#dozenal} *Modyllic* {ch:label#zeitler} 

`100110110011` {=ch:100110110011 .ch:Set ch:value}=`2483` {ch:decimal ^^xsd:integer} -  **Lydian 26** {label}. Also known as *Lydian 2 6* {ch:label#western_altered} *Mela Rasikapriya* {ch:label#carnatic} *Raga Rasamanjari* {ch:label#carnatic} *Hamsagiri* {ch:label#unknown} *Hungarian Romani Minor 6th Mode* {ch:label#western} *Loptian* {ch:label#zeitler} *UBLian* {ch:label#dozenal} *Rasikapriya* {ch:label#melakarta} *72nd Melakarta Raga* {ch:label#carnatic_numbered melakarta} *Aerynian* {ch:label#zeitler} 

`110110110011` {=ch:110110110011 .ch:Set ch:value}=`3507` {ch:decimal ^^xsd:integer} -  **Kodyllic** {label}. Also known as *UPOian* {ch:label#dozenal} *Ponyllic* {ch:label#zeitler} 

`101110110011` {=ch:101110110011 .ch:Set ch:value}=`2995` {ch:decimal ^^xsd:integer} -  **Saryllic** {label}. Also known as *UPUian* {ch:label#dozenal} *Sanyllic* {ch:label#zeitler} 

`111110110011` {=ch:111110110011 .ch:Set ch:value}=`4019` {ch:decimal ^^xsd:integer} -  **Phroptygic** {label}. Also known as *URAian* {ch:label#dozenal} *Lonygic* {ch:label#zeitler} 

`100001110011` {=ch:100001110011 .ch:Set ch:value}=`2163` {ch:decimal ^^xsd:integer} -  **ULLian** {label}.

`110001110011` {=ch:110001110011 .ch:Set ch:value}=`3187` {ch:decimal ^^xsd:integer} -  **Lydian 236** {label}. Also known as *Syptian* {ch:label#zeitler} *UBRian* {ch:label#dozenal} *Koptian* {ch:label#zeitler} 

`101001110011` {=ch:101001110011 .ch:Set ch:value}=`2675` {ch:decimal ^^xsd:integer} -  **Lydian 36** {label}. Also known as *Chromatic Mixolydian Inverse* {ch:label#chromatic} *Phrynian* {ch:label#zeitler} *UROian* {ch:label#dozenal} *Gogian* {ch:label#zeitler} 

`111001110011` {=ch:111001110011 .ch:Set ch:value}=`3699` {ch:decimal ^^xsd:integer} -  **Soptyllic** {label}. Also known as *URUian* {ch:label#dozenal} *Aeolylyllic* {ch:label#zeitler} 

`100101110011` {=ch:100101110011 .ch:Set ch:value}=`2419` {ch:decimal ^^xsd:integer} -  **Lydian 236** {label}. Also known as *Chromatic Hypophrygian* {ch:label#chromatic} *Blues Scale III* {ch:label#jazz} *Epathian* {ch:label#zeitler} *UMPian* {ch:label#dozenal} *Paptian* {ch:label#zeitler} 

`110101110011` {=ch:110101110011 .ch:Set ch:value}=`3443` {ch:decimal ^^xsd:integer} -  **Boptyllic** {label}. Also known as *ULKian* {ch:label#dozenal} *Epathyllic* {ch:label#zeitler} 

`101101110011` {=ch:101101110011 .ch:Set ch:value}=`2931` {ch:decimal ^^xsd:integer} -  **Bycryllic** {label}. Also known as *UPPian* {ch:label#dozenal} *Zathyllic* {ch:label#zeitler} 

`111101110011` {=ch:111101110011 .ch:Set ch:value}=`3955` {ch:decimal ^^xsd:integer} -  **Mixodygic** {label}. Also known as *USOian* {ch:label#dozenal} *Galygic* {ch:label#zeitler} 

`100011110011` {=ch:100011110011 .ch:Set ch:value}=`2291` {ch:decimal ^^xsd:integer} -  **Lydian 362** {label}. Also known as *Aeolacrian* {ch:label#zeitler} *USUian* {ch:label#dozenal} *Zydian* {ch:label#zeitler} 

`110011110011` {=ch:110011110011 .ch:Set ch:value}=`3315` {ch:decimal ^^xsd:integer} -  **Tcherepnin Octatonic Mode 1** {label}. Also known as *Messiaen Mode 4 Inverse* {ch:label#messiaen} *Messiaen Mode 4 Rotation 1* {ch:label#messiaen} *Aeralyllic* {ch:label#zeitler} *UBBian* {ch:label#dozenal} 

`101011110011` {=ch:101011110011 .ch:Set ch:value}=`2803` {ch:decimal ^^xsd:integer} -  **Lanyllic** {label}. Also known as *URGian* {ch:label#dozenal} *Zolyllic* {ch:label#zeitler} 

`111011110011` {=ch:111011110011 .ch:Set ch:value}=`3827` {ch:decimal ^^xsd:integer} -  **Tholygic** {label}. Also known as *UTTian* {ch:label#dozenal} *Dorygic* {ch:label#zeitler} 

`100111110011` {=ch:100111110011 .ch:Set ch:value}=`2547` {ch:decimal ^^xsd:integer} -  **Ionycryllic** {label}. Also known as *UTOian* {ch:label#dozenal} *Sogyllic* {ch:label#zeitler} 

`110111110011` {=ch:110111110011 .ch:Set ch:value}=`3571` {ch:decimal ^^xsd:integer} -  **Phrygygic** {label}. Also known as *UTUian* {ch:label#dozenal} *Dyrygic* {ch:label#zeitler} 

`101111110011` {=ch:101111110011 .ch:Set ch:value}=`3059` {ch:decimal ^^xsd:integer} -  **Epygic** {label}. Also known as *USSian* {ch:label#dozenal} *Madygic* {ch:label#zeitler} 

`111111110011` {=ch:111111110011 .ch:Set ch:value}=`4083` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 3** {label}. Also known as *Chromatic Decamode 8th Rotation* {ch:label#western} *Madyllian* {ch:label#zeitler} *KUJian* {ch:label#dozenal} *Bathyllian* {ch:label#zeitler} 

`100000001011` {=ch:100000001011 .ch:Set ch:value}=`2059` {ch:decimal ^^xsd:integer} -  **UYOian** {label}.

`110000001011` {=ch:110000001011 .ch:Set ch:value}=`3083` {ch:decimal ^^xsd:integer} -  **VABian** {label}.

`101000001011` {=ch:101000001011 .ch:Set ch:value}=`2571` {ch:decimal ^^xsd:integer} -  **VACian** {label}.

`111000001011` {=ch:111000001011 .ch:Set ch:value}=`3595` {ch:decimal ^^xsd:integer} -  **VADian** {label}.

`100100001011` {=ch:100100001011 .ch:Set ch:value}=`2315` {ch:decimal ^^xsd:integer} -  **VAFian** {label}.

`110100001011` {=ch:110100001011 .ch:Set ch:value}=`3339` {ch:decimal ^^xsd:integer} -  **SMUian** {label}.

`101100001011` {=ch:101100001011 .ch:Set ch:value}=`2827` {ch:decimal ^^xsd:integer} -  **VAHian** {label}.

`111100001011` {=ch:111100001011 .ch:Set ch:value}=`3851` {ch:decimal ^^xsd:integer} -  **Phrygian +34** {label}. Also known as *VAJian* {ch:label#dozenal} 

`100010001011` {=ch:100010001011 .ch:Set ch:value}=`2187` {ch:decimal ^^xsd:integer} -  **Zylitonic** {label}. Also known as *VAKian* {ch:label#dozenal} *Ionothitonic* {ch:label#zeitler} 

`110010001011` {=ch:110010001011 .ch:Set ch:value}=`3211` {ch:decimal ^^xsd:integer} -  **Synimic** {label}. Also known as *DRUian* {ch:label#dozenal} *Epacrimic* {ch:label#zeitler} 

`101010001011` {=ch:101010001011 .ch:Set ch:value}=`2699` {ch:decimal ^^xsd:integer} -  **Aeolocrimic** {label}. Also known as *VAMian* {ch:label#dozenal} *Sythimic* {ch:label#zeitler} 

`111010001011` {=ch:111010001011 .ch:Set ch:value}=`3723` {ch:decimal ^^xsd:integer} -  **Alt 7563** {label}. Also known as *Crater Scale* {ch:label#western} *Karian* {ch:label#zeitler} *VANian* {ch:label#dozenal} *Myptian* {ch:label#zeitler} 

`100110001011` {=ch:100110001011 .ch:Set ch:value}=`2443` {ch:decimal ^^xsd:integer} -  **Phraptimic** {label}. Also known as *VAPian* {ch:label#dozenal} *Panimic* {ch:label#zeitler} 

`110110001011` {=ch:110110001011 .ch:Set ch:value}=`3467` {ch:decimal ^^xsd:integer} -  **Phrygian +4** {label}. Also known as *Bagian* {ch:label#zeitler} *VAQian* {ch:label#dozenal} *Katonian* {ch:label#zeitler} 

`101110001011` {=ch:101110001011 .ch:Set ch:value}=`2955` {ch:decimal ^^xsd:integer} -  **Melodic +64** {label}. Also known as *Phrodian* {ch:label#zeitler} *VARian* {ch:label#dozenal} *Thorian* {ch:label#zeitler} 

`111110001011` {=ch:111110001011 .ch:Set ch:value}=`3979` {ch:decimal ^^xsd:integer} -  **Bonyllic** {label}. Also known as *VASian* {ch:label#dozenal} *Dynyllic* {ch:label#zeitler} 

`100001001011` {=ch:100001001011 .ch:Set ch:value}=`2123` {ch:decimal ^^xsd:integer} -  **VATian** {label}.

`110001001011` {=ch:110001001011 .ch:Set ch:value}=`3147` {ch:decimal ^^xsd:integer} -  **Rogimic** {label}. Also known as *VAVian* {ch:label#dozenal} *Ryrimic* {ch:label#zeitler} 

`101001001011` {=ch:101001001011 .ch:Set ch:value}=`2635` {ch:decimal ^^xsd:integer} -  **Katolimic** {label}. Also known as *VEWian* {ch:label#dozenal} *Gocrimic* {ch:label#zeitler} 

`111001001011` {=ch:111001001011 .ch:Set ch:value}=`3659` {ch:decimal ^^xsd:integer} -  **Neapolitan Major 563** {label}. Also known as *Moptian* {ch:label#zeitler} *VEXian* {ch:label#dozenal} *Polian* {ch:label#zeitler} 

`100101001011` {=ch:100101001011 .ch:Set ch:value}=`2379` {ch:decimal ^^xsd:integer} -  **Mixolimic** {label}. Also known as *VEYian* {ch:label#dozenal} *Stathimic* {ch:label#zeitler} 

`110101001011` {=ch:110101001011 .ch:Set ch:value}=`3403` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 56** {label}. Also known as *Aeolylian* {ch:label#zeitler} *VEZian* {ch:label#dozenal} *Bylian* {ch:label#zeitler} 

`101101001011` {=ch:101101001011 .ch:Set ch:value}=`2891` {ch:decimal ^^xsd:integer} -  **Melodic +6** {label}. Also known as *Lodian* {ch:label#zeitler} *VEBian* {ch:label#dozenal} *Phrogian* {ch:label#zeitler} 

`111101001011` {=ch:111101001011 .ch:Set ch:value}=`3915` {ch:decimal ^^xsd:integer} -  **Kygyllic** {label}. Also known as *VECian* {ch:label#dozenal} *Gogyllic* {ch:label#zeitler} 

`100011001011` {=ch:100011001011 .ch:Set ch:value}=`2251` {ch:decimal ^^xsd:integer} -  **Phralimic** {label}. Also known as *VEDian* {ch:label#dozenal} *Zodimic* {ch:label#zeitler} 

`110011001011` {=ch:110011001011 .ch:Set ch:value}=`3275` {ch:decimal ^^xsd:integer} -  **Verdi's Scala Enigmatica Descending** {label}. Also known as *Ionian +26* {ch:label#bedwell} *Verdi's Enigmatic Descending* {ch:label#western} *Enigmatic Decending* {ch:label#western} *Sothian* {ch:label#zeitler} *VEFian* {ch:label#dozenal} *Katadian* {ch:label#zeitler} 

`101011001011` {=ch:101011001011 .ch:Set ch:value}=`2763` {ch:decimal ^^xsd:integer} -  **Ionian +6** {label}. Also known as *Katanian* {ch:label#zeitler} *VEGian* {ch:label#dozenal} *Manian* {ch:label#zeitler} 

`111011001011` {=ch:111011001011 .ch:Set ch:value}=`3787` {ch:decimal ^^xsd:integer} -  **Daptyllic** {label}. Also known as *VEHian* {ch:label#dozenal} *Kagyllic* {ch:label#zeitler} 

`100111001011` {=ch:100111001011 .ch:Set ch:value}=`2507` {ch:decimal ^^xsd:integer} -  **Chromatic Phrygian** {label}. Also known as *Ionian +26* {ch:label#bedwell} *Rothian* {ch:label#zeitler} *VEJian* {ch:label#dozenal} *Ionyphian* {ch:label#zeitler} 

`110111001011` {=ch:110111001011 .ch:Set ch:value}=`3531` {ch:decimal ^^xsd:integer} -  **Aeryptyllic** {label}. Also known as *VEKian* {ch:label#dozenal} *Dycryllic* {ch:label#zeitler} 

`101111001011` {=ch:101111001011 .ch:Set ch:value}=`3019` {ch:decimal ^^xsd:integer} -  **Socryllic** {label}. Also known as *VELian* {ch:label#dozenal} *Mydyllic* {ch:label#zeitler} 

`111111001011` {=ch:111111001011 .ch:Set ch:value}=`4043` {ch:decimal ^^xsd:integer} -  **Aeolynygic** {label}. Also known as *VEMian* {ch:label#dozenal} *Phrocrygic* {ch:label#zeitler} 

`100000101011` {=ch:100000101011 .ch:Set ch:value}=`2091` {ch:decimal ^^xsd:integer} -  **VENian** {label}.

`110000101011` {=ch:110000101011 .ch:Set ch:value}=`3115` {ch:decimal ^^xsd:integer} -  **VEPian** {label}.

`101000101011` {=ch:101000101011 .ch:Set ch:value}=`2603` {ch:decimal ^^xsd:integer} -  **Sydimic** {label}. Also known as *VEQian* {ch:label#dozenal} *Gadimic* {ch:label#zeitler} 

`111000101011` {=ch:111000101011 .ch:Set ch:value}=`3627` {ch:decimal ^^xsd:integer} -  **Phrygian +3** {label}. Also known as *Zonian* {ch:label#zeitler} *VIRian* {ch:label#dozenal} *Kalian* {ch:label#zeitler} 

`100100101011` {=ch:100100101011 .ch:Set ch:value}=`2347` {ch:decimal ^^xsd:integer} -  **Palimic** {label}. Also known as *VISian* {ch:label#dozenal} *Thothimic* {ch:label#zeitler} 

`110100101011` {=ch:110100101011 .ch:Set ch:value}=`3371` {ch:decimal ^^xsd:integer} -  **Phrygian +** {label}. Also known as *Bylian* {ch:label#zeitler} *VITian* {ch:label#dozenal} *Aeolylian* {ch:label#zeitler} 

`101100101011` {=ch:101100101011 .ch:Set ch:value}=`2859` {ch:decimal ^^xsd:integer} -  **Phrygian +2** {label}. Also known as *Stynian* {ch:label#zeitler} *VIVian* {ch:label#dozenal} *Phrycrian* {ch:label#zeitler} 

`111100101011` {=ch:111100101011 .ch:Set ch:value}=`3883` {ch:decimal ^^xsd:integer} -  **Katocryllic** {label}. Also known as *VIWian* {ch:label#dozenal} *Kyryllic* {ch:label#zeitler} 

`100010101011` {=ch:100010101011 .ch:Set ch:value}=`2219` {ch:decimal ^^xsd:integer} -  **Katanimic** {label}. Also known as *VIXian* {ch:label#dozenal} *Phrydimic* {ch:label#zeitler} 

`110010101011` {=ch:110010101011 .ch:Set ch:value}=`3243` {ch:decimal ^^xsd:integer} -  **Enigmatic** {label}. Also known as *Enigmatic Ascending* {ch:label#western} *Verdi's Scala Enigmatica Ascending* {ch:label#composer} *Vishvambhari* {ch:label#carnatic} *Ionathian* {ch:label#zeitler} *VIYian* {ch:label#dozenal} *Staptian* {ch:label#zeitler} 

`101010101011` {=ch:101010101011 .ch:Set ch:value}=`2731` {ch:decimal ^^xsd:integer} -  **Lydian +6** {label}. Also known as *Leading Whole Tone* {ch:label#western} *Aeolynian* {ch:label#zeitler} *VIZian* {ch:label#dozenal} *Thydian* {ch:label#zeitler} 

`111010101011` {=ch:111010101011 .ch:Set ch:value}=`3755` {ch:decimal ^^xsd:integer} -  **Ionaptyllic** {label}. Also known as *VIBian* {ch:label#dozenal} *Phryryllic* {ch:label#zeitler} 

`100110101011` {=ch:100110101011 .ch:Set ch:value}=`2475` {ch:decimal ^^xsd:integer} -  **Lydian +26** {label}. Also known as *Golian* {ch:label#zeitler} *VICian* {ch:label#dozenal} *Aerylian* {ch:label#zeitler} 

`110110101011` {=ch:110110101011 .ch:Set ch:value}=`3499` {ch:decimal ^^xsd:integer} -  **Magen Abot 1** {label}. Also known as *Magen Abot I* {ch:label#jewish} *Danyllic* {ch:label#zeitler} *VIDian* {ch:label#dozenal} *Lythyllic* {ch:label#zeitler} 

`101110101011` {=ch:101110101011 .ch:Set ch:value}=`2987` {ch:decimal ^^xsd:integer} -  **Aerothyllic** {label}. Also known as *VIFian* {ch:label#dozenal} *Thanyllic* {ch:label#zeitler} 

`111110101011` {=ch:111110101011 .ch:Set ch:value}=`4011` {ch:decimal ^^xsd:integer} -  **Lothygic** {label}. Also known as *VIGian* {ch:label#dozenal} *Styrygic* {ch:label#zeitler} 

`100001101011` {=ch:100001101011 .ch:Set ch:value}=`2155` {ch:decimal ^^xsd:integer} -  **VIHian** {label}.

`110001101011` {=ch:110001101011 .ch:Set ch:value}=`3179` {ch:decimal ^^xsd:integer} -  **Phrygian +3** {label}. Also known as *Zacrian* {ch:label#zeitler} *VIJian* {ch:label#dozenal} *Daptian* {ch:label#zeitler} 

`101001101011` {=ch:101001101011 .ch:Set ch:value}=`2667` {ch:decimal ^^xsd:integer} -  **Lydian +36** {label}. Also known as *Marian* {ch:label#zeitler} *VIKian* {ch:label#dozenal} *Byrian* {ch:label#zeitler} 

`111001101011` {=ch:111001101011 .ch:Set ch:value}=`3691` {ch:decimal ^^xsd:integer} -  **Zyptyllic** {label}. Also known as *UGGian* {ch:label#dozenal} *Badyllic* {ch:label#zeitler} 

`100101101011` {=ch:100101101011 .ch:Set ch:value}=`2411` {ch:decimal ^^xsd:integer} -  **Super Lydian Augmented** {label}. Also known as *Thonian* {ch:label#zeitler} *VOMian* {ch:label#dozenal} *Aeolorian* {ch:label#zeitler} 

`110101101011` {=ch:110101101011 .ch:Set ch:value}=`3435` {ch:decimal ^^xsd:integer} -  **Prokofiev** {label}. Also known as *Mugham Segah* {ch:label#azerbaijan} *Quartal Octamode 9th Rotation* {ch:label#western} *Epiphyllic* {ch:label#zeitler} *VONian* {ch:label#dozenal} 

`101101101011` {=ch:101101101011 .ch:Set ch:value}=`2923` {ch:decimal ^^xsd:integer} -  **Gathyllic** {label}. Also known as *VOPian* {ch:label#dozenal} *Baryllic* {ch:label#zeitler} 

`111101101011` {=ch:111101101011 .ch:Set ch:value}=`3947` {ch:decimal ^^xsd:integer} -  **Lythygic** {label}. Also known as *VOQian* {ch:label#dozenal} *Ryptygic* {ch:label#zeitler} 

`100011101011` {=ch:100011101011 .ch:Set ch:value}=`2283` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2** {label}. Also known as *Thacrian* {ch:label#zeitler} *VORian* {ch:label#dozenal} *Aeolyptian* {ch:label#zeitler} 

`110011101011` {=ch:110011101011 .ch:Set ch:value}=`3307` {ch:decimal ^^xsd:integer} -  **Verdi's Scala Enigmatica** {label}. Also known as *Mugham Saränc* {ch:label#azerbaijan} *Epathyllic* {ch:label#zeitler} *VOSian* {ch:label#dozenal} *Boptyllic* {ch:label#zeitler} 

`101011101011` {=ch:101011101011 .ch:Set ch:value}=`2795` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 6** {label}. Also known as *Sixth Mode Of Limited Transposition* {ch:label#messiaen} *Bebop Altered* {ch:label#jazz} *Roryllic* {ch:label#zeitler} *VOTian* {ch:label#dozenal} *Kaptyllic* {ch:label#zeitler} 

`111011101011` {=ch:111011101011 .ch:Set ch:value}=`3819` {ch:decimal ^^xsd:integer} -  **Kynygic** {label}. Also known as *VOVian* {ch:label#dozenal} *Aeolanygic* {ch:label#zeitler} 

`100111101011` {=ch:100111101011 .ch:Set ch:value}=`2539` {ch:decimal ^^xsd:integer} -  **Bacryllic** {label}. Also known as *VOWian* {ch:label#dozenal} *Thonyllic* {ch:label#zeitler} 

`110111101011` {=ch:110111101011 .ch:Set ch:value}=`3563` {ch:decimal ^^xsd:integer} -  **Garygic** {label}. Also known as *VOXian* {ch:label#dozenal} *Ionoptygic* {ch:label#zeitler} 

`101111101011` {=ch:101111101011 .ch:Set ch:value}=`3051` {ch:decimal ^^xsd:integer} -  **Katarygic** {label}. Also known as *VOYian* {ch:label#dozenal} *Stalygic* {ch:label#zeitler} 

`111111101011` {=ch:111111101011 .ch:Set ch:value}=`4075` {ch:decimal ^^xsd:integer} -  **Ryptyllian** {label}. Also known as *VOZian* {ch:label#dozenal} *Katyllian* {ch:label#zeitler} 

`100000011011` {=ch:100000011011 .ch:Set ch:value}=`2075` {ch:decimal ^^xsd:integer} -  **VOBian** {label}.

`110000011011` {=ch:110000011011 .ch:Set ch:value}=`3099` {ch:decimal ^^xsd:integer} -  **VOCian** {label}.

`101000011011` {=ch:101000011011 .ch:Set ch:value}=`2587` {ch:decimal ^^xsd:integer} -  **VODian** {label}.

`111000011011` {=ch:111000011011 .ch:Set ch:value}=`3611` {ch:decimal ^^xsd:integer} -  **Phrygian +34** {label}. Also known as *VOFian* {ch:label#dozenal} 

`100100011011` {=ch:100100011011 .ch:Set ch:value}=`2331` {ch:decimal ^^xsd:integer} -  **Katathimic** {label}. Also known as *VOGian* {ch:label#dozenal} *Dylimic* {ch:label#zeitler} 

`110100011011` {=ch:110100011011 .ch:Set ch:value}=`3355` {ch:decimal ^^xsd:integer} -  **Phrygian +4** {label}. Also known as *Sudhvidhamagini* {ch:label#carnatic} *Katonian* {ch:label#zeitler} *VUHian* {ch:label#dozenal} *Bagian* {ch:label#zeitler} 

`101100011011` {=ch:101100011011 .ch:Set ch:value}=`2843` {ch:decimal ^^xsd:integer} -  **Melodic +64** {label}. Also known as *Monian* {ch:label#zeitler} *VUJian* {ch:label#dozenal} *Sorian* {ch:label#zeitler} 

`111100011011` {=ch:111100011011 .ch:Set ch:value}=`3867` {ch:decimal ^^xsd:integer} -  **Gyryllic** {label}. Also known as *VUKian* {ch:label#dozenal} *Storyllic* {ch:label#zeitler} 

`100010011011` {=ch:100010011011 .ch:Set ch:value}=`2203` {ch:decimal ^^xsd:integer} -  **Lathimic** {label}. Also known as *VULian* {ch:label#dozenal} *Dorimic* {ch:label#zeitler} 

`110010011011` {=ch:110010011011 .ch:Set ch:value}=`3227` {ch:decimal ^^xsd:integer} -  **Enigmatic 4** {label}. Also known as *Kylian* {ch:label#zeitler} *VUMian* {ch:label#dozenal} *Aeolocrian* {ch:label#zeitler} 

`101010011011` {=ch:101010011011 .ch:Set ch:value}=`2715` {ch:decimal ^^xsd:integer} -  **Ionian +64** {label}. Also known as *Kyptian* {ch:label#zeitler} *VUNian* {ch:label#dozenal} *Kynian* {ch:label#zeitler} 

`111010011011` {=ch:111010011011 .ch:Set ch:value}=`3739` {ch:decimal ^^xsd:integer} -  **Rothyllic** {label}. Also known as *VUPian* {ch:label#dozenal} *Ioninyllic* {ch:label#zeitler} 

`100110011011` {=ch:100110011011 .ch:Set ch:value}=`2459` {ch:decimal ^^xsd:integer} -  **Ionian +264** {label}. Also known as *Katathian* {ch:label#zeitler} *VUQian* {ch:label#dozenal} *Ionocrian* {ch:label#zeitler} 

`110110011011` {=ch:110110011011 .ch:Set ch:value}=`3483` {ch:decimal ^^xsd:integer} -  **Mugham Shüshtär** {label}. Also known as *Mixotharyllic* {ch:label#zeitler} *VURian* {ch:label#dozenal} 

`101110011011` {=ch:101110011011 .ch:Set ch:value}=`2971` {ch:decimal ^^xsd:integer} -  **Sabach** {label}. Also known as *Sambah* {ch:label#greek} *Kyptyllic* {ch:label#zeitler} *VUSian* {ch:label#dozenal} *Aeolynyllic* {ch:label#zeitler} 

`111110011011` {=ch:111110011011 .ch:Set ch:value}=`3995` {ch:decimal ^^xsd:integer} -  **Byptygic** {label}. Also known as *VUTian* {ch:label#dozenal} *Ionygic* {ch:label#zeitler} 

`100001011011` {=ch:100001011011 .ch:Set ch:value}=`2139` {ch:decimal ^^xsd:integer} -  **VUVian** {label}.

`110001011011` {=ch:110001011011 .ch:Set ch:value}=`3163` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 24** {label}. Also known as *Tharian* {ch:label#zeitler} *VUWian* {ch:label#dozenal} *Rogian* {ch:label#zeitler} 

`101001011011` {=ch:101001011011 .ch:Set ch:value}=`2651` {ch:decimal ^^xsd:integer} -  **Ionian +364** {label}. Also known as *Rathian* {ch:label#zeitler} *VUXian* {ch:label#dozenal} *Panian* {ch:label#zeitler} 

`111001011011` {=ch:111001011011 .ch:Set ch:value}=`3675` {ch:decimal ^^xsd:integer} -  **Banyllic** {label}. Also known as *VUYian* {ch:label#dozenal} *Monyllic* {ch:label#zeitler} 

`100101011011` {=ch:100101011011 .ch:Set ch:value}=`2395` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 4** {label}. Also known as *Phrolian* {ch:label#zeitler} *VUZian* {ch:label#dozenal} *Zoptian* {ch:label#zeitler} 

`110101011011` {=ch:110101011011 .ch:Set ch:value}=`3419` {ch:decimal ^^xsd:integer} -  **Hamel** {label}. Also known as *Peter Hamel Octatonic* {ch:label#composer} *Spanish Octamode 9th Rotation* {ch:label#western} *Lythyllic* {ch:label#zeitler} *VUBian* {ch:label#dozenal} *Danyllic* {ch:label#zeitler} 

`101101011011` {=ch:101101011011 .ch:Set ch:value}=`2907` {ch:decimal ^^xsd:integer} -  **Bebop Harmonic Minor** {label}. Also known as *Gregorian Nr.4* {ch:label#western} *Farahfaza* {ch:label#arabic} *Raga Suha* {ch:label#carnatic} *Raga Suha Kanada* {ch:label#carnatic} *Gregorian Number 4* {ch:label#gregorian_numbered} *Utility Minor* {ch:label#unknown} *Katodyllic* {ch:label#zeitler} *WABian* {ch:label#dozenal} *Mogyllic* {ch:label#zeitler} 

`111101011011` {=ch:111101011011 .ch:Set ch:value}=`3931` {ch:decimal ^^xsd:integer} -  **Zyphygic** {label}. Also known as *WACian* {ch:label#dozenal} *Aerygic* {ch:label#zeitler} 

`100011011011` {=ch:100011011011 .ch:Set ch:value}=`2267` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 24** {label}. Also known as *Stygian* {ch:label#zeitler} *WADian* {ch:label#dozenal} *Padian* {ch:label#zeitler} 

`110011011011` {=ch:110011011011 .ch:Set ch:value}=`3291` {ch:decimal ^^xsd:integer} -  **Bebop Phrygian Dominant** {label}. Also known as *Altered Bebop* {ch:label#jazz} *Ponyllic* {ch:label#zeitler} *WAFian* {ch:label#dozenal} *Kodyllic* {ch:label#zeitler} 

`101011011011` {=ch:101011011011 .ch:Set ch:value}=`2779` {ch:decimal ^^xsd:integer} -  **Stogyllic** {label}. Also known as *WAGian* {ch:label#dozenal} *Garyllic* {ch:label#zeitler} 

`111011011011` {=ch:111011011011 .ch:Set ch:value}=`3803` {ch:decimal ^^xsd:integer} -  **Epolygic** {label}. Also known as *WAHian* {ch:label#dozenal} *Epidygic* {ch:label#zeitler} 

`100111011011` {=ch:100111011011 .ch:Set ch:value}=`2523` {ch:decimal ^^xsd:integer} -  **Dydyllic** {label}. Also known as *WAJian* {ch:label#dozenal} *Rygyllic* {ch:label#zeitler} 

`110111011011` {=ch:110111011011 .ch:Set ch:value}=`3547` {ch:decimal ^^xsd:integer} -  **Moorish Phrygian** {label}. Also known as *Phrygian/Double Harmonic Major Mixed* {ch:label#western_mixed} *Katodygic* {ch:label#zeitler} *WAKian* {ch:label#dozenal} *Sadygic* {ch:label#zeitler} 

`101111011011` {=ch:101111011011 .ch:Set ch:value}=`3035` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode 1st Rotation** {label}. Also known as *Epocrygic* {ch:label#zeitler} *WALian* {ch:label#dozenal} *Gocrygic* {ch:label#zeitler} 

`111111011011` {=ch:111111011011 .ch:Set ch:value}=`4059` {ch:decimal ^^xsd:integer} -  **Raga Sindhi-Bhairavi** {label}. Also known as *Boptyllian* {ch:label#zeitler} *WAMian* {ch:label#dozenal} *Zolyllian* {ch:label#zeitler} 

`100000111011` {=ch:100000111011 .ch:Set ch:value}=`2107` {ch:decimal ^^xsd:integer} -  **WANian** {label}.

`110000111011` {=ch:110000111011 .ch:Set ch:value}=`3131` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 234** {label}. Also known as *WAPian* {ch:label#dozenal} 

`101000111011` {=ch:101000111011 .ch:Set ch:value}=`2619` {ch:decimal ^^xsd:integer} -  **Ionian +634** {label}. Also known as *Zocrian* {ch:label#zeitler} *WAQian* {ch:label#dozenal} *Ionyrian* {ch:label#zeitler} 

`111000111011` {=ch:111000111011 .ch:Set ch:value}=`3643` {ch:decimal ^^xsd:integer} -  **Ronyllic** {label}. Also known as *SHOian* {ch:label#dozenal} *Kydyllic* {ch:label#zeitler} 

`100100111011` {=ch:100100111011 .ch:Set ch:value}=`2363` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 34** {label}. Also known as *Stalian* {ch:label#zeitler} *WASian* {ch:label#dozenal} *Kataptian* {ch:label#zeitler} 

`110100111011` {=ch:110100111011 .ch:Set ch:value}=`3387` {ch:decimal ^^xsd:integer} -  **Neveseri** {label}. Also known as *Drómos Nevéseri* {ch:label#greek} *Dycryllic* {ch:label#zeitler} *WATian* {ch:label#dozenal} *Aeryptyllic* {ch:label#zeitler} 

`101100111011` {=ch:101100111011 .ch:Set ch:value}=`2875` {ch:decimal ^^xsd:integer} -  **Thadyllic** {label}. Also known as *WAVian* {ch:label#dozenal} *Ganyllic* {ch:label#zeitler} 

`111100111011` {=ch:111100111011 .ch:Set ch:value}=`3899` {ch:decimal ^^xsd:integer} -  **Aeroptygic** {label}. Also known as *WEWian* {ch:label#dozenal} *Katorygic* {ch:label#zeitler} 

`100010111011` {=ch:100010111011 .ch:Set ch:value}=`2235` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 234** {label}. Also known as *Katogian* {ch:label#zeitler} *WEXian* {ch:label#dozenal} *Bathian* {ch:label#zeitler} 

`110010111011` {=ch:110010111011 .ch:Set ch:value}=`3259` {ch:decimal ^^xsd:integer} -  **Aeoryllic** {label}. Also known as *WEYian* {ch:label#dozenal} *Loptyllic* {ch:label#zeitler} 

`101010111011` {=ch:101010111011 .ch:Set ch:value}=`2747` {ch:decimal ^^xsd:integer} -  **Racryllic** {label}. Also known as *WEZian* {ch:label#dozenal} *Stythyllic* {ch:label#zeitler} 

`111010111011` {=ch:111010111011 .ch:Set ch:value}=`3771` {ch:decimal ^^xsd:integer} -  **Aeolonygic** {label}. Also known as *WEBian* {ch:label#dozenal} *Stophygic* {ch:label#zeitler} 

`100110111011` {=ch:100110111011 .ch:Set ch:value}=`2491` {ch:decimal ^^xsd:integer} -  **Thyptyllic** {label}. Also known as *WECian* {ch:label#dozenal} *Layllic* {ch:label#zeitler} 

`110110111011` {=ch:110110111011 .ch:Set ch:value}=`3515` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode 9th Rotation** {label}. Also known as *Sadygic* {ch:label#zeitler} *WEDian* {ch:label#dozenal} *Katodygic* {ch:label#zeitler} 

`101110111011` {=ch:101110111011 .ch:Set ch:value}=`3003` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 3** {label}. Also known as *Messiaen 3rd Mode Inversed* {ch:label#messiaen} *Third Mode Of Limited Transposition* {ch:label#messiaen} *Tcherepnin Mode II* {ch:label#western} *Tcherepnin Mode 2* {ch:label#western} *Tcherepnin Nonatonic Mode 2* {ch:label#composer} *Phronygic* {ch:label#zeitler} *WEFian* {ch:label#dozenal} *Zydygic* {ch:label#zeitler} 

`111110111011` {=ch:111110111011 .ch:Set ch:value}=`4027` {ch:decimal ^^xsd:integer} -  **Sagyllian** {label}. Also known as *WEGian* {ch:label#dozenal} *Ragyllian* {ch:label#zeitler} 

`100001111011` {=ch:100001111011 .ch:Set ch:value}=`2171` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 342** {label}. Also known as *WEHian* {ch:label#dozenal} 

`110001111011` {=ch:110001111011 .ch:Set ch:value}=`3195` {ch:decimal ^^xsd:integer} -  **Pylyllic** {label}. Also known as *WEJian* {ch:label#dozenal} *Raryllic* {ch:label#zeitler} 

`101001111011` {=ch:101001111011 .ch:Set ch:value}=`2683` {ch:decimal ^^xsd:integer} -  **Thycryllic** {label}. Also known as *WEKian* {ch:label#dozenal} *Thodyllic* {ch:label#zeitler} 

`111001111011` {=ch:111001111011 .ch:Set ch:value}=`3707` {ch:decimal ^^xsd:integer} -  **Aerathygic** {label}. Also known as *WELian* {ch:label#dozenal} *Rynygic* {ch:label#zeitler} 

`100101111011` {=ch:100101111011 .ch:Set ch:value}=`2427` {ch:decimal ^^xsd:integer} -  **Pothyllic** {label}. Also known as *WEMian* {ch:label#dozenal} *Katoryllic* {ch:label#zeitler} 

`110101111011` {=ch:110101111011 .ch:Set ch:value}=`3451` {ch:decimal ^^xsd:integer} -  **Ionoptygic** {label}. Also known as *WENian* {ch:label#dozenal} *Garygic* {ch:label#zeitler} 

`101101111011` {=ch:101101111011 .ch:Set ch:value}=`2939` {ch:decimal ^^xsd:integer} -  **Aeolorygic** {label}. Also known as *WEPian* {ch:label#dozenal} *Goptygic* {ch:label#zeitler} 

`111101111011` {=ch:111101111011 .ch:Set ch:value}=`3963` {ch:decimal ^^xsd:integer} -  **Epityllian** {label}. Also known as *WEQian* {ch:label#dozenal} *Aeoryllian* {ch:label#zeitler} 

`100011111011` {=ch:100011111011 .ch:Set ch:value}=`2299` {ch:decimal ^^xsd:integer} -  **Aeoladyllic** {label}. Also known as *WIRian* {ch:label#dozenal} *Phraptyllic* {ch:label#zeitler} 

`110011111011` {=ch:110011111011 .ch:Set ch:value}=`3323` {ch:decimal ^^xsd:integer} -  **Dyrygic** {label}. Also known as *WISian* {ch:label#dozenal} *Phrygygic* {ch:label#zeitler} 

`101011111011` {=ch:101011111011 .ch:Set ch:value}=`2811` {ch:decimal ^^xsd:integer} -  **Kaptygic** {label}. Also known as *WITian* {ch:label#dozenal} *Barygic* {ch:label#zeitler} 

`111011111011` {=ch:111011111011 .ch:Set ch:value}=`3835` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 7 Rotation 1** {label}. Also known as *Symmetrical Decatonic* {ch:label#western} *Mogyllian* {ch:label#zeitler} *WIVian* {ch:label#dozenal} *Katodyllian* {ch:label#zeitler} 

`100111111011` {=ch:100111111011 .ch:Set ch:value}=`2555` {ch:decimal ^^xsd:integer} -  **Loptygic** {label}. Also known as *WIWian* {ch:label#dozenal} *Bythygic* {ch:label#zeitler} 

`110111111011` {=ch:110111111011 .ch:Set ch:value}=`3579` {ch:decimal ^^xsd:integer} -  **Zyphyllian** {label}. Also known as *WIXian* {ch:label#dozenal} 

`101111111011` {=ch:101111111011 .ch:Set ch:value}=`3067` {ch:decimal ^^xsd:integer} -  **Epocryllian** {label}. Also known as *WIYian* {ch:label#dozenal} *Goptyllian* {ch:label#zeitler} 

`111111111011` {=ch:111111111011 .ch:Set ch:value}=`4091` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 3** {label}. Also known as *Chromatic Undecamode 9th Rotation* {ch:label#western} *Zylatic* {ch:label#zeitler} *RAMian* {ch:label#dozenal} *Thydatic* {ch:label#zeitler} 

`100000000111` {=ch:100000000111 .ch:Set ch:value}=`2055` {ch:decimal ^^xsd:integer} -  **Tetratonic Chromatic Descending** {label}. Also known as *WIBian* {ch:label#dozenal} 

`110000000111` {=ch:110000000111 .ch:Set ch:value}=`3079` {ch:decimal ^^xsd:integer} -  **Pentatonic Chromatic 4** {label}. Also known as *WICian* {ch:label#dozenal} 

`101000000111` {=ch:101000000111 .ch:Set ch:value}=`2567` {ch:decimal ^^xsd:integer} -  **WIDian** {label}.

`111000000111` {=ch:111000000111 .ch:Set ch:value}=`3591` {ch:decimal ^^xsd:integer} -  **WIFian** {label}.

`100100000111` {=ch:100100000111 .ch:Set ch:value}=`2311` {ch:decimal ^^xsd:integer} -  **WIGian** {label}.

`110100000111` {=ch:110100000111 .ch:Set ch:value}=`3335` {ch:decimal ^^xsd:integer} -  **WIHian** {label}.

`101100000111` {=ch:101100000111 .ch:Set ch:value}=`2823` {ch:decimal ^^xsd:integer} -  **WIJian** {label}.

`111100000111` {=ch:111100000111 .ch:Set ch:value}=`3847` {ch:decimal ^^xsd:integer} -  **Heptatonic Chromatic 4** {label}. Also known as *Chromatic Heptamode 4th Rotation* {ch:label#western} *Phrygian +534* {ch:label#bedwell} *WIKian* {ch:label#dozenal} 

`100010000111` {=ch:100010000111 .ch:Set ch:value}=`2183` {ch:decimal ^^xsd:integer} -  **WILian** {label}.

`110010000111` {=ch:110010000111 .ch:Set ch:value}=`3207` {ch:decimal ^^xsd:integer} -  **WOMian** {label}.

`101010000111` {=ch:101010000111 .ch:Set ch:value}=`2695` {ch:decimal ^^xsd:integer} -  **OLKian** {label}.

`111010000111` {=ch:111010000111 .ch:Set ch:value}=`3719` {ch:decimal ^^xsd:integer} -  **Alt 7653** {label}. Also known as *WOPian* {ch:label#dozenal} 

`100110000111` {=ch:100110000111 .ch:Set ch:value}=`2439` {ch:decimal ^^xsd:integer} -  **WOQian** {label}.

`110110000111` {=ch:110110000111 .ch:Set ch:value}=`3463` {ch:decimal ^^xsd:integer} -  **Alt 765** {label}. Also known as *WORian* {ch:label#dozenal} 

`101110000111` {=ch:101110000111 .ch:Set ch:value}=`2951` {ch:decimal ^^xsd:integer} -  **Melodic 465** {label}. Also known as *WOSian* {ch:label#dozenal} 

`111110000111` {=ch:111110000111 .ch:Set ch:value}=`3975` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 4** {label}. Also known as *Chromatic Octamode 5th Rotation* {ch:label#western} *WOTian* {ch:label#dozenal} 

`100001000111` {=ch:100001000111 .ch:Set ch:value}=`2119` {ch:decimal ^^xsd:integer} -  **WOVian** {label}.

`110001000111` {=ch:110001000111 .ch:Set ch:value}=`3143` {ch:decimal ^^xsd:integer} -  **Thanimic** {label}. Also known as *WOWian* {ch:label#dozenal} *Polimic* {ch:label#zeitler} 

`101001000111` {=ch:101001000111 .ch:Set ch:value}=`2631` {ch:decimal ^^xsd:integer} -  **Gylimic** {label}. Also known as *WOXian* {ch:label#dozenal} *Macrimic* {ch:label#zeitler} 

`111001000111` {=ch:111001000111 .ch:Set ch:value}=`3655` {ch:decimal ^^xsd:integer} -  **Ionian 2635** {label}. Also known as *Aerocrian* {ch:label#zeitler} *WOYian* {ch:label#dozenal} *Mathian* {ch:label#zeitler} 

`100101000111` {=ch:100101000111 .ch:Set ch:value}=`2375` {ch:decimal ^^xsd:integer} -  **Podimic** {label}. Also known as *WOZian* {ch:label#dozenal} *Aeolaptimic* {ch:label#zeitler} 

`110101000111` {=ch:110101000111 .ch:Set ch:value}=`3399` {ch:decimal ^^xsd:integer} -  **Neapoitan Major 65** {label}. Also known as *Kalian* {ch:label#zeitler} *WOBian* {ch:label#dozenal} *Zonian* {ch:label#zeitler} 

`101101000111` {=ch:101101000111 .ch:Set ch:value}=`2887` {ch:decimal ^^xsd:integer} -  **Melodic 65** {label}. Also known as *Boptian* {ch:label#zeitler} *WOCian* {ch:label#dozenal} *Gaptian* {ch:label#zeitler} 

`111101000111` {=ch:111101000111 .ch:Set ch:value}=`3911` {ch:decimal ^^xsd:integer} -  **Gydyllic** {label}. Also known as *WODian* {ch:label#dozenal} *Katyryllic* {ch:label#zeitler} 

`100011000111` {=ch:100011000111 .ch:Set ch:value}=`2247` {ch:decimal ^^xsd:integer} -  **Daptimic** {label}. Also known as *WOFian* {ch:label#dozenal} *Aeolimic* {ch:label#zeitler} 

`110011000111` {=ch:110011000111 .ch:Set ch:value}=`3271` {ch:decimal ^^xsd:integer} -  **Ionian 265** {label}. Also known as *Katygian* {ch:label#zeitler} *WOGian* {ch:label#dozenal} *Kolian* {ch:label#zeitler} 

`101011000111` {=ch:101011000111 .ch:Set ch:value}=`2759` {ch:decimal ^^xsd:integer} -  **Ionian 65** {label}. Also known as *Raga Rageshri* {ch:label#carnatic} *Kygian* {ch:label#zeitler} *WUHian* {ch:label#dozenal} *Aeraphian* {ch:label#zeitler} 

`111011000111` {=ch:111011000111 .ch:Set ch:value}=`3783` {ch:decimal ^^xsd:integer} -  **Paptyllic** {label}. Also known as *WUJian* {ch:label#dozenal} *Phrygyllic* {ch:label#zeitler} 

`100111000111` {=ch:100111000111 .ch:Set ch:value}=`2503` {ch:decimal ^^xsd:integer} -  **Ionian 265** {label}. Also known as *Thocrian* {ch:label#zeitler} *WUKian* {ch:label#dozenal} *Stonian* {ch:label#zeitler} 

`110111000111` {=ch:110111000111 .ch:Set ch:value}=`3527` {ch:decimal ^^xsd:integer} -  **Kydyllic** {label}. Also known as *WULian* {ch:label#dozenal} *Ronyllic* {ch:label#zeitler} 

`101111000111` {=ch:101111000111 .ch:Set ch:value}=`3015` {ch:decimal ^^xsd:integer} -  **Zycryllic** {label}. Also known as *WUMian* {ch:label#dozenal} *Laptyllic* {ch:label#zeitler} 

`111111000111` {=ch:111111000111 .ch:Set ch:value}=`4039` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 4** {label}. Also known as *Chromatic Nonamode 6th Rotation* {ch:label#western} *Eporygic* {ch:label#zeitler} *SHUian* {ch:label#dozenal} *Ionogygic* {ch:label#zeitler} 

`100000100111` {=ch:100000100111 .ch:Set ch:value}=`2087` {ch:decimal ^^xsd:integer} -  **WUPian** {label}.

`110000100111` {=ch:110000100111 .ch:Set ch:value}=`3111` {ch:decimal ^^xsd:integer} -  **WUQian** {label}.

`101000100111` {=ch:101000100111 .ch:Set ch:value}=`2599` {ch:decimal ^^xsd:integer} -  **Sathimic** {label}. Also known as *WURian* {ch:label#dozenal} *Malimic* {ch:label#zeitler} 

`111000100111` {=ch:111000100111 .ch:Set ch:value}=`3623` {ch:decimal ^^xsd:integer} -  **Phrygian +53** {label}. Also known as *Mathian* {ch:label#zeitler} *WUSian* {ch:label#dozenal} *Aerocrian* {ch:label#zeitler} 

`100100100111` {=ch:100100100111 .ch:Set ch:value}=`2343` {ch:decimal ^^xsd:integer} -  **Epynimic** {label}. Also known as *WUTian* {ch:label#dozenal} *Tharimic* {ch:label#zeitler} 

`110100100111` {=ch:110100100111 .ch:Set ch:value}=`3367` {ch:decimal ^^xsd:integer} -  **Phrygian +5** {label}. Also known as *Polian* {ch:label#zeitler} *WUVian* {ch:label#dozenal} *Moptian* {ch:label#zeitler} 

`101100100111` {=ch:101100100111 .ch:Set ch:value}=`2855` {ch:decimal ^^xsd:integer} -  **Melodic 465** {label}. Also known as *Mixodorian* {ch:label#zeitler} *WUWian* {ch:label#dozenal} *Epocrian* {ch:label#zeitler} 

`111100100111` {=ch:111100100111 .ch:Set ch:value}=`3879` {ch:decimal ^^xsd:integer} -  **Sonyllic** {label}. Also known as *WUXian* {ch:label#dozenal} *Pathyllic* {ch:label#zeitler} 

`100010100111` {=ch:100010100111 .ch:Set ch:value}=`2215` {ch:decimal ^^xsd:integer} -  **Stalimic** {label}. Also known as *WUYian* {ch:label#dozenal} *Ranimic* {ch:label#zeitler} 

`110010100111` {=ch:110010100111 .ch:Set ch:value}=`3239` {ch:decimal ^^xsd:integer} -  **Lydian 265** {label}. Also known as *Kaptian* {ch:label#zeitler} *WUZian* {ch:label#dozenal} *Epythian* {ch:label#zeitler} 

`101010100111` {=ch:101010100111 .ch:Set ch:value}=`2727` {ch:decimal ^^xsd:integer} -  **Lydian 65** {label}. Also known as *Mothian* {ch:label#zeitler} *WUBian* {ch:label#dozenal} *Pylian* {ch:label#zeitler} 

`111010100111` {=ch:111010100111 .ch:Set ch:value}=`3751` {ch:decimal ^^xsd:integer} -  **Aeonyllic** {label}. Also known as *XABian* {ch:label#dozenal} *Aerathyllic* {ch:label#zeitler} 

`100110100111` {=ch:100110100111 .ch:Set ch:value}=`2471` {ch:decimal ^^xsd:integer} -  **Lydian 265** {label}. Also known as *Ranian* {ch:label#zeitler} *XACian* {ch:label#dozenal} *Eparian* {ch:label#zeitler} 

`110110100111` {=ch:110110100111 .ch:Set ch:value}=`3495` {ch:decimal ^^xsd:integer} -  **Monyllic** {label}. Also known as *XADian* {ch:label#dozenal} *Banyllic* {ch:label#zeitler} 

`101110100111` {=ch:101110100111 .ch:Set ch:value}=`2983` {ch:decimal ^^xsd:integer} -  **Katylyllic** {label}. Also known as *XAFian* {ch:label#dozenal} *Zythyllic* {ch:label#zeitler} 

`111110100111` {=ch:111110100111 .ch:Set ch:value}=`4007` {ch:decimal ^^xsd:integer} -  **Rycrygic** {label}. Also known as *XAGian* {ch:label#dozenal} *Doptygic* {ch:label#zeitler} 

`100001100111` {=ch:100001100111 .ch:Set ch:value}=`2151` {ch:decimal ^^xsd:integer} -  **XAHian** {label}.

`110001100111` {=ch:110001100111 .ch:Set ch:value}=`3175` {ch:decimal ^^xsd:integer} -  **Phrygian +35** {label}. Also known as *Dycrian* {ch:label#zeitler} *XAJian* {ch:label#dozenal} *Eponian* {ch:label#zeitler} 

`101001100111` {=ch:101001100111 .ch:Set ch:value}=`2663` {ch:decimal ^^xsd:integer} -  **Lydian 365** {label}. Also known as *Kodian* {ch:label#zeitler} *XAKian* {ch:label#dozenal} *Lalian* {ch:label#zeitler} 

`111001100111` {=ch:111001100111 .ch:Set ch:value}=`3687` {ch:decimal ^^xsd:integer} -  **Zonyllic** {label}. Also known as *XELian* {ch:label#dozenal} 

`100101100111` {=ch:100101100111 .ch:Set ch:value}=`2407` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 5** {label}. Also known as *Katocrian* {ch:label#zeitler} *XEMian* {ch:label#dozenal} *Zylian* {ch:label#zeitler} 

`110101100111` {=ch:110101100111 .ch:Set ch:value}=`3431` {ch:decimal ^^xsd:integer} -  **Badyllic** {label}. Also known as *XENian* {ch:label#dozenal} *Zyptyllic* {ch:label#zeitler} 

`101101100111` {=ch:101101100111 .ch:Set ch:value}=`2919` {ch:decimal ^^xsd:integer} -  **Epaptyllic** {label}. Also known as *XEPian* {ch:label#dozenal} *Molyllic* {ch:label#zeitler} 

`111101100111` {=ch:111101100111 .ch:Set ch:value}=`3943` {ch:decimal ^^xsd:integer} -  **Kodygic** {label}. Also known as *XEQian* {ch:label#dozenal} *Zynygic* {ch:label#zeitler} 

`100011100111` {=ch:100011100111 .ch:Set ch:value}=`2279` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 25** {label}. Also known as *Ionarian* {ch:label#zeitler} *XERian* {ch:label#dozenal} *Dyrian* {ch:label#zeitler} 

`110011100111` {=ch:110011100111 .ch:Set ch:value}=`3303` {ch:decimal ^^xsd:integer} -  **Aeolylyllic** {label}. Also known as *XESian* {ch:label#dozenal} *Soptyllic* {ch:label#zeitler} 

`101011100111` {=ch:101011100111 .ch:Set ch:value}=`2791` {ch:decimal ^^xsd:integer} -  **Bagyllic** {label}. Also known as *XETian* {ch:label#dozenal} *Ionyptyllic* {ch:label#zeitler} 

`111011100111` {=ch:111011100111 .ch:Set ch:value}=`3815` {ch:decimal ^^xsd:integer} -  **Katalygic** {label}. Also known as *XIVian* {ch:label#dozenal} *Mylygic* {ch:label#zeitler} 

`100111100111` {=ch:100111100111 .ch:Set ch:value}=`2535` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 4 Rotation 2** {label}. Also known as *Tcherepnin Octatonic Mode 4* {ch:label#composer} *Sydyllic* {ch:label#zeitler} *XIWian* {ch:label#dozenal} *Zygyllic* {ch:label#zeitler} 

`110111100111` {=ch:110111100111 .ch:Set ch:value}=`3559` {ch:decimal ^^xsd:integer} -  **Rynygic** {label}. Also known as *XIXian* {ch:label#dozenal} *Aerathygic* {ch:label#zeitler} 

`101111100111` {=ch:101111100111 .ch:Set ch:value}=`3047` {ch:decimal ^^xsd:integer} -  **Locrygic** {label}. Also known as *XIYian* {ch:label#dozenal} *Panygic* {ch:label#zeitler} 

`111111100111` {=ch:111111100111 .ch:Set ch:value}=`4071` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 4** {label}. Also known as *Chromatic Decamode 7th Rotation* {ch:label#western} *Dycryllian* {ch:label#zeitler} *XIZian* {ch:label#dozenal} *Rygyllian* {ch:label#zeitler} 

`100000010111` {=ch:100000010111 .ch:Set ch:value}=`2071` {ch:decimal ^^xsd:integer} -  **XIBian** {label}.

`110000010111` {=ch:110000010111 .ch:Set ch:value}=`3095` {ch:decimal ^^xsd:integer} -  **XICian** {label}.

`101000010111` {=ch:101000010111 .ch:Set ch:value}=`2583` {ch:decimal ^^xsd:integer} -  **XIDian** {label}.

`111000010111` {=ch:111000010111 .ch:Set ch:value}=`3607` {ch:decimal ^^xsd:integer} -  **Phrygian+345** {label}. Also known as *XOFian* {ch:label#dozenal} 

`100100010111` {=ch:100100010111 .ch:Set ch:value}=`2327` {ch:decimal ^^xsd:integer} -  **Phragimic** {label}. Also known as *XOGian* {ch:label#dozenal} *Epalimic* {ch:label#zeitler} 

`110100010111` {=ch:110100010111 .ch:Set ch:value}=`3351` {ch:decimal ^^xsd:integer} -  **Phrygian +45** {label}. Also known as *Myptian* {ch:label#zeitler} *XOHian* {ch:label#dozenal} *Karian* {ch:label#zeitler} 

`101100010111` {=ch:101100010111 .ch:Set ch:value}=`2839` {ch:decimal ^^xsd:integer} -  **Melodic 645** {label}. Also known as *Kyrian* {ch:label#zeitler} *XOJian* {ch:label#dozenal} *Lyptian* {ch:label#zeitler} 

`111100010111` {=ch:111100010111 .ch:Set ch:value}=`3863` {ch:decimal ^^xsd:integer} -  **Tholyllic** {label}. Also known as *XOKian* {ch:label#dozenal} *Eparyllic* {ch:label#zeitler} 

`100010010111` {=ch:100010010111 .ch:Set ch:value}=`2199` {ch:decimal ^^xsd:integer} -  **Starimic** {label}. Also known as *XOLian* {ch:label#dozenal} *Dyptimic* {ch:label#zeitler} 

`110010010111` {=ch:110010010111 .ch:Set ch:value}=`3223` {ch:decimal ^^xsd:integer} -  **Phrygian +345** {label}. Also known as *Aeryrian* {ch:label#zeitler} *XOMian* {ch:label#dozenal} *Thyphian* {ch:label#zeitler} 

`101010010111` {=ch:101010010111 .ch:Set ch:value}=`2711` {ch:decimal ^^xsd:integer} -  **Ionian 645** {label}. Also known as *Gycrian* {ch:label#zeitler} *XONian* {ch:label#dozenal} *Stolian* {ch:label#zeitler} 

`111010010111` {=ch:111010010111 .ch:Set ch:value}=`3735` {ch:decimal ^^xsd:integer} -  **Ionagyllic** {label}. Also known as *XUPian* {ch:label#dozenal} 

`100110010111` {=ch:100110010111 .ch:Set ch:value}=`2455` {ch:decimal ^^xsd:integer} -  **Ionian 2645** {label}. Also known as *Phrocrian* {ch:label#zeitler} *XUQian* {ch:label#dozenal} *Bothian* {ch:label#zeitler} 

`110110010111` {=ch:110110010111 .ch:Set ch:value}=`3479` {ch:decimal ^^xsd:integer} -  **Ioninyllic** {label}. Also known as *XURian* {ch:label#dozenal} *Rothyllic* {ch:label#zeitler} 

`101110010111` {=ch:101110010111 .ch:Set ch:value}=`2967` {ch:decimal ^^xsd:integer} -  **Zydyllic** {label}. Also known as *XUSian* {ch:label#dozenal} *Madyllic* {ch:label#zeitler} 

`111110010111` {=ch:111110010111 .ch:Set ch:value}=`3991` {ch:decimal ^^xsd:integer} -  **Thadygic** {label}. Also known as *XUTian* {ch:label#dozenal} *Badygic* {ch:label#zeitler} 

`100001010111` {=ch:100001010111 .ch:Set ch:value}=`2135` {ch:decimal ^^xsd:integer} -  **XUVian** {label}.

`110001010111` {=ch:110001010111 .ch:Set ch:value}=`3159` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 245** {label}. Also known as *Myrian* {ch:label#zeitler} *XUWian* {ch:label#dozenal} *Stocrian* {ch:label#zeitler} 

`101001010111` {=ch:101001010111 .ch:Set ch:value}=`2647` {ch:decimal ^^xsd:integer} -  **Raga Sorati** {label}. Also known as *Ionian 3645* {ch:label#bedwell} *Sur Malhar* {ch:label#unknown} *Zothian* {ch:label#zeitler} *XUXian* {ch:label#dozenal} *Dadian* {ch:label#zeitler} 

`111001010111` {=ch:111001010111 .ch:Set ch:value}=`3671` {ch:decimal ^^xsd:integer} -  **Aerathyllic** {label}. Also known as *YABian* {ch:label#dozenal} *Aeonyllic* {ch:label#zeitler} 

`100101010111` {=ch:100101010111 .ch:Set ch:value}=`2391` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 45** {label}. Also known as *Phraptian* {ch:label#zeitler} *YACian* {ch:label#dozenal} *Molian* {ch:label#zeitler} 

`110101010111` {=ch:110101010111 .ch:Set ch:value}=`3415` {ch:decimal ^^xsd:integer} -  **Phryryllic** {label}. Also known as *YADian* {ch:label#dozenal} *Ionaptyllic* {ch:label#zeitler} 

`101101010111` {=ch:101101010111 .ch:Set ch:value}=`2903` {ch:decimal ^^xsd:integer} -  **Raga Mian Ki Malhar** {label}. Also known as *Dorian Bebop Alternate* {ch:label#jazz} *Bahar* {ch:label#unknown} *Sindhura* {ch:label#unknown} *Goptyllic* {ch:label#zeitler} *YAFian* {ch:label#dozenal} *Gothyllic* {ch:label#zeitler} 

`111101010111` {=ch:111101010111 .ch:Set ch:value}=`3927` {ch:decimal ^^xsd:integer} -  **Darygic** {label}. Also known as *YAGian* {ch:label#dozenal} *Monygic* {ch:label#zeitler} 

`100011010111` {=ch:100011010111 .ch:Set ch:value}=`2263` {ch:decimal ^^xsd:integer} -  **Raga Madhuri** {label}. Also known as *Superlydian Augmented 245* {ch:label#bedwell} *Ionythian* {ch:label#zeitler} *YAHian* {ch:label#dozenal} *Lycrian* {ch:label#zeitler} 

`110011010111` {=ch:110011010111 .ch:Set ch:value}=`3287` {ch:decimal ^^xsd:integer} -  **Modyllic** {label}. Also known as *YAJian* {ch:label#dozenal} *Phrathyllic* {ch:label#zeitler} 

`101011010111` {=ch:101011010111 .ch:Set ch:value}=`2775` {ch:decimal ^^xsd:integer} -  **Dominant Bebop** {label}. Also known as *Bebop Dominant* {ch:label#jazz} *Gregorian Nr.6* {ch:label#western} *Quartal Octamode 8th Rotation* {ch:label#western} *Mixionian* {ch:label#western_mixed} *Major/Mixolydian Mixed* {ch:label#western_mixed} *Ionian/Mixolydian Mixed* {ch:label#western_mixed} *Genus Diatonicum* {ch:label#greek} *Raga Khamaj* {ch:label#carnatic} *Desh Malhar* {ch:label#unknown} *Devagandhari* {ch:label#unknown} *Bihagara* {ch:label#unknown} *Rast* {ch:label#unknown} *Alhaiya Bilaval* {ch:label#hindustani} *Gregorian Number 6* {ch:label#gregorian_numbered} *Chinese Eight-Tone* {ch:label#exoticisms} *Aerycryllic* {ch:label#zeitler} *YAKian* {ch:label#dozenal} *Godyllic* {ch:label#zeitler} 

`111011010111` {=ch:111011010111 .ch:Set ch:value}=`3799` {ch:decimal ^^xsd:integer} -  **Chromatic Bebop** {label}. Also known as *Bacrygic* {ch:label#zeitler} *YALian* {ch:label#dozenal} *Aeralygic* {ch:label#zeitler} 

`100111010111` {=ch:100111010111 .ch:Set ch:value}=`2519` {ch:decimal ^^xsd:integer} -  **Aeracryllic** {label}. Also known as *YAMian* {ch:label#dozenal} *Dathyllic* {ch:label#zeitler} 

`110111010111` {=ch:110111010111 .ch:Set ch:value}=`3543` {ch:decimal ^^xsd:integer} -  **Stophygic** {label}. Also known as *YANian* {ch:label#dozenal} *Aeolonygic* {ch:label#zeitler} 

`101111010111` {=ch:101111010111 .ch:Set ch:value}=`3031` {ch:decimal ^^xsd:integer} -  **Raga Malgunji** {label}. Also known as *Ramdasi Malhar* {ch:label#unknown} *Major/Dorian Mixed* {ch:label#western_mixed} *Blues Enneatonic* {ch:label#jazz} *Sorygic* {ch:label#zeitler} *YAPian* {ch:label#dozenal} *Epithygic* {ch:label#zeitler} 

`111111010111` {=ch:111111010111 .ch:Set ch:value}=`4055` {ch:decimal ^^xsd:integer} -  **Loptyllian** {label}. Also known as *YAQian* {ch:label#dozenal} *Dagyllian* {ch:label#zeitler} 

`100000110111` {=ch:100000110111 .ch:Set ch:value}=`2103` {ch:decimal ^^xsd:integer} -  **YARian** {label}.

`110000110111` {=ch:110000110111 .ch:Set ch:value}=`3127` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2345** {label}. Also known as *YASian* {ch:label#dozenal} 

`101000110111` {=ch:101000110111 .ch:Set ch:value}=`2615` {ch:decimal ^^xsd:integer} -  **Ionian 6345** {label}. Also known as *Gyphian* {ch:label#zeitler} *YATian* {ch:label#dozenal} *Thoptian* {ch:label#zeitler} 

`111000110111` {=ch:111000110111 .ch:Set ch:value}=`3639` {ch:decimal ^^xsd:integer} -  **Phrygyllic** {label}. Also known as *YAVian* {ch:label#dozenal} *Paptyllic* {ch:label#zeitler} 

`100100110111` {=ch:100100110111 .ch:Set ch:value}=`2359` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 345** {label}. Also known as *Epagian* {ch:label#zeitler} *YEWian* {ch:label#dozenal} *Gadian* {ch:label#zeitler} 

`110100110111` {=ch:110100110111 .ch:Set ch:value}=`3383` {ch:decimal ^^xsd:integer} -  **Kagyllic** {label}. Also known as *YEXian* {ch:label#dozenal} *Daptyllic* {ch:label#zeitler} 

`101100110111` {=ch:101100110111 .ch:Set ch:value}=`2871` {ch:decimal ^^xsd:integer} -  **Eporyllic** {label}. Also known as *YEYian* {ch:label#dozenal} *Stanyllic* {ch:label#zeitler} 

`111100110111` {=ch:111100110111 .ch:Set ch:value}=`3895` {ch:decimal ^^xsd:integer} -  **Stodygic** {label}. Also known as *YEZian* {ch:label#dozenal} *Eparygic* {ch:label#zeitler} 

`100010110111` {=ch:100010110111 .ch:Set ch:value}=`2231` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2345** {label}. Also known as *Aeopian* {ch:label#zeitler} *YEBian* {ch:label#dozenal} *Macrian* {ch:label#zeitler} 

`110010110111` {=ch:110010110111 .ch:Set ch:value}=`3255` {ch:decimal ^^xsd:integer} -  **Epothyllic** {label}. Also known as *YECian* {ch:label#dozenal} *Daryllic* {ch:label#zeitler} 

`101010110111` {=ch:101010110111 .ch:Set ch:value}=`2743` {ch:decimal ^^xsd:integer} -  **Bebop Lydian Dominant** {label}. Also known as *Spanish Octamode 8th Rotation* {ch:label#western} *Rocryllic* {ch:label#zeitler} *YEDian* {ch:label#dozenal} *Staptyllic* {ch:label#zeitler} 

`111010110111` {=ch:111010110111 .ch:Set ch:value}=`3767` {ch:decimal ^^xsd:integer} -  **Aeralygic** {label}. Also known as *YEFian* {ch:label#dozenal} *Bacrygic* {ch:label#zeitler} 

`100110110111` {=ch:100110110111 .ch:Set ch:value}=`2487` {ch:decimal ^^xsd:integer} -  **Maptyllic** {label}. Also known as *YEGian* {ch:label#dozenal} *Phroptyllic* {ch:label#zeitler} 

`110110110111` {=ch:110110110111 .ch:Set ch:value}=`3511` {ch:decimal ^^xsd:integer} -  **Epidygic** {label}. Also known as *YEHian* {ch:label#dozenal} *Epolygic* {ch:label#zeitler} 

`101110110111` {=ch:101110110111 .ch:Set ch:value}=`2999` {ch:decimal ^^xsd:integer} -  **Moptygic** {label}. Also known as *YEJian* {ch:label#dozenal} *Zyrygic* {ch:label#zeitler} 

`111110110111` {=ch:111110110111 .ch:Set ch:value}=`4023` {ch:decimal ^^xsd:integer} -  **Bagyllian** {label}. Also known as *YEKian* {ch:label#dozenal} *Styptyllian* {ch:label#zeitler} 

`100001110111` {=ch:100001110111 .ch:Set ch:value}=`2167` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 3452** {label}. Also known as *YELian* {ch:label#dozenal} 

`110001110111` {=ch:110001110111 .ch:Set ch:value}=`3191` {ch:decimal ^^xsd:integer} -  **Epogyllic** {label}. Also known as *YEMian* {ch:label#dozenal} *Bynyllic* {ch:label#zeitler} 

`101001110111` {=ch:101001110111 .ch:Set ch:value}=`2679` {ch:decimal ^^xsd:integer} -  **Aeologyllic** {label}. Also known as *YENian* {ch:label#dozenal} *Rathyllic* {ch:label#zeitler} 

`111001110111` {=ch:111001110111 .ch:Set ch:value}=`3703` {ch:decimal ^^xsd:integer} -  **Mylygic** {label}. Also known as *YEPian* {ch:label#dozenal} *Katalygic* {ch:label#zeitler} 

`100101110111` {=ch:100101110111 .ch:Set ch:value}=`2423` {ch:decimal ^^xsd:integer} -  **Zoryllic** {label}. Also known as *YEQian* {ch:label#dozenal} *Thorcryllic* {ch:label#zeitler} 

`110101110111` {=ch:110101110111 .ch:Set ch:value}=`3447` {ch:decimal ^^xsd:integer} -  **Aeolanygic** {label}. Also known as *YIRian* {ch:label#dozenal} *Kynygic* {ch:label#zeitler} 

`101101110111` {=ch:101101110111 .ch:Set ch:value}=`2935` {ch:decimal ^^xsd:integer} -  **Diminishing Nonamode 8th Rotation** {label}. Also known as *Epyrygic* {ch:label#zeitler} *YISian* {ch:label#dozenal} *Modygic* {ch:label#zeitler} 

`111101110111` {=ch:111101110111 .ch:Set ch:value}=`3959` {ch:decimal ^^xsd:integer} -  **Epinyllian** {label}. Also known as *YITian* {ch:label#dozenal} *Katagyllian* {ch:label#zeitler} 

`100011110111` {=ch:100011110111 .ch:Set ch:value}=`2295` {ch:decimal ^^xsd:integer} -  **Pynyllic** {label}. Also known as *YIVian* {ch:label#dozenal} *Kogyllic* {ch:label#zeitler} 

`110011110111` {=ch:110011110111 .ch:Set ch:value}=`3319` {ch:decimal ^^xsd:integer} -  **Dorygic** {label}. Also known as *YIWian* {ch:label#dozenal} *Tholygic* {ch:label#zeitler} 

`101011110111` {=ch:101011110111 .ch:Set ch:value}=`2807` {ch:decimal ^^xsd:integer} -  **Taishikichô** {label}. Also known as *Ryo* {ch:label#japanese} *Raga Chayanat* {ch:label#carnatic} *Lydian/Mixolydian Mixed* {ch:label#western_mixed} *Aerycrygic* {ch:label#zeitler} *YIXian* {ch:label#dozenal} *Zylygic* {ch:label#zeitler} 

`111011110111` {=ch:111011110111 .ch:Set ch:value}=`3831` {ch:decimal ^^xsd:integer} -  **Ionyllian** {label}. Also known as *YIYian* {ch:label#dozenal} 

`100111110111` {=ch:100111110111 .ch:Set ch:value}=`2551` {ch:decimal ^^xsd:integer} -  **Dycrygic** {label}. Also known as *YIZian* {ch:label#dozenal} *Zoptygic* {ch:label#zeitler} 

`110111110111` {=ch:110111110111 .ch:Set ch:value}=`3575` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 7 Rotation 2** {label}. Also known as *Messiaen Mode 7 Inverse* {ch:label#messiaen} *Katodyllian* {ch:label#zeitler} *YIBian* {ch:label#dozenal} *Mogyllian* {ch:label#zeitler} 

`101111110111` {=ch:101111110111 .ch:Set ch:value}=`3063` {ch:decimal ^^xsd:integer} -  **Minor Pentatonic With Leading Tones** {label}. Also known as *Garyllian* {ch:label#zeitler} *YICian* {ch:label#dozenal} *Solyllian* {ch:label#zeitler} 

`111111110111` {=ch:111111110111 .ch:Set ch:value}=`4087` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 4** {label}. Also known as *Chromatic Undecamode 8th Rotation* {ch:label#western} *Mixolatic* {ch:label#zeitler} *COWian* {ch:label#dozenal} *Aeolatic* {ch:label#zeitler} 

`100000001111` {=ch:100000001111 .ch:Set ch:value}=`2063` {ch:decimal ^^xsd:integer} -  **Pentatonic Chromatic Descending** {label}. Also known as *YIFian* {ch:label#dozenal} 

`110000001111` {=ch:110000001111 .ch:Set ch:value}=`3087` {ch:decimal ^^xsd:integer} -  **Hexatonic Chromatic 5** {label}. Also known as *YIGian* {ch:label#dozenal} 

`101000001111` {=ch:101000001111 .ch:Set ch:value}=`2575` {ch:decimal ^^xsd:integer} -  **YIHian** {label}.

`111000001111` {=ch:111000001111 .ch:Set ch:value}=`3599` {ch:decimal ^^xsd:integer} -  **Heptatonic Chromatic 5** {label}. Also known as *Chromatic Heptamode 3rd Rotation* {ch:label#western} *Phrygian +534* {ch:label#bedwell} *YIJian* {ch:label#dozenal} 

`100100001111` {=ch:100100001111 .ch:Set ch:value}=`2319` {ch:decimal ^^xsd:integer} -  **YIKian** {label}.

`110100001111` {=ch:110100001111 .ch:Set ch:value}=`3343` {ch:decimal ^^xsd:integer} -  **Phrygian +54** {label}. Also known as *YILian* {ch:label#dozenal} 

`101100001111` {=ch:101100001111 .ch:Set ch:value}=`2831` {ch:decimal ^^xsd:integer} -  **Melodic 654** {label}. Also known as *YOMian* {ch:label#dozenal} 

`111100001111` {=ch:111100001111 .ch:Set ch:value}=`3855` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 5** {label}. Also known as *Chromatic Octamode 4th Rotation* {ch:label#western} *YONian* {ch:label#dozenal} 

`100010001111` {=ch:100010001111 .ch:Set ch:value}=`2191` {ch:decimal ^^xsd:integer} -  **Ponimic** {label}. Also known as *YOPian* {ch:label#dozenal} *Thydimic* {ch:label#zeitler} 

`110010001111` {=ch:110010001111 .ch:Set ch:value}=`3215` {ch:decimal ^^xsd:integer} -  **Ionian 2654** {label}. Also known as *Aeolarian* {ch:label#zeitler} *YOQian* {ch:label#dozenal} *Katydian* {ch:label#zeitler} 

`101010001111` {=ch:101010001111 .ch:Set ch:value}=`2703` {ch:decimal ^^xsd:integer} -  **Ionian 654** {label}. Also known as *Phroptian* {ch:label#zeitler} *YORian* {ch:label#dozenal} *Galian* {ch:label#zeitler} 

`111010001111` {=ch:111010001111 .ch:Set ch:value}=`3727` {ch:decimal ^^xsd:integer} -  **Eparyllic** {label}. Also known as *YOSian* {ch:label#dozenal} *Tholyllic* {ch:label#zeitler} 

`100110001111` {=ch:100110001111 .ch:Set ch:value}=`2447` {ch:decimal ^^xsd:integer} -  **Ionian 2654** {label}. Also known as *Starian* {ch:label#zeitler} *YOTian* {ch:label#dozenal} *Thagian* {ch:label#zeitler} 

`110110001111` {=ch:110110001111 .ch:Set ch:value}=`3471` {ch:decimal ^^xsd:integer} -  **Storyllic** {label}. Also known as *YOVian* {ch:label#dozenal} *Gyryllic* {ch:label#zeitler} 

`101110001111` {=ch:101110001111 .ch:Set ch:value}=`2959` {ch:decimal ^^xsd:integer} -  **Bygyllic** {label}. Also known as *YOWian* {ch:label#dozenal} *Dygyllic* {ch:label#zeitler} 

`111110001111` {=ch:111110001111 .ch:Set ch:value}=`3983` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 5** {label}. Also known as *Chromatic Nonamode 5th Rotation* {ch:label#western} *Aerynygic* {ch:label#zeitler} *YOXian* {ch:label#dozenal} *Thyptygic* {ch:label#zeitler} 

`100001001111` {=ch:100001001111 .ch:Set ch:value}=`2127` {ch:decimal ^^xsd:integer} -  **YOYian** {label}.

`110001001111` {=ch:110001001111 .ch:Set ch:value}=`3151` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 254** {label}. Also known as *Aeryptian* {ch:label#zeitler} *YOZian* {ch:label#dozenal} *Pacrian* {ch:label#zeitler} 

`101001001111` {=ch:101001001111 .ch:Set ch:value}=`2639` {ch:decimal ^^xsd:integer} -  **Ionian 3654** {label}. Also known as *Thanian* {ch:label#zeitler} *YOBian* {ch:label#dozenal} *Dothian* {ch:label#zeitler} 

`111001001111` {=ch:111001001111 .ch:Set ch:value}=`3663` {ch:decimal ^^xsd:integer} -  **Pathyllic** {label}. Also known as *YOCian* {ch:label#dozenal} *Sonyllic* {ch:label#zeitler} 

`100101001111` {=ch:100101001111 .ch:Set ch:value}=`2383` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 54** {label}. Also known as *Morian* {ch:label#zeitler} *YODian* {ch:label#dozenal} *Katorian* {ch:label#zeitler} 

`110101001111` {=ch:110101001111 .ch:Set ch:value}=`3407` {ch:decimal ^^xsd:integer} -  **Kyryllic** {label}. Also known as *YOFian* {ch:label#dozenal} *Katocryllic* {ch:label#zeitler} 

`101101001111` {=ch:101101001111 .ch:Set ch:value}=`2895` {ch:decimal ^^xsd:integer} -  **Styryllic** {label}. Also known as *YOGian* {ch:label#dozenal} *Aeragyllic* {ch:label#zeitler} 

`111101001111` {=ch:111101001111 .ch:Set ch:value}=`3919` {ch:decimal ^^xsd:integer} -  **Phrathygic** {label}. Also known as *YUHian* {ch:label#dozenal} *Lynygic* {ch:label#zeitler} 

`100011001111` {=ch:100011001111 .ch:Set ch:value}=`2255` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 254** {label}. Also known as *Parian* {ch:label#zeitler} *YUJian* {ch:label#dozenal} *Dylian* {ch:label#zeitler} 

`110011001111` {=ch:110011001111 .ch:Set ch:value}=`3279` {ch:decimal ^^xsd:integer} -  **Ryryllic** {label}. Also known as *YUKian* {ch:label#dozenal} *Pythyllic* {ch:label#zeitler} 

`101011001111` {=ch:101011001111 .ch:Set ch:value}=`2767` {ch:decimal ^^xsd:integer} -  **Phrocryllic** {label}. Also known as *YULian* {ch:label#dozenal} *Katydyllic* {ch:label#zeitler} 

`111011001111` {=ch:111011001111 .ch:Set ch:value}=`3791` {ch:decimal ^^xsd:integer} -  **Eparygic** {label}. Also known as *YUMian* {ch:label#dozenal} *Stodygic* {ch:label#zeitler} 

`100111001111` {=ch:100111001111 .ch:Set ch:value}=`2511` {ch:decimal ^^xsd:integer} -  **Locryllic** {label}. Also known as *YUNian* {ch:label#dozenal} *Epyryllic* {ch:label#zeitler} 

`110111001111` {=ch:110111001111 .ch:Set ch:value}=`3535` {ch:decimal ^^xsd:integer} -  **Katorygic** {label}. Also known as *YUPian* {ch:label#dozenal} *Aeroptygic* {ch:label#zeitler} 

`101111001111` {=ch:101111001111 .ch:Set ch:value}=`3023` {ch:decimal ^^xsd:integer} -  **Bycrygic** {label}. Also known as *YUQian* {ch:label#dozenal} *Aeracrygic* {ch:label#zeitler} 

`111111001111` {=ch:111111001111 .ch:Set ch:value}=`4047` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 5** {label}. Also known as *Chromatic Decamode 6th Rotation* {ch:label#western} *Aeogyllian* {ch:label#zeitler} *YURian* {ch:label#dozenal} *Thogyllian* {ch:label#zeitler} 

`100000101111` {=ch:100000101111 .ch:Set ch:value}=`2095` {ch:decimal ^^xsd:integer} -  **YUSian** {label}.

`110000101111` {=ch:110000101111 .ch:Set ch:value}=`3119` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2354** {label}. Also known as *YUTian* {ch:label#dozenal} 

`101000101111` {=ch:101000101111 .ch:Set ch:value}=`2607` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2354** {label}. Also known as *Rydian* {ch:label#zeitler} *YUVian* {ch:label#dozenal} *Aerolian* {ch:label#zeitler} 

`111000101111` {=ch:111000101111 .ch:Set ch:value}=`3631` {ch:decimal ^^xsd:integer} -  **Katyryllic** {label}. Also known as *YUWian* {ch:label#dozenal} *Gydyllic* {ch:label#zeitler} 

`100100101111` {=ch:100100101111 .ch:Set ch:value}=`2351` {ch:decimal ^^xsd:integer} -  **Bonian** {label}. Also known as *YUXian* {ch:label#dozenal} *Gynian* {ch:label#zeitler} 

`110100101111` {=ch:110100101111 .ch:Set ch:value}=`3375` {ch:decimal ^^xsd:integer} -  **Gogyllic** {label}. Also known as *YUYian* {ch:label#dozenal} *Kygyllic* {ch:label#zeitler} 

`101100101111` {=ch:101100101111 .ch:Set ch:value}=`2863` {ch:decimal ^^xsd:integer} -  **Epaphyllic** {label}. Also known as *YUZian* {ch:label#dozenal} *Aerogyllic* {ch:label#zeitler} 

`111100101111` {=ch:111100101111 .ch:Set ch:value}=`3887` {ch:decimal ^^xsd:integer} -  **Lynygic** {label}. Also known as *YUBian* {ch:label#dozenal} *Phrathygic* {ch:label#zeitler} 

`100010101111` {=ch:100010101111 .ch:Set ch:value}=`2223` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2354** {label}. Also known as *Pythian* {ch:label#zeitler} *ZABian* {ch:label#dozenal} *Konian* {ch:label#zeitler} 

`110010101111` {=ch:110010101111 .ch:Set ch:value}=`3247` {ch:decimal ^^xsd:integer} -  **Stoptyllic** {label}. Also known as *ZACian* {ch:label#dozenal} *Aeolonyllic* {ch:label#zeitler} 

`101010101111` {=ch:101010101111 .ch:Set ch:value}=`2735` {ch:decimal ^^xsd:integer} -  **Thyryllic** {label}. Also known as *ZADian* {ch:label#dozenal} *Gynyllic* {ch:label#zeitler} 

`111010101111` {=ch:111010101111 .ch:Set ch:value}=`3759` {ch:decimal ^^xsd:integer} -  **Monygic** {label}. Also known as *ZAFian* {ch:label#dozenal} *Darygic* {ch:label#zeitler} 

`100110101111` {=ch:100110101111 .ch:Set ch:value}=`2479` {ch:decimal ^^xsd:integer} -  **Aeolothyllic** {label}. Also known as *ZAGian* {ch:label#dozenal} *Rycryllic* {ch:label#zeitler} 

`110110101111` {=ch:110110101111 .ch:Set ch:value}=`3503` {ch:decimal ^^xsd:integer} -  **Aerygic** {label}. Also known as *ZAHian* {ch:label#dozenal} *Zyphygic* {ch:label#zeitler} 

`101110101111` {=ch:101110101111 .ch:Set ch:value}=`2991` {ch:decimal ^^xsd:integer} -  **Ionidygic** {label}. Also known as *ZAJian* {ch:label#dozenal} *Zanygic* {ch:label#zeitler} 

`111110101111` {=ch:111110101111 .ch:Set ch:value}=`4015` {ch:decimal ^^xsd:integer} -  **Kataphyllian** {label}. Also known as *ZAKian* {ch:label#dozenal} *Phradyllian* {ch:label#zeitler} 

`100001101111` {=ch:100001101111 .ch:Set ch:value}=`2159` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 3524** {label}. Also known as *ZALian* {ch:label#dozenal} 

`110001101111` {=ch:110001101111 .ch:Set ch:value}=`3183` {ch:decimal ^^xsd:integer} -  **Dogyllic** {label}. Also known as *ZAMian* {ch:label#dozenal} *Mixonyllic* {ch:label#zeitler} 

`101001101111` {=ch:101001101111 .ch:Set ch:value}=`2671` {ch:decimal ^^xsd:integer} -  **Stathyllic** {label}. Also known as *ZANian* {ch:label#dozenal} *Lylyllic* {ch:label#zeitler} 

`111001101111` {=ch:111001101111 .ch:Set ch:value}=`3695` {ch:decimal ^^xsd:integer} -  **Zynygic** {label}. Also known as *ZAPian* {ch:label#dozenal} *Kodygic* {ch:label#zeitler} 

`100101101111` {=ch:100101101111 .ch:Set ch:value}=`2415` {ch:decimal ^^xsd:integer} -  **Lydyllic** {label}. Also known as *ZAQian* {ch:label#dozenal} *Lothyllic* {ch:label#zeitler} 

`110101101111` {=ch:110101101111 .ch:Set ch:value}=`3439` {ch:decimal ^^xsd:integer} -  **Ryptygic** {label}. Also known as *GIRian* {ch:label#dozenal} *Lythygic* {ch:label#zeitler} 

`101101101111` {=ch:101101101111 .ch:Set ch:value}=`2927` {ch:decimal ^^xsd:integer} -  **Koptygic** {label}. Also known as *ZASian* {ch:label#dozenal} *Rodygic* {ch:label#zeitler} 

`111101101111` {=ch:111101101111 .ch:Set ch:value}=`3951` {ch:decimal ^^xsd:integer} -  **Mathyllian** {label}. Also known as *ZATian* {ch:label#dozenal} 

`100011101111` {=ch:100011101111 .ch:Set ch:value}=`2287` {ch:decimal ^^xsd:integer} -  **Thagyllic** {label}. Also known as *ZAVian* {ch:label#dozenal} *Lodyllic* {ch:label#zeitler} 

`110011101111` {=ch:110011101111 .ch:Set ch:value}=`3311` {ch:decimal ^^xsd:integer} -  **Galygic** {label}. Also known as *ZEWian* {ch:label#dozenal} *Mixodygic* {ch:label#zeitler} 

`101011101111` {=ch:101011101111 .ch:Set ch:value}=`2799` {ch:decimal ^^xsd:integer} -  **Porygic** {label}. Also known as *ZEXian* {ch:label#dozenal} *Epilygic* {ch:label#zeitler} 

`111011101111` {=ch:111011101111 .ch:Set ch:value}=`3823` {ch:decimal ^^xsd:integer} -  **Katagyllian** {label}. Also known as *ZEYian* {ch:label#dozenal} *Epinyllian* {ch:label#zeitler} 

`100111101111` {=ch:100111101111 .ch:Set ch:value}=`2543` {ch:decimal ^^xsd:integer} -  **Mixolydygic** {label}. Also known as *ZEZian* {ch:label#dozenal} *Dydygic* {ch:label#zeitler} 

`110111101111` {=ch:110111101111 .ch:Set ch:value}=`3567` {ch:decimal ^^xsd:integer} -  **Aeoryllian** {label}. Also known as *ZEBian* {ch:label#dozenal} *Epityllian* {ch:label#zeitler} 

`101111101111` {=ch:101111101111 .ch:Set ch:value}=`3055` {ch:decimal ^^xsd:integer} -  **Messiaen Mode 7 Rotation 3** {label}. Also known as *Messiaen 7th Mode Inversed* {ch:label#messiaen} *Thydyllian* {ch:label#zeitler} *ZECian* {ch:label#dozenal} *Lyryllian* {ch:label#zeitler} 

`111111101111` {=ch:111111101111 .ch:Set ch:value}=`4079` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 5** {label}. Also known as *Chromatic Undecamode 7th Rotation* {ch:label#western} *Soratic* {ch:label#zeitler} *CATian* {ch:label#dozenal} *Ionatic* {ch:label#zeitler} 

`100000011111` {=ch:100000011111 .ch:Set ch:value}=`2079` {ch:decimal ^^xsd:integer} -  **Hexatonic Chromatic Descending** {label}. Also known as *ZEFian* {ch:label#dozenal} 

`110000011111` {=ch:110000011111 .ch:Set ch:value}=`3103` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2534** {label}. Also known as *Chromatic Heptamode 2nd Rotation* {ch:label#western} *ZEGian* {ch:label#dozenal} 

`101000011111` {=ch:101000011111 .ch:Set ch:value}=`2591` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2534** {label}. Also known as *ZEHian* {ch:label#dozenal} 

`111000011111` {=ch:111000011111 .ch:Set ch:value}=`3615` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 6** {label}. Also known as *Chromatic Octamode 3rd Rotation* {ch:label#western} *ZEJian* {ch:label#dozenal} 

`100100011111` {=ch:100100011111 .ch:Set ch:value}=`2335` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 534** {label}. Also known as *Kythian* {ch:label#zeitler} *ZEKian* {ch:label#dozenal} *Epydian* {ch:label#zeitler} 

`110100011111` {=ch:110100011111 .ch:Set ch:value}=`3359` {ch:decimal ^^xsd:integer} -  **Dynyllic** {label}. Also known as *ZELian* {ch:label#dozenal} *Bonyllic* {ch:label#zeitler} 

`101100011111` {=ch:101100011111 .ch:Set ch:value}=`2847` {ch:decimal ^^xsd:integer} -  **Phrycryllic** {label}. Also known as *ZEMian* {ch:label#dozenal} *Phracryllic* {ch:label#zeitler} 

`111100011111` {=ch:111100011111 .ch:Set ch:value}=`3871` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 6** {label}. Also known as *Chromatic Nonamode 4th Rotation* {ch:label#western} *Thyptygic* {ch:label#zeitler} *ZENian* {ch:label#dozenal} *Aerynygic* {ch:label#zeitler} 

`100010011111` {=ch:100010011111 .ch:Set ch:value}=`2207` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 2534** {label}. Also known as *Thadian* {ch:label#zeitler} *ZEPian* {ch:label#dozenal} *Mygian* {ch:label#zeitler} 

`110010011111` {=ch:110010011111 .ch:Set ch:value}=`3231` {ch:decimal ^^xsd:integer} -  **Loryllic** {label}. Also known as *ZEQian* {ch:label#dozenal} *Kataptyllic* {ch:label#zeitler} 

`101010011111` {=ch:101010011111 .ch:Set ch:value}=`2719` {ch:decimal ^^xsd:integer} -  **Sythyllic** {label}. Also known as *KODian* {ch:label#dozenal} *Zocryllic* {ch:label#zeitler} 

`111010011111` {=ch:111010011111 .ch:Set ch:value}=`3743` {ch:decimal ^^xsd:integer} -  **Badygic** {label}. Also known as *ZISian* {ch:label#dozenal} *Thadygic* {ch:label#zeitler} 

`100110011111` {=ch:100110011111 .ch:Set ch:value}=`2463` {ch:decimal ^^xsd:integer} -  **Ioniptyllic** {label}. Also known as *ZITian* {ch:label#dozenal} *Ionathyllic* {ch:label#zeitler} 

`110110011111` {=ch:110110011111 .ch:Set ch:value}=`3487` {ch:decimal ^^xsd:integer} -  **Ionygic** {label}. Also known as *ZIVian* {ch:label#dozenal} *Byptygic* {ch:label#zeitler} 

`101110011111` {=ch:101110011111 .ch:Set ch:value}=`2975` {ch:decimal ^^xsd:integer} -  **Dogygic** {label}. Also known as *ZIWian* {ch:label#dozenal} *Gaptygic* {ch:label#zeitler} 

`111110011111` {=ch:111110011111 .ch:Set ch:value}=`3999` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 6** {label}. Also known as *Chromatic Decamode 5th Rotation* {ch:label#western} *Dydyllian* {ch:label#zeitler} *ZIXian* {ch:label#dozenal} 

`100001011111` {=ch:100001011111 .ch:Set ch:value}=`2143` {ch:decimal ^^xsd:integer} -  **Superlydian Augmented 5234** {label}. Also known as *ZIYian* {ch:label#dozenal} 

`110001011111` {=ch:110001011111 .ch:Set ch:value}=`3167` {ch:decimal ^^xsd:integer} -  **Sadyllic** {label}. Also known as *ZIZian* {ch:label#dozenal} *Thynyllic* {ch:label#zeitler} 

`101001011111` {=ch:101001011111 .ch:Set ch:value}=`2655` {ch:decimal ^^xsd:integer} -  **Phradyllic** {label}. Also known as *ZIBian* {ch:label#dozenal} *Thocryllic* {ch:label#zeitler} 

`111001011111` {=ch:111001011111 .ch:Set ch:value}=`3679` {ch:decimal ^^xsd:integer} -  **Doptygic** {label}. Also known as *ZICian* {ch:label#dozenal} *Rycrygic* {ch:label#zeitler} 

`100101011111` {=ch:100101011111 .ch:Set ch:value}=`2399` {ch:decimal ^^xsd:integer} -  **Phranyllic** {label}. Also known as *ZIDian* {ch:label#dozenal} *Zanyllic* {ch:label#zeitler} 

`110101011111` {=ch:110101011111 .ch:Set ch:value}=`3423` {ch:decimal ^^xsd:integer} -  **Styrygic** {label}. Also known as *ZIFian* {ch:label#dozenal} *Lothygic* {ch:label#zeitler} 

`101101011111` {=ch:101101011111 .ch:Set ch:value}=`2911` {ch:decimal ^^xsd:integer} -  **Raga Pilu** {label}. Also known as *Full Minor* {ch:label#western} *Dathygic* {ch:label#zeitler} *ZIGian* {ch:label#dozenal} *Katygic* {ch:label#zeitler} 

`111101011111` {=ch:111101011111 .ch:Set ch:value}=`3935` {ch:decimal ^^xsd:integer} -  **Phradyllian** {label}. Also known as *ZIHian* {ch:label#dozenal} *Kataphyllian* {ch:label#zeitler} 

`100011011111` {=ch:100011011111 .ch:Set ch:value}=`2271` {ch:decimal ^^xsd:integer} -  **Dolyllic** {label}. Also known as *ZIJian* {ch:label#dozenal} *Poptyllic* {ch:label#zeitler} 

`110011011111` {=ch:110011011111 .ch:Set ch:value}=`3295` {ch:decimal ^^xsd:integer} -  **Lonygic** {label}. Also known as *ZIKian* {ch:label#dozenal} *Phroptygic* {ch:label#zeitler} 

`101011011111` {=ch:101011011111 .ch:Set ch:value}=`2783` {ch:decimal ^^xsd:integer} -  **Raga Pahadi** {label}. Also known as *Bagygic* {ch:label#zeitler} *ZILian* {ch:label#dozenal} *Gothygic* {ch:label#zeitler} 

`111011011111` {=ch:111011011111 .ch:Set ch:value}=`3807` {ch:decimal ^^xsd:integer} -  **Styptyllian** {label}. Also known as *ZOMian* {ch:label#dozenal} *Bagyllian* {ch:label#zeitler} 

`100111011111` {=ch:100111011111 .ch:Set ch:value}=`2527` {ch:decimal ^^xsd:integer} -  **Kalygic** {label}. Also known as *ZONian* {ch:label#dozenal} *Phradygic* {ch:label#zeitler} 

`110111011111` {=ch:110111011111 .ch:Set ch:value}=`3551` {ch:decimal ^^xsd:integer} -  **Ragyllian** {label}. Also known as *ZOPian* {ch:label#dozenal} *Sagyllian* {ch:label#zeitler} 

`101111011111` {=ch:101111011111 .ch:Set ch:value}=`3039` {ch:decimal ^^xsd:integer} -  **Major/Minor Mixed** {label}. Also known as *Aerycryllian* {ch:label#zeitler} *ZOQian* {ch:label#dozenal} *Godyllian* {ch:label#zeitler} 

`111111011111` {=ch:111111011111 .ch:Set ch:value}=`4063` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 6** {label}. Also known as *Chromatic Undecamode 6th Rotation* {ch:label#western} *Godatic* {ch:label#zeitler} *BATian* {ch:label#dozenal} *Eptatic* {ch:label#zeitler} 

`100000111111` {=ch:100000111111 .ch:Set ch:value}=`2111` {ch:decimal ^^xsd:integer} -  **Alt-Maximus** {label}. Also known as *Chromatic Heptamode 1stRotation* {ch:label#western} *ZOSian* {ch:label#dozenal} 

`110000111111` {=ch:110000111111 .ch:Set ch:value}=`3135` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic 7** {label}. Also known as *Chromatic Octamode 2nd Rotation* {ch:label#western} *ZOTian* {ch:label#dozenal} 

`101000111111` {=ch:101000111111 .ch:Set ch:value}=`2623` {ch:decimal ^^xsd:integer} -  **Ionyllic** {label}. Also known as *ZOVian* {ch:label#dozenal} *Aerylyllic* {ch:label#zeitler} 

`111000111111` {=ch:111000111111 .ch:Set ch:value}=`3647` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 7** {label}. Also known as *Chromatic Nonamode 3rd Rotation* {ch:label#western} *Ionogygic* {ch:label#zeitler} *ZOWian* {ch:label#dozenal} *Eporygic* {ch:label#zeitler} 

`100100111111` {=ch:100100111111 .ch:Set ch:value}=`2367` {ch:decimal ^^xsd:integer} -  **Zaryllic** {label}. Also known as *ZOXian* {ch:label#dozenal} *Laryllic* {ch:label#zeitler} 

`110100111111` {=ch:110100111111 .ch:Set ch:value}=`3391` {ch:decimal ^^xsd:integer} -  **Phrocrygic** {label}. Also known as *ZOYian* {ch:label#dozenal} *Aeolynygic* {ch:label#zeitler} 

`101100111111` {=ch:101100111111 .ch:Set ch:value}=`2879` {ch:decimal ^^xsd:integer} -  **Gyptygic** {label}. Also known as *ZOZian* {ch:label#dozenal} *Stadygic* {ch:label#zeitler} 

`111100111111` {=ch:111100111111 .ch:Set ch:value}=`3903` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 7** {label}. Also known as *Chromatic Decamode 4th Rotation* {ch:label#western} *Thogyllian* {ch:label#zeitler} *ZOBian* {ch:label#dozenal} *Aeogyllian* {ch:label#zeitler} 

`100010111111` {=ch:100010111111 .ch:Set ch:value}=`2239` {ch:decimal ^^xsd:integer} -  **Stycryllic** {label}. Also known as *ZOCian* {ch:label#dozenal} *Dacryllic* {ch:label#zeitler} 

`110010111111` {=ch:110010111111 .ch:Set ch:value}=`3263` {ch:decimal ^^xsd:integer} -  **Ionilygic** {label}. Also known as *ZODian* {ch:label#dozenal} *Pyrygic* {ch:label#zeitler} 

`101010111111` {=ch:101010111111 .ch:Set ch:value}=`2751` {ch:decimal ^^xsd:integer} -  **Kyrygic** {label}. Also known as *ZOFian* {ch:label#dozenal} *Sylygic* {ch:label#zeitler} 

`111010111111` {=ch:111010111111 .ch:Set ch:value}=`3775` {ch:decimal ^^xsd:integer} -  **Dagyllian** {label}. Also known as *ZOGian* {ch:label#dozenal} *Loptyllian* {ch:label#zeitler} 

`100110111111` {=ch:100110111111 .ch:Set ch:value}=`2495` {ch:decimal ^^xsd:integer} -  **Phrygic** {label}. Also known as *ZUHian* {ch:label#dozenal} *Aeolocrygic* {ch:label#zeitler} 

`110110111111` {=ch:110110111111 .ch:Set ch:value}=`3519` {ch:decimal ^^xsd:integer} -  **Zolyllian** {label}. Also known as *ZUJian* {ch:label#dozenal} *Boptyllian* {ch:label#zeitler} 

`101110111111` {=ch:101110111111 .ch:Set ch:value}=`3007` {ch:decimal ^^xsd:integer} -  **Staptyllian** {label}. Also known as *ZUKian* {ch:label#dozenal} *Zyryllian* {ch:label#zeitler} 

`111110111111` {=ch:111110111111 .ch:Set ch:value}=`4031` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 7** {label}. Also known as *Chromatic Undecamode Basic* {ch:label#western} *Chromatic Undecamode 5th Rotation* {ch:label#western} *Eptatic* {ch:label#zeitler} *DOGian* {ch:label#dozenal} *Godatic* {ch:label#zeitler} 

`100001111111` {=ch:100001111111 .ch:Set ch:value}=`2175` {ch:decimal ^^xsd:integer} -  **Octatonic Chromatic Descending** {label}. Also known as *Chromatic Octamode 1st Rotation* {ch:label#western} *APLian* {ch:label#dozenal} 

`110001111111` {=ch:110001111111 .ch:Set ch:value}=`3199` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic 8** {label}. Also known as *Chromatic Nonamode 2nd Rotation* {ch:label#western} *Aeolarygic* {ch:label#zeitler} *ZUNian* {ch:label#dozenal} *Thaptygic* {ch:label#zeitler} 

`101001111111` {=ch:101001111111 .ch:Set ch:value}=`2687` {ch:decimal ^^xsd:integer} -  **Starygic** {label}. Also known as *ZUPian* {ch:label#dozenal} *Thacrygic* {ch:label#zeitler} 

`111001111111` {=ch:111001111111 .ch:Set ch:value}=`3711` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 8** {label}. Also known as *Chromatic Decamode 3rd Rotation* {ch:label#western} *Rygyllian* {ch:label#zeitler} *ZUQian* {ch:label#dozenal} *Dycryllian* {ch:label#zeitler} 

`100101111111` {=ch:100101111111 .ch:Set ch:value}=`2431` {ch:decimal ^^xsd:integer} -  **Sathygic** {label}. Also known as *ZURian* {ch:label#dozenal} *Gythygic* {ch:label#zeitler} 

`110101111111` {=ch:110101111111 .ch:Set ch:value}=`3455` {ch:decimal ^^xsd:integer} -  **Katyllian** {label}. Also known as *ZUSian* {ch:label#dozenal} *Ryptyllian* {ch:label#zeitler} 

`101101111111` {=ch:101101111111 .ch:Set ch:value}=`2943` {ch:decimal ^^xsd:integer} -  **Gothyllian** {label}. Also known as *ZUTian* {ch:label#dozenal} *Dathyllian* {ch:label#zeitler} 

`111101111111` {=ch:111101111111 .ch:Set ch:value}=`3967` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 8** {label}. Also known as *Chromatic Undecamode 4th Rotation* {ch:label#western} *Ionatic* {ch:label#zeitler} *PIGian* {ch:label#dozenal} *Soratic* {ch:label#zeitler} 

`100011111111` {=ch:100011111111 .ch:Set ch:value}=`2303` {ch:decimal ^^xsd:integer} -  **Nonatonic Chromatic Descending** {label}. Also known as *Chromatic Nonamode Ist Rotation* {ch:label#western} *Manygic* {ch:label#zeitler} *ZUWian* {ch:label#dozenal} *Stanygic* {ch:label#zeitler} 

`110011111111` {=ch:110011111111 .ch:Set ch:value}=`3327` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic 9** {label}. Also known as *Chromatic Decamode 2nd Rotation* {ch:label#western} *Bathyllian* {ch:label#zeitler} *ZUXian* {ch:label#dozenal} *Madyllian* {ch:label#zeitler} 

`101011111111` {=ch:101011111111 .ch:Set ch:value}=`2815` {ch:decimal ^^xsd:integer} -  **Sydyllian** {label}. Also known as *ZUYian* {ch:label#dozenal} *Aeradyllian* {ch:label#zeitler} 

`111011111111` {=ch:111011111111 .ch:Set ch:value}=`3839` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 9** {label}. Also known as *Chromatic Undecamode 3rd Rotation* {ch:label#western} *Aeolatic* {ch:label#zeitler} *YAKian* {ch:label#dozenal} *Mixolatic* {ch:label#zeitler} 

`100111111111` {=ch:100111111111 .ch:Set ch:value}=`2559` {ch:decimal ^^xsd:integer} -  **Decatonic Chromatic Descending** {label}. Also known as *Katoryllian* {ch:label#zeitler} *ZUBian* {ch:label#dozenal} *Zogyllian* {ch:label#zeitler} 

`110111111111` {=ch:110111111111 .ch:Set ch:value}=`3583` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 10** {label}. Also known as *Chromatic Undecamode 2nd Rotation* {ch:label#western} *Thydatic* {ch:label#zeitler} *EELian* {ch:label#dozenal} *Zylatic* {ch:label#zeitler} 

`101111111111` {=ch:101111111111 .ch:Set ch:value}=`3071` {ch:decimal ^^xsd:integer} -  **Chromatic Undecamode 11** {label}. Also known as *Chromatic Undecamode 1st Rotation* {ch:label#western} *Aerycratic* {ch:label#zeitler} *FLYian* {ch:label#dozenal} *Solatic* {ch:label#zeitler} 

`111111111111` {=ch:111111111111 .ch:Set ch:value}=`4095` {ch:decimal ^^xsd:integer} -  **Chromatic** {label}. Also known as *Twelve-tone Chromatic* {ch:label#western} *CROMian* {ch:label#dozenal} 