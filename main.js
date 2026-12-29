// =========================================================================
// MAIN.JS — Anatomia del Compromesso Storico (1972-1978)
// =========================================================================

const essayMeta = {
    'all': {
        id: 'ITEM-01 (Trilogia: SCR_0522, 0523, 0524)',
        title: "Riflessioni sull'Italia dopo i fatti del Cile (I, II, III - Edizione Integrale)",
        source: '«Rinascita», a. XXX, nn. 38, 39, 40',
        date: '28 sett. / 5 ott. / 12 ott. 1973',
        contextLabel: 'Trilogia completa (I, II, III)'
    },
    'essay-1': {
        id: 'ITEM-01.1 (Gramsci: SCR_0522)',
        title: 'Imperialismo e Coesistenza alla luce dei fatti cileni',
        source: '«Rinascita», a. XXX, n. 38, pp. 3-4',
        date: '1973-09-28 (28 settembre 1973)',
        contextLabel: 'Articolo I (28 sett. 1973)'
    },
    'essay-2': {
        id: 'ITEM-01.2 (Gramsci: SCR_0523)',
        title: 'Via democratica e violenza reazionaria',
        source: '«Rinascita», a. XXX, n. 39, pp. 3-4',
        date: '1973-10-05 (5 ottobre 1973)',
        contextLabel: 'Articolo II (5 ott. 1973)'
    },
    'essay-3': {
        id: 'ITEM-01.3 (Gramsci: SCR_0524)',
        title: "Riflessioni sull'Italia dopo i fatti del Cile: Alleanze sociali e schieramenti politici",
        source: '«Rinascita», a. XXX, n. 40, pp. 3-5',
        date: '1973-10-12 (12 ottobre 1973)',
        contextLabel: 'Articolo III (12 ott. 1973)'
    }
};

function switchEssay(essayId, btnElement) {
    document.querySelectorAll('.essay-tab-btn').forEach(b => b.classList.remove('active-essay-tab'));
    if (btnElement) btnElement.classList.add('active-essay-tab');

    const blocks = document.querySelectorAll('.essay-block');
    blocks.forEach(block => {
        if (essayId === 'all' || block.id === essayId) {
            block.classList.add('active-essay');
        } else {
            block.classList.remove('active-essay');
        }
    });

    const m = essayMeta[essayId] || essayMeta['all'];
    const elId = document.getElementById('meta-id');
    if (elId) elId.innerText = m.id;
    const elTitle = document.getElementById('meta-title');
    if (elTitle) elTitle.innerText = m.title;
    const elSource = document.getElementById('meta-source');
    if (elSource) elSource.innerText = m.source;
    const elDate = document.getElementById('meta-date');
    if (elDate) elDate.innerText = m.date;

    const noteEl = document.getElementById('correlati-context-note');
    if (noteEl) {
        noteEl.innerHTML = 'Risorse del Catalogo collegate a: <strong>' + m.contextLabel + '</strong>';
    }
    document.querySelectorAll('#correlati-list li').forEach(li => {
        const essays = (li.getAttribute('data-essays') || '').split(',');
        li.style.display = essays.includes(essayId) ? 'list-item' : 'none';
    });
}

function filterCatalog(category, btn) {
    if (btn && btn.parentElement) {
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');
    }
    const cards = document.querySelectorAll('#catalogGrid .item-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function searchCatalog() {
    const input = document.getElementById('catalogSearch');
    if (!input) return;
    const query = input.value.toLowerCase();
    const cards = document.querySelectorAll('#catalogGrid .item-card');
    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
    });
}

function filterDataTable(type, btn) {
    if (btn && btn.parentElement) {
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');
    }
    document.querySelectorAll('#lodTable tbody tr').forEach(row => {
        row.style.display = (type === 'all' || row.getAttribute('data-ent-type') === type) ? '' : 'none';
    });
}

function searchDataTable() {
    const input = document.getElementById('dataSearch');
    if (!input) return;
    const q = input.value.toLowerCase();
    document.querySelectorAll('#lodTable tbody tr').forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(q) ? '' : 'none';
    });
}

