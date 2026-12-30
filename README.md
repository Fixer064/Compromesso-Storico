# Anatomia del Compromesso Storico (1972–1978)

**Progetto di Digital Humanities e Patrimonio Culturale sul Web**  
🌐 **Sito online (GitHub Pages):** [https://fixer064.github.io/Compromesso-Storico/](https://fixer064.github.io/Compromesso-Storico/)  
📦 **Repository sorgente:** [https://github.com/Fixer064/Compromesso-Storico](https://github.com/Fixer064/Compromesso-Storico)

---

## 📖 Obiettivo di ricerca

Il progetto ricostruisce l'ecosistema documentario, mediatico e ideologico legato alla genesi del **Compromesso Storico** di Enrico Berlinguer a seguito del colpo di Stato in Cile dell'11 settembre 1973. 

Il nucleo analitico è costituito dall'**edizione critica digitale integrale** dei tre saggi pubblicati su «Rinascita» (nn. 38, 39 e 40, settembre–ottobre 1973; **9.654 parole**), inseriti in un catalogo multimediale di **10 risorse storiche eterogenee** (1972–1978) e riconciliati verso i principali *authority file* internazionali.

---

## 🗂️ Architettura del sito e struttura del repository

L'applicazione è sviluppata in **HTML5, CSS3 e JavaScript vanilla**, seguendo una struttura modulare multi-pagina con separazione tra contenuti, presentazione, logica interattiva e dati sorgenti:

```text
Compromesso-Storico/
├── index.html              # Home, domanda di ricerca, standard MAB e architettura
├── list-items.html         # Catalogo (10 item), filtri, ricerca libera e timeline 1972–1978
├── item.html               # Edizione critica integrale TEI P5 (3 saggi), Carta d'identità e Legenda
├── dati.html               # Tabella di riconciliazione LOD (22 entità) e analisi quantitativa
├── README.md               # Documentazione del repository
├── style/
│   └── style.css           # Foglio di stile esterno e resa visiva delle annotazioni
├── js/
│   └── main.js             # Logica interattiva (tab saggi, filtri, ricerca, grafici, lightbox)
├── xml/
│   ├── berlinguer-dc.xml   # Metadati descrittivi in XML/Dublin Core + DCTERMS
│   └── berlinguer-tei.xml  # Full-text integrale dei 3 saggi in XML/TEI P5
└── img/
    ├── fotografie/         # Fotografie storiche (ITEM-03, ITEM-04)
    └── rinascita/          # 7 scansioni originali dei fascicoli di «Rinascita» (ITEM-05)
```

---

## 🏷️ Standard, Metadati e Codifica Semantica

* **Dublin Core (DCMES 1.1 / DCTERMS — ISO 15836):** implementato nei `<meta>` dell'`<head>` HTML e serializzato in XML puro nel file `xml/berlinguer-dc.xml` con namespace multipli (`xmlns:dc`, `xmlns:dcterms`). Nella vista pubblica di `item.html` i descrittori sono presentati all'utente in forma discorsiva sotto la **Carta d'identità del testo**.
* **XML / TEI P5:** codifica ermeneutica di **313 occorrenze** (`<orgName>`, `<persName>`, `<placeName>`, `<term>` con `@type` e `@subtype` per distinguere le tattiche politiche *auspicate* da quelle *rifiutate*) in `xml/berlinguer-tei.xml`, strutturato tramite `<group>` per raccogliere i tre fascicoli (`SCR_0522`, `SCR_0523`, `SCR_0524`).
* **Interfaccia orientata all'utente (`item.html`):** la **Legenda** visiva utilizza esclusivamente etichette semantiche e sottolineature cromatiche (senza tag tecnici), e i pop-up interattivi sui singoli termini espongono solo la descrizione storica e linguistica.
* **Standard per tipologia documentaria:** **VRA Core 4.0** (fotografie storiche), **METS/MODS** (scansioni dei periodici) e **PBCore 2.1** (fonti audiovisive RAI, RaiPlay e AAMOD).
* **Linked Open Data (LOD) e Authority Control:** riconciliazione di **22 entità storiche** in `dati.html` verso **7 authority file** (**Wikidata**, **VIAF**, **SBN/ICCU**, **ISNI**, **LCCN/LCSH**, **BNCF Thesaurus**, **Getty TGN**).
* **Collegamenti tipizzati esterni:** esplicitati nella barra laterale di `item.html` tramite `dcterms:isPartOf`, `skos:exactMatch`, `owl:sameAs` e `rdfs:seeAlso`.

---

## 📊 Distant Reading e Analisi Quantitativa

Il progetto integra visualizzazioni quantitative ispirate a **Voyant Tools** sulle 9.654 parole del corpus e sulla distribuzione dei 313 tag TEI:
* `<placeName>` Luoghi geopolitici: **67** (21,4%)
* `<orgName>` Partiti e organizzazioni: **64** (20,4%)
* `<term type="ideology">` Concetti e classi: **63** (20,1%)
* `<term subtype="proposed">` Tattiche auspicate: **35** (11,2%)
* `<term type="historical_event">` Eventi storici: **33** (10,5%)
* `<term subtype="rejected">` Tattiche rifiutate: **29** (9,3%)
* `<persName>` Attori storici: **22** (7,0%)

---

## 📚 Fonti principali

* **Archivio Enrico Berlinguer – Fondazione Gramsci** (testi e scansioni di «Rinascita», segnature `SCR_0522`, `SCR_0523`, `SCR_0524`).
* **AAMOD – Archivio Audiovisivo del Movimento Operaio e Democratico** e **RaiPlay / Teche RAI** (fonti audiovisive 1972–1977).
* **Wikimedia Commons** e fondi fotografici storici (documentazione iconografica).

---

## 📄 Licenza

Contenuti originali, codice sorgente e marcatura XML/TEI sono rilasciati con licenza [Creative Commons Attribuzione - Non commerciale - Condividi allo stesso modo 4.0 Internazionale (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/).