[cc] <https://chromatone.center/>
[mk] <cc:practice/scale/raga/>

# Melakarta Raga System {=mk:Melakarta .prov:Entity label}

At the root ragas are divided in two parts we call a [Category] {+mk:Category .Class !isDefinedBy label} by the choice of the 4th degree of the scale - the Madhyama. Inside each category we have 6 chakras of 6 instances of **Raga** {=mk:Raga .Class label}.

**Categories** {=mk:Categories .sh:NodeShape label} list every [category] {+mk:Category ?sh:targetClass} with a `label` {=#categoryLabel .sh:PropertyShape  ?sh:property sh:name} - exactly [1] {sh:minCount ^^xsd:integer} [label] {+label ?sh:path} value [and] {=mk:Categories} a **member** {=#categoryMember .sh:PropertyShape ?sh:property sh:name} at [member] {+member ?path} that satisfies the **Chakra Shape** {+mk:Chakras ?sh:node}.

**Chakras** {=mk:Chakras .sh:NodeShape label} list every [chakra] {+mk:Chakra ?sh:targetClass} with a **label** {+#chakraLabel .sh:PropertyShape ?sh:property sh:name} - at least [1] {sh:minCount ^^xsd:integer} [label] {+label ?sh:path} value.

The **Shuddha Madhyama** {=mk:shuddha .mk:Category label} uses regular P4 and includes *Indu* {+mk:indu .mk:Chakra ?member label}, *Netra* {+mk:netra .mk:Chakra ?member label}, *Agni* {+mk:agni .mk:Chakra ?member label}, *Veda* {+mk:veda .mk:Chakra ?member label}, *Bana* {+mk:bana .mk:Chakra ?member label}, *Rutu* {+mk:rutu .mk:Chakra ?member label}.

The **Prati Madhyama** {=mk:prati .mk:Category label} uses the sharp madhyama - the TT tritone and includes *Rishi* {+mk:rishi .mk:Chakra ?member label}, *Vasu* {+mk:vasu .mk:Chakra ?member label}, *Brahma* {+mk:brahma .mk:Chakra ?member label}, *Disi* {+mk:disi .mk:Chakra ?member label}, *Rudra* {+mk:rudra .mk:Chakra ?member label}, *Aditya* {+mk:aditya .mk:Chakra ?member label}.

## Ragas {=mk:Ragas .sh:NodeShape label}

We collect [ragas] {+mk:Raga ?sh:targetClass} with a [num] {+#num ?sh:property sh:name}, [title] {+#label ?sh:property sh:name}, [chroma] {+#chroma ?sh:property sh:name}, [asc] {+#ascending ?sh:property sh:name}, [dec] {+#descending ?sh:property sh:name} sequences along with the [category] {+#category ?sh:property sh:name} and [group] {+#chakra ?sh:property sh:name} they belong to.

**Number** {=#num .sh:PropertyShape label} comes from [num] {+mk:num ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} [integer] {+xsd:integer ?sh:datatype} value. **Label** {=#label .sh:PropertyShape label} comes from [label] {+label ?sh:path} - only [1] {sh:minCount sh:maxCount ^^xsd:integer} value. **Chroma** {=#chroma .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chroma] {+mk:chroma ?sh:path}. **Category** {=#category .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [category] {+mk:madhyama ?sh:path}. **Chakra** {=#chakra .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [chakra] {+mk:chakra ?sh:path}. **Ascending** {=#ascending .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [ascending] {+mk:ascending ?sh:path}. **Descending** {=#descending .sh:PropertyShape label} is the single [1] {sh:minCount sh:maxCount ^^xsd:integer} [descending] {+mk:descending ?sh:path}.

Now the complete list of all 72 ragas:

### Indu Chakra

**1** {=mk:1 .mk:Raga mk:num ^^xsd:integer}. **Kanakāṅgi** {label @sa-Latn} ([कनकाङ्गी] {mk:sanskrit @sa}) has chroma `111001011100` {mk:chroma} ([see also] {+cc:chroma/111001011100 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

**2** {=mk:2 .mk:Raga mk:num ^^xsd:integer}. **Ratnāṅgi** {label @sa-Latn} ([रत्नाङ्गी] {mk:sanskrit @sa}) has chroma `111001011010` {mk:chroma} ([see also] {+cc:chroma/111001011010 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

**3** {=mk:3 .mk:Raga mk:num ^^xsd:integer}. **Gānamūrti** {label @sa-Latn} ([गानमूर्ति] {mk:sanskrit @sa}) has chroma `111001011001` {mk:chroma} ([see also] {+cc:chroma/111001011001 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

**4** {=mk:4 .mk:Raga mk:num ^^xsd:integer}. **Vanaspati** {label @sa-Latn} ([वनस्पति] {mk:sanskrit @sa}) has chroma `111001010110` {mk:chroma} ([see also] {+cc:chroma/111001010110 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

**5** {=mk:5 .mk:Raga mk:num ^^xsd:integer}. **Mānavati** {label @sa-Latn} ([मानवती] {mk:sanskrit @sa}) has chroma `111001010101` {mk:chroma} ([see also] {+cc:chroma/111001010101 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

**6** {=mk:6 .mk:Raga mk:num ^^xsd:integer}. **Tānarūpi** {label @sa-Latn} ([तानरूपी] {mk:sanskrit @sa}) has chroma `111001010011` {mk:chroma} ([see also] {+cc:chroma/111001010011 ?seeAlso}) and is read as ascending `S R1 G1 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G1 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Indu Chakra* {+mk:indu ?mk:chakra}.  

### Netra Chakra

**7** {=mk:7 .mk:Raga mk:num ^^xsd:integer}. **Senāvati** {label @sa-Latn} ([सेनावती] {mk:sanskrit @sa}) has chroma `110101011100` {mk:chroma} ([see also] {+cc:chroma/110101011100 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

**8** {=mk:8 .mk:Raga mk:num ^^xsd:integer}. **Hanumatōḍi** {label @sa-Latn} ([हनुमतोडी] {mk:sanskrit @sa}) has chroma `110101011010` {mk:chroma} ([see also] {+cc:chroma/110101011010 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

**9** {=mk:9 .mk:Raga mk:num ^^xsd:integer}. **Dhenukā** {label @sa-Latn} ([धेनुका] {mk:sanskrit @sa}) has chroma `110101011001` {mk:chroma} ([see also] {+cc:chroma/110101011001 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

**10** {=mk:10 .mk:Raga mk:num ^^xsd:integer}. **Nāṭakapriyā** {label @sa-Latn} ([नाटकप्रिया] {mk:sanskrit @sa}) has chroma `110101010110` {mk:chroma} ([see also] {+cc:chroma/110101010110 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

**11** {=mk:11 .mk:Raga mk:num ^^xsd:integer}. **Kokilapriyā** {label @sa-Latn} ([कोकिलप्रिया] {mk:sanskrit @sa}) has chroma `110101010101` {mk:chroma} ([see also] {+cc:chroma/110101010101 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

**12** {=mk:12 .mk:Raga mk:num ^^xsd:integer}. **Rūpavati** {label @sa-Latn} ([रूपवती] {mk:sanskrit @sa}) has chroma `110101010011` {mk:chroma} ([see also] {+cc:chroma/110101010011 ?seeAlso}) and is read as ascending `S R1 G2 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G2 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Netra Chakra* {+mk:netra ?mk:chakra}.  

### Agni Chakra

**13** {=mk:13 .mk:Raga mk:num ^^xsd:integer}. **Gāyakapriyā** {label @sa-Latn} ([गायकप्रिया] {mk:sanskrit @sa}) has chroma `110011011100` {mk:chroma} ([see also] {+cc:chroma/110011011100 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

**14** {=mk:14 .mk:Raga mk:num ^^xsd:integer}. **Vakuḷābharaṇam** {label @sa-Latn} ([वकुळाभरणम्] {mk:sanskrit @sa}) has chroma `110011011010` {mk:chroma} ([see also] {+cc:chroma/110011011010 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

**15** {=mk:15 .mk:Raga mk:num ^^xsd:integer}. **Māyāmāḻavagauḷa** {label @sa-Latn} ([मायामालवगौळ] {mk:sanskrit @sa}) has chroma `110011011001` {mk:chroma} ([see also] {+cc:chroma/110011011001 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

**16** {=mk:16 .mk:Raga mk:num ^^xsd:integer}. **Cakravākam** {label @sa-Latn} ([चक्रवाकम्] {mk:sanskrit @sa}) has chroma `110011010110` {mk:chroma} ([see also] {+cc:chroma/110011010110 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

**17** {=mk:17 .mk:Raga mk:num ^^xsd:integer}. **Sūryakāntam** {label @sa-Latn} ([सूर्यकान्तम्] {mk:sanskrit @sa}) has chroma `110011010101` {mk:chroma} ([see also] {+cc:chroma/110011010101 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

**18** {=mk:18 .mk:Raga mk:num ^^xsd:integer}. **Hāṭakāmbari** {label @sa-Latn} ([हाटकाम्बरी] {mk:sanskrit @sa}) has chroma `110011010011` {mk:chroma} ([see also] {+cc:chroma/110011010011 ?seeAlso}) and is read as ascending `S R1 G3 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G3 R1 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Agni Chakra* {+mk:agni ?mk:chakra}.  

### Veda Chakra

**19** {=mk:19 .mk:Raga mk:num ^^xsd:integer}. **Jhaṅkāradhvani** {label @sa-Latn} ([झङ्कारध्वनि] {mk:sanskrit @sa}) has chroma `101101011100` {mk:chroma} ([see also] {+cc:chroma/101101011100 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

**20** {=mk:20 .mk:Raga mk:num ^^xsd:integer}. **Naṭabhairavi** {label @sa-Latn} ([नटभैरवी] {mk:sanskrit @sa}) has chroma `101101011010` {mk:chroma} ([see also] {+cc:chroma/101101011010 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

**21** {=mk:21 .mk:Raga mk:num ^^xsd:integer}. **Kīravāṇi** {label @sa-Latn} ([कीरवाणी] {mk:sanskrit @sa}) has chroma `101101011001` {mk:chroma} ([see also] {+cc:chroma/101101011001 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

**22** {=mk:22 .mk:Raga mk:num ^^xsd:integer}. **Kharaharapriyā** {label @sa-Latn} ([खरहरप्रिया] {mk:sanskrit @sa}) has chroma `101101010110` {mk:chroma} ([see also] {+cc:chroma/101101010110 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

**23** {=mk:23 .mk:Raga mk:num ^^xsd:integer}. **Gaurimanohari** {label @sa-Latn} ([गौरीमनोहरी] {mk:sanskrit @sa}) has chroma `101101010101` {mk:chroma} ([see also] {+cc:chroma/101101010101 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

**24** {=mk:24 .mk:Raga mk:num ^^xsd:integer}. **Varuṇapriyā** {label @sa-Latn} ([वरुणप्रिया] {mk:sanskrit @sa}) has chroma `101101010011` {mk:chroma} ([see also] {+cc:chroma/101101010011 ?seeAlso}) and is read as ascending `S R2 G2 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G2 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Veda Chakra* {+mk:veda ?mk:chakra}.  

### Bana Chakra

**25** {=mk:25 .mk:Raga mk:num ^^xsd:integer}. **Māraranjani** {label @sa-Latn} ([माररञ्जनी] {mk:sanskrit @sa}) has chroma `101011011100` {mk:chroma} ([see also] {+cc:chroma/101011011100 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

**26** {=mk:26 .mk:Raga mk:num ^^xsd:integer}. **Cārukēśi** {label @sa-Latn} ([चारुकेशी] {mk:sanskrit @sa}) has chroma `101011011010` {mk:chroma} ([see also] {+cc:chroma/101011011010 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

**27** {=mk:27 .mk:Raga mk:num ^^xsd:integer}. **Sarasāṅgi** {label @sa-Latn} ([सरसाङ्गी] {mk:sanskrit @sa}) has chroma `101011011001` {mk:chroma} ([see also] {+cc:chroma/101011011001 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

**28** {=mk:28 .mk:Raga mk:num ^^xsd:integer}. **Harikāmbhōji** {label @sa-Latn} ([हरिकाम्भोजी] {mk:sanskrit @sa}) has chroma `101011010110` {mk:chroma} ([see also] {+cc:chroma/101011010110 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

**29** {=mk:29 .mk:Raga mk:num ^^xsd:integer}. **Dhīraśaṅkarābharaṇam** {label @sa-Latn} ([धीरशङ्कराभरणम्] {mk:sanskrit @sa}) has chroma `101011010101` {mk:chroma} ([see also] {+cc:chroma/101011010101 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

**30** {=mk:30 .mk:Raga mk:num ^^xsd:integer}. **Nāganandini** {label @sa-Latn} ([नागनन्दिनी] {mk:sanskrit @sa}) has chroma `101011010011` {mk:chroma} ([see also] {+cc:chroma/101011010011 ?seeAlso}) and is read as ascending `S R2 G3 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G3 R2 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Bana Chakra* {+mk:bana ?mk:chakra}.  

### Rutu Chakra

**31** {=mk:31 .mk:Raga mk:num ^^xsd:integer}. **Yāgapriyā** {label @sa-Latn} ([यागप्रिया] {mk:sanskrit @sa}) has chroma `100111011100` {mk:chroma} ([see also] {+cc:chroma/100111011100 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

**32** {=mk:32 .mk:Raga mk:num ^^xsd:integer}. **Rāgavardhini** {label @sa-Latn} ([रागवर्धिनी] {mk:sanskrit @sa}) has chroma `100111011010` {mk:chroma} ([see also] {+cc:chroma/100111011010 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

**33** {=mk:33 .mk:Raga mk:num ^^xsd:integer}. **Gāṅgēyabhūṣaṇi** {label @sa-Latn} ([गाङ्गेयभूषणी] {mk:sanskrit @sa}) has chroma `100111011001` {mk:chroma} ([see also] {+cc:chroma/100111011001 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

**34** {=mk:34 .mk:Raga mk:num ^^xsd:integer}. **Vāgadhīśvari** {label @sa-Latn} ([वागधीश्वरी] {mk:sanskrit @sa}) has chroma `100111010110` {mk:chroma} ([see also] {+cc:chroma/100111010110 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

**35** {=mk:35 .mk:Raga mk:num ^^xsd:integer}. **Śūlini** {label @sa-Latn} ([शूलिनी] {mk:sanskrit @sa}) has chroma `100111010101` {mk:chroma} ([see also] {+cc:chroma/100111010101 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

**36** {=mk:36 .mk:Raga mk:num ^^xsd:integer}. **Calanāṭa** {label @sa-Latn} ([चलनाट] {mk:sanskrit @sa}) has chroma `100111010011` {mk:chroma} ([see also] {+cc:chroma/100111010011 ?seeAlso}) and is read as ascending `S R3 G3 M1 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M1 G3 R3 S` {mk:descending} notes. It belongs to the *Shuddha Madhyama* {+mk:shuddha ?mk:madhyama} category and is a part of the *Rutu Chakra* {+mk:rutu ?mk:chakra}.  

### Rishi Chakra

**37** {=mk:37 .mk:Raga mk:num ^^xsd:integer}. **Sālagam** {label @sa-Latn} ([सालगम्] {mk:sanskrit @sa}) has chroma `111000111100` {mk:chroma} ([see also] {+cc:chroma/111000111100 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

**38** {=mk:38 .mk:Raga mk:num ^^xsd:integer}. **Jalārṇavam** {label @sa-Latn} ([जलार्णवम्] {mk:sanskrit @sa}) has chroma `111000111010` {mk:chroma} ([see also] {+cc:chroma/111000111010 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

**39** {=mk:39 .mk:Raga mk:num ^^xsd:integer}. **Jhālavarāḷi** {label @sa-Latn} ([झालवराली] {mk:sanskrit @sa}) has chroma `111000111001` {mk:chroma} ([see also] {+cc:chroma/111000111001 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

**40** {=mk:40 .mk:Raga mk:num ^^xsd:integer}. **Navanītam** {label @sa-Latn} ([नवनीतम्] {mk:sanskrit @sa}) has chroma `111000110110` {mk:chroma} ([see also] {+cc:chroma/111000110110 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

**41** {=mk:41 .mk:Raga mk:num ^^xsd:integer}. **Pāvani** {label @sa-Latn} ([पावनी] {mk:sanskrit @sa}) has chroma `111000110101` {mk:chroma} ([see also] {+cc:chroma/111000110101 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

**42** {=mk:42 .mk:Raga mk:num ^^xsd:integer}. **Raghupriyā** {label @sa-Latn} ([रघुप्रिया] {mk:sanskrit @sa}) has chroma `111000110011` {mk:chroma} ([see also] {+cc:chroma/111000110011 ?seeAlso}) and is read as ascending `S R1 G1 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G1 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rishi Chakra* {+mk:rishi ?mk:chakra}.  

### Vasu Chakra

**43** {=mk:43 .mk:Raga mk:num ^^xsd:integer}. **Gavāmbhōdi** {label @sa-Latn} ([गवाम्भोदी] {mk:sanskrit @sa}) has chroma `110100111100` {mk:chroma} ([see also] {+cc:chroma/110100111100 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

**44** {=mk:44 .mk:Raga mk:num ^^xsd:integer}. **Bhavapriyā** {label @sa-Latn} ([भवप्रिया] {mk:sanskrit @sa}) has chroma `110100111010` {mk:chroma} ([see also] {+cc:chroma/110100111010 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

**45** {=mk:45 .mk:Raga mk:num ^^xsd:integer}. **Śubhapantuvarāḷi** {label @sa-Latn} ([शुभपन्तुवराली] {mk:sanskrit @sa}) has chroma `110100111001` {mk:chroma} ([see also] {+cc:chroma/110100111001 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

**46** {=mk:46 .mk:Raga mk:num ^^xsd:integer}. **Ṣaḍvidhamārgiṇī** {label @sa-Latn} ([षड्विधमार्गिणी] {mk:sanskrit @sa}) has chroma `110100110110` {mk:chroma} ([see also] {+cc:chroma/110100110110 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

**47** {=mk:47 .mk:Raga mk:num ^^xsd:integer}. **Suvarṇāṅgi** {label @sa-Latn} ([सुवर्णाङ्गी] {mk:sanskrit @sa}) has chroma `110100110101` {mk:chroma} ([see also] {+cc:chroma/110100110101 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

**48** {=mk:48 .mk:Raga mk:num ^^xsd:integer}. **Divyamaṇi** {label @sa-Latn} ([दिव्यमणि] {mk:sanskrit @sa}) has chroma `110100110011` {mk:chroma} ([see also] {+cc:chroma/110100110011 ?seeAlso}) and is read as ascending `S R1 G2 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G2 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Vasu Chakra* {+mk:vasu ?mk:chakra}.  

### Brahma Chakra

**49** {=mk:49 .mk:Raga mk:num ^^xsd:integer}. **Dhavaḻāmbari** {label @sa-Latn} ([धवळाम्बरी] {mk:sanskrit @sa}) has chroma `110010111100` {mk:chroma} ([see also] {+cc:chroma/110010111100 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

**50** {=mk:50 .mk:Raga mk:num ^^xsd:integer}. **Nāmanārāyaṇi** {label @sa-Latn} ([नामनारायणी] {mk:sanskrit @sa}) has chroma `110010111010` {mk:chroma} ([see also] {+cc:chroma/110010111010 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

**51** {=mk:51 .mk:Raga mk:num ^^xsd:integer}. **Kāmavardhini** {label @sa-Latn} ([कामवर्धिनी] {mk:sanskrit @sa}) has chroma `110010111001` {mk:chroma} ([see also] {+cc:chroma/110010111001 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

**52** {=mk:52 .mk:Raga mk:num ^^xsd:integer}. **Rāmapriyā** {label @sa-Latn} ([रामप्रिया] {mk:sanskrit @sa}) has chroma `110010110110` {mk:chroma} ([see also] {+cc:chroma/110010110110 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

**53** {=mk:53 .mk:Raga mk:num ^^xsd:integer}. **Gamanāśrama** {label @sa-Latn} ([गमनाश्रम] {mk:sanskrit @sa}) has chroma `110010110101` {mk:chroma} ([see also] {+cc:chroma/110010110101 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

**54** {=mk:54 .mk:Raga mk:num ^^xsd:integer}. **Viśvambhari** {label @sa-Latn} ([विश्वम्भरी] {mk:sanskrit @sa}) has chroma `110010110011` {mk:chroma} ([see also] {+cc:chroma/110010110011 ?seeAlso}) and is read as ascending `S R1 G3 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G3 R1 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Brahma Chakra* {+mk:brahma ?mk:chakra}.  

### Disi Chakra

**55** {=mk:55 .mk:Raga mk:num ^^xsd:integer}. **Śyāmalāṅgi** {label @sa-Latn} ([श्यामलाङ्गी] {mk:sanskrit @sa}) has chroma `101100111100` {mk:chroma} ([see also] {+cc:chroma/101100111100 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

**56** {=mk:56 .mk:Raga mk:num ^^xsd:integer}. **Śaṅmukhapriyā** {label @sa-Latn} ([षण्मुखप्रिया] {mk:sanskrit @sa}) has chroma `101100111010` {mk:chroma} ([see also] {+cc:chroma/101100111010 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

**57** {=mk:57 .mk:Raga mk:num ^^xsd:integer}. **Simhēndramadhyamam** {label @sa-Latn} ([सिंहेन्द्रमध्यमम्] {mk:sanskrit @sa}) has chroma `101100111001` {mk:chroma} ([see also] {+cc:chroma/101100111001 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

**58** {=mk:58 .mk:Raga mk:num ^^xsd:integer}. **Hēmavati** {label @sa-Latn} ([हेमवती] {mk:sanskrit @sa}) has chroma `101100110110` {mk:chroma} ([see also] {+cc:chroma/101100110110 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

**59** {=mk:59 .mk:Raga mk:num ^^xsd:integer}. **Dharmavati** {label @sa-Latn} ([धर्मवती] {mk:sanskrit @sa}) has chroma `101100110101` {mk:chroma} ([see also] {+cc:chroma/101100110101 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

**60** {=mk:60 .mk:Raga mk:num ^^xsd:integer}. **Nītimati** {label @sa-Latn} ([नीतिमती] {mk:sanskrit @sa}) has chroma `101100110011` {mk:chroma} ([see also] {+cc:chroma/101100110011 ?seeAlso}) and is read as ascending `S R2 G2 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G2 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Disi Chakra* {+mk:disi ?mk:chakra}.  

### Rudra Chakra

**61** {=mk:61 .mk:Raga mk:num ^^xsd:integer}. **Kāntāmaṇi** {label @sa-Latn} ([कान्तामणि] {mk:sanskrit @sa}) has chroma `101010111100` {mk:chroma} ([see also] {+cc:chroma/101010111100 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

**62** {=mk:62 .mk:Raga mk:num ^^xsd:integer}. **Riṣabhapriyā** {label @sa-Latn} ([ऋषभप्रिया] {mk:sanskrit @sa}) has chroma `101010111010` {mk:chroma} ([see also] {+cc:chroma/101010111010 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

**63** {=mk:63 .mk:Raga mk:num ^^xsd:integer}. **Latāṅgi** {label @sa-Latn} ([लताङ्गी] {mk:sanskrit @sa}) has chroma `101010111001` {mk:chroma} ([see also] {+cc:chroma/101010111001 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

**64** {=mk:64 .mk:Raga mk:num ^^xsd:integer}. **Vācaspati** {label @sa-Latn} ([वाचस्पति] {mk:sanskrit @sa}) has chroma `101010110110` {mk:chroma} ([see also] {+cc:chroma/101010110110 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

**65** {=mk:65 .mk:Raga mk:num ^^xsd:integer}. **Mēcakalyāṇi** {label @sa-Latn} ([मेचकल्याणी] {mk:sanskrit @sa}) has chroma `101010110101` {mk:chroma} ([see also] {+cc:chroma/101010110101 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

**66** {=mk:66 .mk:Raga mk:num ^^xsd:integer}. **Citrāmbari** {label @sa-Latn} ([चित्राम्बरी] {mk:sanskrit @sa}) has chroma `101010110011` {mk:chroma} ([see also] {+cc:chroma/101010110011 ?seeAlso}) and is read as ascending `S R2 G3 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G3 R2 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Rudra Chakra* {+mk:rudra ?mk:chakra}.  

### Aditya Chakra

**67** {=mk:67 .mk:Raga mk:num ^^xsd:integer}. **Sucaritrā** {label @sa-Latn} ([सुचरित्रा] {mk:sanskrit @sa}) has chroma `100110111100` {mk:chroma} ([see also] {+cc:chroma/100110111100 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D1 N1 S` {mk:ascending} and descending `S N1 D1 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  

**68** {=mk:68 .mk:Raga mk:num ^^xsd:integer}. **Jyotisvarūpiṇī** {label @sa-Latn} ([ज्योतिस्वरूपिणी] {mk:sanskrit @sa}) has chroma `100110111010` {mk:chroma} ([see also] {+cc:chroma/100110111010 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D1 N2 S` {mk:ascending} and descending `S N2 D1 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  

**69** {=mk:69 .mk:Raga mk:num ^^xsd:integer}. **Dhātuvardhani** {label @sa-Latn} ([धातुवर्धनी] {mk:sanskrit @sa}) has chroma `100110111001` {mk:chroma} ([see also] {+cc:chroma/100110111001 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D1 N3 S` {mk:ascending} and descending `S N3 D1 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  

**70** {=mk:70 .mk:Raga mk:num ^^xsd:integer}. **Nāsikābhūṣaṇī** {label @sa-Latn} ([नासिकाभूषणी] {mk:sanskrit @sa}) has chroma `100110110110` {mk:chroma} ([see also] {+cc:chroma/100110110110 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D2 N2 S` {mk:ascending} and descending `S N2 D2 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  

**71** {=mk:71 .mk:Raga mk:num ^^xsd:integer}. **Kōsalam** {label @sa-Latn} ([कोसलम्] {mk:sanskrit @sa}) has chroma `100110110101` {mk:chroma} ([see also] {+cc:chroma/100110110101 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D2 N3 S` {mk:ascending} and descending `S N3 D2 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  

**72** {=mk:72 .mk:Raga mk:num ^^xsd:integer}. **Rasikapriyā** {label @sa-Latn} ([रसिकप्रिया] {mk:sanskrit @sa}) has chroma `100110110011` {mk:chroma} ([see also] {+cc:chroma/100110110011 ?seeAlso}) and is read as ascending `S R3 G3 M2 P D3 N3 S` {mk:ascending} and descending `S N3 D3 P M2 G3 R3 S` {mk:descending} notes. It belongs to the *Prati Madhyama* {+mk:prati ?mk:madhyama} category and is a part of the *Aditya Chakra* {+mk:aditya ?mk:chakra}.  