const chartDatasets = {
    'tei-all': {
        subtitle: 'Distribuzione complessiva delle 313 marcature XML/TEI P5 nella Trilogia Integrale (9.654 parole)',
        max: 70,
        rows: [
            { label: '<placeName> Luoghi Geopolitici', val: 67, unit: '67 tag (21,4%)', color: '#2e7d32' },
            { label: '<orgName> Partiti e Organizzazioni', val: 64, unit: '64 tag (20,4%)', color: '#00838f' },
            { label: '<term type="ideology"> Concetti e Classi', val: 63, unit: '63 tag (20,1%)', color: '#ef6c00' },
            { label: '<term subtype="proposed"> Tattiche Auspicate', val: 35, unit: '35 tag (11,2%)', color: '#1b5e20' },
            { label: '<term type="historical_event"> Eventi', val: 33, unit: '33 tag (10,5%)', color: '#6a1b9a' },
            { label: '<term subtype="rejected"> Tattiche Rifiutate', val: 29, unit: '29 tag (9,3%)', color: '#c62828' },
            { label: '<persName> Attori Storici', val: 22, unit: '22 tag (7,0%)', color: '#283593' }
        ]
    },
    'tei-1': {
        subtitle: 'Articolo I (28 sett. 1973 — 2.892 parole, 95 tag): prevalenza dei luoghi geopolitici (<placeName>: 43) e dell\'analisi dell\'imperialismo',
        max: 45,
        rows: [
            { label: '<placeName> Luoghi Geopolitici', val: 43, unit: '43 tag', color: '#2e7d32' },
            { label: '<term type="ideology"> Concetti e Classi', val: 19, unit: '19 tag', color: '#ef6c00' },
            { label: '<term type="historical_event"> Eventi', val: 12, unit: '12 tag', color: '#6a1b9a' },
            { label: '<term subtype="proposed"> Tattiche Auspicate', val: 10, unit: '10 tag', color: '#1b5e20' },
            { label: '<orgName> Partiti e Organizzazioni', val: 7, unit: '7 tag', color: '#00838f' },
            { label: '<persName> Attori Storici', val: 2, unit: '2 tag', color: '#283593' },
            { label: '<term subtype="rejected"> Tattiche Rifiutate', val: 2, unit: '2 tag', color: '#c62828' }
        ]
    },
    'tei-2': {
        subtitle: 'Articolo II (5 ott. 1973 — 2.500 parole, 81 tag): equilibrio tra organizzazioni (16), memoria storica della Resistenza (13) e rifiuto dell\'avventurismo (11)',
        max: 20,
        rows: [
            { label: '<orgName> Partiti e Organizzazioni', val: 16, unit: '16 tag', color: '#00838f' },
            { label: '<term type="ideology"> Concetti e Classi', val: 14, unit: '14 tag', color: '#ef6c00' },
            { label: '<term type="historical_event"> Eventi', val: 13, unit: '13 tag', color: '#6a1b9a' },
            { label: '<persName> Attori Storici', val: 12, unit: '12 tag', color: '#283593' },
            { label: '<term subtype="rejected"> Tattiche Rifiutate', val: 11, unit: '11 tag', color: '#c62828' },
            { label: '<placeName> Luoghi Geopolitici', val: 8, unit: '8 tag', color: '#2e7d32' },
            { label: '<term subtype="proposed"> Tattiche Auspicate', val: 7, unit: '7 tag', color: '#1b5e20' }
        ]
    },
    'tei-3': {
        subtitle: 'Articolo III (12 ott. 1973 — 4.262 parole, 137 tag): picco dei partiti (<orgName>: 41), delle classi/ceto medio (30) e della dialettica proposte (18) vs rifiutate (16)',
        max: 45,
        rows: [
            { label: '<orgName> Partiti e Organizzazioni', val: 41, unit: '41 tag', color: '#00838f' },
            { label: '<term type="ideology"> Concetti e Classi', val: 30, unit: '30 tag', color: '#ef6c00' },
            { label: '<term subtype="proposed"> Tattiche Auspicate', val: 18, unit: '18 tag', color: '#1b5e20' },
            { label: '<placeName> Luoghi Geopolitici', val: 16, unit: '16 tag', color: '#2e7d32' },
            { label: '<term subtype="rejected"> Tattiche Rifiutate', val: 16, unit: '16 tag', color: '#c62828' },
            { label: '<persName> Attori Storici', val: 8, unit: '8 tag', color: '#283593' },
            { label: '<term type="historical_event"> Eventi', val: 8, unit: '8 tag', color: '#6a1b9a' }
        ]
    },
    'voyant': {
        subtitle: 'Voyant Tools (Distant Reading sulle 9.654 parole dei 3 saggi): occorrenze verificate delle principali famiglie lessicali',
        max: 115,
        rows: [
            { label: 'forze / masse (popolari, lavoratrici)', val: 109, unit: '109 occorrenze', color: '#8b0000' },
            { label: 'democrazia / democratico-a-i-he', val: 80, unit: '80 occorrenze', color: '#1a252f' },
            { label: 'partito / partiti / PCI / DC', val: 54, unit: '54 occorrenze', color: '#00838f' },
            { label: 'imperialismo / reazione / fascismo', val: 52, unit: '52 occorrenze', color: '#c62828' },
            { label: 'socialismo / socialista-i-e', val: 40, unit: '40 occorrenze', color: '#2e7d32' },
            { label: 'alleanza-e / unità / intesa', val: 39, unit: '39 occorrenze', color: '#1b5e20' },
            { label: 'classe operaia / lavoratori / proletariato', val: 39, unit: '39 occorrenze', color: '#283593' },
            { label: 'ceto-i medio-i / strati intermedi', val: 18, unit: '18 occorrenze', color: '#ef6c00' }
        ]
    }
};

function renderDataChart(key, btn) {
    const container = document.getElementById('interactive-chart-container');
    if (!container) return;
    if (btn && btn.parentElement) {
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active-filter'));
        btn.classList.add('active-filter');
    }
    const data = chartDatasets[key] || chartDatasets['tei-all'];
    const sub = document.getElementById('chart-subtitle');
    if (sub) sub.innerText = data.subtitle;
    container.innerHTML = data.rows.map(r => {
        const pct = Math.max(8, Math.round((r.val / data.max) * 100));
        const safeLabel = r.label.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<div class="bar-chart-row">
            <div class="bar-label">${safeLabel}</div>
            <div class="bar-track">
                <div class="bar-fill" style="width: ${pct}%; background-color: ${r.color};">${r.unit}</div>
            </div>
        </div>`;
    }).join('');
}

function openLightbox(src, caption) {
    const modal = document.getElementById('imageModal');
    if (!modal) return;
    document.getElementById('modalImg').src = src;
    document.getElementById('modalCaption').innerText = caption;
    modal.style.display = 'flex';
}

function closeLightbox() {
    const modal = document.getElementById('imageModal');
    if (modal) modal.style.display = 'none';
}

document.addEventListener("DOMContentLoaded", function() {
    // 1. Inizializza grafico in dati.html
    if (document.getElementById('interactive-chart-container')) {
        renderDataChart('tei-all');
    }

    // 2. Gestisce apertura di un saggio specifico via URL (?essay=essay-1) in item.html
    if (document.getElementById('view-item')) {
        const params = new URLSearchParams(window.location.search);
        const essayParam = params.get('essay');
        if (essayParam && essayMeta[essayParam]) {
            const btnMap = {
                'all': document.getElementById('tab-btn-all'),
                'essay-1': document.getElementById('tab-btn-1'),
                'essay-2': document.getElementById('tab-btn-2'),
                'essay-3': document.getElementById('tab-btn-3')
            };
            switchEssay(essayParam, btnMap[essayParam]);
        }
    }

    // 3. Evidenzia card specifica via hash (#item-08) in list-items.html
    if (document.getElementById('catalogGrid') && window.location.hash) {
        const targetCard = document.querySelector(window.location.hash);
        if (targetCard && targetCard.classList.contains('item-card')) {
            targetCard.classList.add('highlighted-card');
            setTimeout(() => {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 150);
        }
    }
});
