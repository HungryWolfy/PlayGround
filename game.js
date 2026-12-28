(() => {
  'use strict';

  const families = {
    Flora: { color: '#71936a', icon: '❋' },
    Mineral: { color: '#8a8ca4', icon: '◈' },
    Fume: { color: '#7d9ca0', icon: '♧' },
    Ember: { color: '#c77a59', icon: '✹' },
    Lunar: { color: '#b39b60', icon: '☾' }
  };
  const ingredientCatalog = [
    { name: 'Mooncap', family: 'Flora', value: 8, rank: 1, icon: '✿' },
    { name: 'Copperroot', family: 'Flora', value: 10, rank: 2, icon: '♧' },
    { name: 'Foxglove', family: 'Flora', value: 12, rank: 3, icon: '❋' },
    { name: 'Ghost Fern', family: 'Flora', value: 14, rank: 4, icon: '❧' },
    { name: 'Sunseed', family: 'Flora', value: 16, rank: 5, icon: '❊' },
    { name: 'Petrified Sap', family: 'Mineral', value: 9, rank: 1, icon: '◌' },
    { name: 'Blue Salt', family: 'Mineral', value: 11, rank: 2, icon: '✧' },
    { name: 'Star Quartz', family: 'Mineral', value: 13, rank: 3, icon: '◇' },
    { name: 'Iron Bloom', family: 'Mineral', value: 15, rank: 4, icon: '✥' },
    { name: 'Obsidian Tear', family: 'Mineral', value: 17, rank: 5, icon: '⬖' },
    { name: 'Wispglass', family: 'Fume', value: 8, rank: 1, icon: '◍' },
    { name: 'Cloudmilk', family: 'Fume', value: 10, rank: 2, icon: '❀' },
    { name: 'Quiet Smoke', family: 'Fume', value: 12, rank: 3, icon: '〰' },
    { name: 'Moth Dust', family: 'Fume', value: 14, rank: 4, icon: '⋈' },
    { name: 'Blue Comet', family: 'Fume', value: 18, rank: 5, icon: '☄' },
    { name: 'Cinder Pearl', family: 'Ember', value: 9, rank: 1, icon: '◉' },
    { name: 'Dragon Ash', family: 'Ember', value: 11, rank: 2, icon: '♨' },
    { name: 'Foxfire', family: 'Ember', value: 13, rank: 3, icon: '✹' },
    { name: 'Saffron Coal', family: 'Ember', value: 15, rank: 4, icon: '❂' },
    { name: 'Heart of Flint', family: 'Ember', value: 17, rank: 5, icon: '♥' },
    { name: 'Tideglass', family: 'Lunar', value: 10, rank: 1, icon: '◒' },
    { name: 'Pearl of Dusk', family: 'Lunar', value: 12, rank: 2, icon: '◐' },
    { name: 'Silver Rain', family: 'Lunar', value: 14, rank: 3, icon: '☼' },
    { name: 'Night Orchid', family: 'Lunar', value: 16, rank: 4, icon: '❀' },
    { name: 'Eclipse Seed', family: 'Lunar', value: 19, rank: 5, icon: '☽' }
  ];
  const relicCatalog = [
    { name: 'The Brass Mortar', icon: '⚱', kind: 'mortar', description: '+5 potency to every brew.' },
    { name: 'Amber Lens', icon: '◉', kind: 'lens', description: '+1.5× for each distinct family, max +6×.' },
    { name: 'Stag Antler', icon: '♧', kind: 'antler', description: 'Pair receipts gain +2×.' },
    { name: 'Pocket Sundial', icon: '☼', kind: 'sundial', description: 'First brew each chapter gains +3×.' },
    { name: 'The Green Thumb', icon: '❋', kind: 'thumb', description: '+3 potency per Flora ingredient.' },
    { name: 'Silver Tongs', icon: '✣', kind: 'tongs', description: '+2× when a receipt has 4+ ingredients.' },
    { name: 'Glass Cicada', icon: '⋈', kind: 'cicada', description: 'Sequence receipts gain +5×.' },
    { name: 'Lucky Thimble', icon: '✧', kind: 'thimble', description: 'Every brew has +10 flat potency.' }
  ];
  const chapters = [
    { name: 'The Verdant Mile', line: 'Gather what the forest forgot.', target: 320 },
    { name: 'The Verdant Mile', line: 'Every bottle earns its keep.', target: 380 },
    { name: 'The Verdant Mile', line: 'The grove yields deeper secrets.', target: 460 },
    { name: 'The Mineral Verdict', line: 'The mountain tests every formula.', target: 560, boss: true, rule: 'Only potions containing Mineral ingredients count', kind: 'mineral' },
    { name: 'Saltglass Coast', line: 'The tide leaves strange things behind.', target: 620 },
    { name: 'Saltglass Coast', line: 'Salt gathers beneath the moon.', target: 700 },
    { name: 'Saltglass Coast', line: 'A stranger shore, a sharper brew.', target: 790 },
    { name: 'The Threefold Tide', line: 'Variety is held in contempt here.', target: 900, boss: true, rule: 'Add at least 3 components of the same kind', kind: 'sameKind' },
    { name: 'The Cinder Archive', line: 'Read the old flames carefully.', target: 980 },
    { name: 'The Cinder Archive', line: 'The embers remember everything.', target: 1080 },
    { name: 'The Cinder Archive', line: 'Distill without fear.', target: 1180 },
    { name: 'The Rankless Flame', line: 'The archive forbids familiar steps.', target: 1300, boss: true, rule: 'Use exactly 5 components with 5 different ranks', kind: 'uniqueRanks' },
    { name: 'Moon at the Summit', line: 'The thin air sharpens thought.', target: 1420 },
    { name: 'Moon at the Summit', line: 'Only moonlit paths remain.', target: 1540 },
    { name: 'Moon at the Summit', line: 'Hold steady through the ascent.', target: 1660 },
    { name: 'The Lunar Concord', line: 'All families must agree.', target: 1800, boss: true, rule: 'Use at least 4 different families', kind: 'families' },
    { name: 'The Final Ascent', line: 'The formula nears completion.', target: 1950 },
    { name: 'The Final Ascent', line: 'Patience becomes mastery.', target: 2100 },
    { name: 'The Final Ascent', line: 'One last daring batch.', target: 2260 },
    { name: 'The Apothecary Crown', line: 'Complete the legendary formula.', target: 2450, boss: true, rule: 'Use at least 4 components and at least 2 families', kind: 'confluence' }
  ];
  const $ = (selector) => document.querySelector(selector);
  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value;
  };
  const setClass = (selector, className, enabled) => {
    const element = $(selector);
    if (element) element.classList.toggle(className, enabled);
  };
  let nextId = 1;
  const state = {
    chapter: 0, target: 320, score: 0, coins: 8, brews: 3, refines: 2,
    deck: [], drawPile: [], discardPile: [], hand: [], selected: new Set(),
    relics: [], ledger: [], lastBrew: null, chapterCleared: false, ended: false,
    market: [], marketRefreshes: 0, boosts: {}, toastTimer: null
  };

  function makeCard(template) { return { ...template, id: nextId++ }; }
  function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function startingDeck() {
    const chosen = [0, 2, 4, 5, 7, 9, 10, 12, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24];
    return chosen.map(i => makeCard(ingredientCatalog[i]));
  }
  function beginChapter() {
    const data = chapters[state.chapter];
    state.target = data.target;
    state.score = 0;
    state.brews = 3;
    state.refines = 2;
    state.ledger = [];
    state.lastBrew = null;
    $('#result-area').innerHTML = '';
    state.chapterCleared = false;
    state.drawPile = shuffle([...state.deck]);
    state.discardPile = [];
    state.hand = [];
    state.selected.clear();
    drawToHand(8);
    render();
  }
  function refillDrawPile() {
    if (!state.drawPile.length && state.discardPile.length) {
      state.drawPile = shuffle(state.discardPile);
      state.discardPile = [];
    }
  }
  function drawToHand(amount) {
    while (state.hand.length < 8 && amount > 0) {
      refillDrawPile();
      if (!state.drawPile.length) break;
      state.hand.push(state.drawPile.pop());
      amount--;
    }
  }
  function getSelectedCards() { return state.hand.filter(card => state.selected.has(card.id)); }

  function receiptsFor(cards) {
    if (!cards.length) return [];
    const count = cards.length;
    const familyCount = {};
    cards.forEach(card => familyCount[card.family] = (familyCount[card.family] || 0) + 1);
    const groups = Object.values(familyCount).sort((a, b) => b - a);
    const ranks = cards.map(card => card.rank).sort((a, b) => a - b);
    const distinctRanks = new Set(ranks).size;
    const isSequence = count >= 3 && distinctRanks === count && ranks.every((rank, i) => i === 0 || rank === ranks[i - 1] + 1);
    const uniqueFamilies = Object.keys(familyCount).length;
    const receipts = [];
    if (count === 1) receipts.push({ name: 'Single Tincture', short: 'Single', mult: 1.4, bonus: 5, icon: '◌', detail: 'A focused, solitary infusion.' });
    if (groups[0] >= 2 && count === 2) receipts.push({ name: 'Kindred Pair', short: 'Pair', mult: 2.3, bonus: 11, icon: '⟡', detail: 'Two ingredients of one family.' });
    if (groups[0] >= 2 && count === 3 && groups[1] === 1) receipts.push({ name: 'Double Measure', short: 'Pair + single', mult: 1.9, bonus: 9, icon: '◈', detail: 'A pair with a bright accent.' });
    if (groups[0] >= 2 && count >= 4 && groups[1] >= 2) receipts.push({ name: 'Twin Measures', short: 'Two pairs', mult: 3.4, bonus: 18, icon: '⧖', detail: 'Two families in perfect balance.' });
    if (groups[0] >= 3) receipts.push({ name: 'Triple Distillate', short: 'Three of a kind', mult: 3.6 + Math.max(0, count - 3) * .2, bonus: 24, icon: '✣', detail: 'Three or more of one family.' });
    if (groups[0] >= 4) receipts.push({ name: 'Fourfold Elixir', short: 'Four of a kind', mult: 5.2, bonus: 35, icon: '✥', detail: 'Four from the same family.' });
    if (count === 5 && groups[0] === 5) receipts.push({ name: 'Quintessence', short: 'Quintessence', mult: 7, bonus: 50, icon: '✳', detail: 'All five, one elemental lineage.' });
    if (isSequence) receipts.push({ name: 'Ascending Elixir', short: `${count}-step sequence`, mult: count === 5 ? 5.2 : 3.2, bonus: 27, icon: '↗', detail: 'Potencies rise in a flawless sequence.' });
    if (count >= 4 && uniqueFamilies >= 4) receipts.push({ name: 'Confluence', short: 'Confluence', mult: 3.5 + (uniqueFamilies === 5 ? 1 : 0), bonus: 22, icon: '✺', detail: 'A rare meeting of four or more families.' });
    if (!receipts.length) receipts.push({ name: 'Common Infusion', short: 'Common infusion', mult: 1.6, bonus: 7, icon: '◌', detail: 'A serviceable, improvised mixture.' });
    return receipts.sort((a, b) => b.mult - a.mult);
  }
  function calculateBrew(cards) {
    const receipts = receiptsFor(cards);
    const receipt = receipts[0];
    const familyCount = new Set(cards.map(card => card.family)).size;
    let potency = cards.reduce((sum, card) => sum + card.value, 0) + receipt.bonus;
    let multiplier = receipt.mult;
    state.relics.forEach(relic => {
      if (relic.kind === 'mortar') potency += 5;
      if (relic.kind === 'lens') multiplier += Math.min(6, Math.max(0, familyCount - 1) * 1.5);
      if (relic.kind === 'antler' && receipt.name === 'Kindred Pair') multiplier += 2;
      if (relic.kind === 'sundial' && state.brews === 3) multiplier += 3;
      if (relic.kind === 'thumb') potency += cards.filter(card => card.family === 'Flora').length * 3;
      if (relic.kind === 'tongs' && cards.length >= 4) multiplier += 2;
      if (relic.kind === 'cicada' && receipt.name === 'Ascending Elixir') multiplier += 5;
      if (relic.kind === 'thimble') potency += 10;
    });
    return { receipt, receipts, potency, multiplier, price: Math.max(1, Math.round(potency * multiplier)) };
  }
  function renderHand() {
    const container = $('#ingredient-hand');
    container.innerHTML = '';
    state.hand.forEach((card, index) => {
      const family = families[card.family];
      const button = document.createElement('button');
      button.className = `ingredient-card${state.selected.has(card.id) ? ' selected' : ''}`;
      button.style.setProperty('--family', family.color);
      button.setAttribute('aria-pressed', state.selected.has(card.id) ? 'true' : 'false');
      button.setAttribute('aria-label', `${card.name}, ${card.family}, potency ${card.value}${state.selected.has(card.id) ? ', selected' : ''}`);
      button.innerHTML = `<div class="card-band"></div><div class="card-inner"><div class="card-category"><span>${card.family}</span><span>${String(card.rank).padStart(2, '0')}</span></div><div class="component-icon">${card.icon}</div><div class="component-name">${card.name}</div><div class="component-value"><span>POTENCY</span><b>+${card.value}</b></div></div><span class="card-index">${String(index + 1).padStart(2, '0')}</span>`;
      button.addEventListener('click', () => toggleCard(card.id));
      container.appendChild(button);
    });
    if (!state.hand.length) container.innerHTML = '<div class="ledger-empty">The satchel is empty.</div>';
  }
  function renderReceiptChips() {
    const box = $('#receipt-chips');
    const cards = getSelectedCards();
    if (!cards.length) {
      box.innerHTML = '<span class="receipt-chip active">Pair · Sequence · Confluence · Quintessence</span>';
      return;
    }
    box.innerHTML = receiptsFor(cards).map((receipt, index) => `<span class="receipt-chip${index === 0 ? ' best' : ''}">${receipt.icon} ${receipt.short} · ${receipt.mult.toFixed(1)}×</span>`).join('');
  }
  function toggleCard(id) {
    if (state.ended || state.chapterCleared) return;
    if (state.selected.has(id)) state.selected.delete(id);
    else if (state.selected.size < 5) state.selected.add(id);
    else { toast('A recipe can hold up to five ingredients.'); return; }
    render();
  }
  function renderRelics() {
    $('#relic-count').textContent = `${state.relics.length} / 6`;
    const list = $('#relic-list');
    if (!state.relics.length) {
      list.innerHTML = '<div class="empty-relic">No relics yet.<br><span>Find a little magic.</span></div>';
      return;
    }
    list.innerHTML = state.relics.map((relic, index) => `<div class="relic-item"><span class="relic-icon">${relic.icon}</span><div><b>${relic.name}</b><small>${relic.description}</small></div><button class="relic-sell" data-sell-relic="${index}" aria-label="Sell ${relic.name}">SELL</button></div>`).join('');
    list.querySelectorAll('[data-sell-relic]').forEach(button => button.addEventListener('click', () => sellRelic(Number(button.dataset.sellRelic))));
  }
  function renderLedger() {
    const ledger = $('#ledger');
    if (!state.ledger.length) {
      ledger.innerHTML = '<div class="ledger-empty">Your first recipe is waiting to happen.</div>';
      return;
    }
    ledger.innerHTML = state.ledger.map(item => `<div class="ledger-item"><span>${item.icon}</span><small>${item.name}</small><b>¤ ${item.price}</b></div>`).join('');
  }
  function render() {
    const chapter = chapters[state.chapter] || chapters[chapters.length - 1];
    setText('#chapter-number', String(state.chapter + 1).padStart(2, '0'));
    setText('#run-number', `${String(state.chapter + 1).padStart(2, '0')} / 20`);
    const roundKind = $('#round-kind');
    if (roundKind) roundKind.innerHTML = `${chapter.boss ? 'BOSS' : 'ROUND'} <b>${String(state.chapter + 1).padStart(2, '0')}</b>`;
    setText('#boss-mark', chapter.boss ? '♛' : '☾');
    setClass('#boss-mark', 'is-boss', !!chapter.boss);
    setText('#boss-rule', chapter.boss ? `BOSS RULE · ${chapter.rule}` : '');
    $('#boss-rule').classList.toggle('hidden', !chapter.boss);
    $('#chapter-name').textContent = chapter.name;
    $('#chapter-line').textContent = chapter.line;
    $('#target-value').textContent = state.target.toLocaleString();
    $('#score-value').textContent = `¤ ${state.score.toLocaleString()}`;
    $('#progress-fill').style.width = `${Math.min(100, state.score / state.target * 100)}%`;
    $('#coins-value').textContent = `¤ ${state.coins}`;
    $('#brews-value').textContent = `${state.brews} / 3`;
    $('#refines-left').textContent = state.refines;
    $('#deck-count').textContent = state.deck.length;
    $('#selected-count').textContent = state.selected.size;
    $('#selected-label').textContent = state.selected.size === 1 ? 'ingredient chosen' : 'ingredients chosen';
    $('#selection-hint').textContent = state.selected.size ? `${state.selected.size} of 5 selected · click again to remove` : 'Choose up to 5 ingredients';
    $('#brew-button').disabled = !state.selected.size || state.chapterCleared || state.ended;
    $('#discard-button').disabled = !state.selected.size || !state.refines || state.chapterCleared || state.ended;
    renderHand(); renderReceiptChips(); renderRelics(); renderLedger();
    if (state.lastBrew) {
      $('#still-caption-title').textContent = state.lastBrew.receipt.name;
      $('#still-caption-text').textContent = `Bottled at ¤ ${state.lastBrew.price.toLocaleString()}`;
      $('.liquid').style.height = `${Math.min(63, 30 + state.lastBrew.multiplier * 4)}px`;
    } else {
      $('#still-caption-title').textContent = 'Awaiting ingredients';
      $('#still-caption-text').textContent = 'Select a recipe to begin.';
    }
  }
  function satisfiesBossRule(cards) {
    const boss = chapters[state.chapter];
    if (!boss.boss) return true;
    const familiesUsed = new Set(cards.map(card => card.family));
    const familyCounts = cards.reduce((counts, card) => {
      counts[card.family] = (counts[card.family] || 0) + 1;
      return counts;
    }, {});
    if (boss.kind === 'mineral') return cards.some(card => card.family === 'Mineral');
    if (boss.kind === 'sameKind') return Object.values(familyCounts).some(count => count >= 3);
    if (boss.kind === 'uniqueRanks') return cards.length === 5 && new Set(cards.map(card => card.rank)).size === 5;
    if (boss.kind === 'families') return familiesUsed.size >= 4;
    if (boss.kind === 'confluence') return cards.length >= 4 && familiesUsed.size >= 2;
    return true;
  }
  function brew() {
    if (!state.selected.size || state.chapterCleared || state.ended) return;
    const cards = getSelectedCards();
    if (!satisfiesBossRule(cards)) {
      toast(`Boss rule: ${chapters[state.chapter].rule}. Choose a different recipe.`);
      return;
    }
    const result = calculateBrew(cards);
    state.score += result.price;
    state.brews--;
    state.lastBrew = result;
    state.ledger.unshift({ name: result.receipt.short, icon: result.receipt.icon, price: result.price });
    const selectedIds = new Set(cards.map(card => card.id));
    state.hand = state.hand.filter(card => !selectedIds.has(card.id));
    state.discardPile.push(...cards);
    state.selected.clear();
    drawToHand(8);
    render();
    showResult(result);
    if (state.score >= state.target) {
      state.chapterCleared = true;
      window.setTimeout(showChapterClear, 850);
    } else if (state.brews <= 0) {
      state.ended = true;
      window.setTimeout(showGameOver, 700);
    }
  }
  function showResult(result) {
    const area = $('#result-area');
    area.innerHTML = `<div class="result-card"><div><div class="result-tag">✦ POTION CRAFTED · READY FOR MARKET</div><h3>${result.receipt.name}</h3></div><div class="result-math">(${result.potency} potency × ${result.multiplier.toFixed(1)}×)<b>¤ ${result.price.toLocaleString()}</b></div></div>`;
    $('#still-caption-title').textContent = 'A fine distillation';
    $('#still-caption-text').textContent = `${result.receipt.name} is ready for market.`;
  }
  function refine() {
    if (!state.selected.size || !state.refines || state.chapterCleared || state.ended) return;
    const selected = getSelectedCards();
    state.hand = state.hand.filter(card => !state.selected.has(card.id));
    state.discardPile.push(...selected);
    state.selected.clear();
    state.refines--;
    drawToHand(selected.length);
    render();
    toast('Ingredients returned to the satchel. Fresh stock drawn.');
  }
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function showModal(content) {
    $('#modal-content').innerHTML = content;
    $('#modal-backdrop').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    $('#modal-content').querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', closeModal));
  }
  function closeModal() {
    $('#modal-backdrop').classList.add('hidden');
    document.body.style.overflow = '';
  }
  function showHowTo() {
    showModal(`<div class="modal-head"><div><div class="modal-kicker">A FIELD GUIDE FOR THE UNINITIATED</div><h2>Make something marvelous.</h2></div><button class="close-modal" data-close aria-label="Close">×</button></div><div class="instructions"><div class="instruction"><em>01</em><div><b>Choose up to five ingredients</b><p>Each component carries a family and a potency. Matching families and ascending ranks make stronger receipts.</p></div></div><div class="instruction"><em>02</em><div><b>Read your receipt</b><p>Pair, Three of a Kind, Sequence, Confluence and Quintessence each give a different multiplier. The best receipt is highlighted.</p></div></div><div class="instruction"><em>03</em><div><b>Brew for a price</b><p>Potency plus the receipt's bonus, multiplied by its multiplier, becomes the potion's selling price. Reach the chapter's batch value in three brews.</p></div></div><div class="instruction"><em>04</em><div><b>Refine and invest</b><p>Refine twice each chapter to redraw. Earn coin when you clear a chapter, then visit the Night Market for ingredients and relics.</p></div></div></div><div class="modal-actions"><button class="button button-primary" data-close>BACK TO THE STILL ↗</button></div>`);
  }
  function generateMarket() {
    const stockId = `${state.chapter}-${state.marketRefreshes}-${Date.now()}`;
    const ingredients = shuffle(ingredientCatalog).slice(0, 3).map((item, index) => ({ ...item, productId: `i-${stockId}-${index}`, type: 'ingredient', price: 4 + Math.floor(item.value / 8) }));
    const availableRelics = relicCatalog.filter(item => !state.relics.some(owned => owned.kind === item.kind));
    const relics = shuffle(availableRelics).slice(0, 2).map((item, index) => ({ ...item, productId: `r-${stockId}-${index}`, type: 'relic', price: 8 }));
    state.market = [...ingredients, ...relics];
  }
  function showShop() {
    if (!state.market.length) generateMarket();
    const canContinue = state.chapterCleared || state.ended;
    const products = state.market.map(item => {
      const ownedRelic = item.type === 'relic' && state.relics.some(relic => relic.kind === item.kind);
      const fullRelics = item.type === 'relic' && state.relics.length >= 6;
      const bought = item.bought || ownedRelic;
      const disabled = bought || fullRelics || state.coins < item.price;
      const buttonText = bought ? 'SOLD' : fullRelics ? 'FULL' : `¤ ${item.price}`;
      const caption = item.type === 'ingredient' ? `${item.family} · +${item.value} potency · Rank ${item.rank}` : item.description;
      return `<div class="market-item"><div class="market-art" style="color:${item.type === 'ingredient' ? families[item.family].color : '#b68c4e'}">${item.icon}</div><div class="market-info"><b>${item.name}</b><small>${caption}</small></div><button class="buy-button" data-buy="${item.productId}" ${disabled ? 'disabled' : ''}>${buttonText}</button></div>`;
    }).join('');
    const continueButton = canContinue ? `<button class="button button-primary" id="continue-button">${state.chapter >= chapters.length - 1 && state.chapterCleared ? 'COMPLETE THE EXPEDITION ↗' : state.chapterCleared ? 'SET OUT AGAIN ↗' : 'START A NEW EXPEDITION ↗'}</button>` : '';
    const refreshLabel = state.marketRefreshes >= 2 ? 'REFRESH LIMIT REACHED' : `REFRESH · ¤ 3 (${2 - state.marketRefreshes} LEFT)`;
    showModal(`<div class="modal-head"><div><div class="modal-kicker">A QUIET PLACE BETWEEN ROUNDS</div><h2>The Night Market</h2></div><button class="close-modal" data-close aria-label="Close">×</button></div><p>Strange wares, fair-ish prices. Your carried relics work in every batch.</p><div class="market-items">${products}</div><div class="market-footer"><span>YOUR PURSE · ${state.relics.length}/6 RELICS</span><b>¤ ${state.coins}</b></div><div class="modal-actions market-actions"><button class="button button-quiet" id="refresh-market" ${state.marketRefreshes >= 2 || state.coins < 3 ? 'disabled' : ''}>${refreshLabel}</button><button class="button button-quiet" id="manage-relics">RELICS</button><button class="button button-quiet" data-close>BACK</button>${continueButton}</div>`);
    $('#modal-content').querySelectorAll('[data-buy]').forEach(button => button.addEventListener('click', () => buyProduct(button.dataset.buy)));
    $('#refresh-market').addEventListener('click', refreshMarket);
    $('#manage-relics').addEventListener('click', showRelicMenu);
    const continueEl = $('#continue-button');
    if (continueEl) continueEl.addEventListener('click', continueRun);
  }
  function refreshMarket() {
    if (state.marketRefreshes >= 2 || state.coins < 3) return;
    state.coins -= 3;
    state.marketRefreshes++;
    generateMarket();
    showShop();
    toast('The market has new curiosities.');
  }
  function buyProduct(productId) {
    const item = state.market.find(product => product.productId === productId);
    if (!item || item.bought || state.coins < item.price) return;
    if (item.type === 'relic' && state.relics.length >= 6) { toast('Your relic shelf is full. Sell one to make room.'); return; }
    state.coins -= item.price;
    item.bought = true;
    if (item.type === 'ingredient') {
      const card = makeCard(item);
      state.deck.push(card);
      state.discardPile.push(card);
    } else state.relics.push(item);
    render();
    showShop();
    toast(`${item.name} added to your collection.`);
  }
  function finishBossReward() {
    state.market = [];
    state.marketRefreshes = 0;
    if (state.chapter >= chapters.length - 1) showFinalWin();
    else showShop();
  }
  function showBossReward() {
    const round = chapters[state.chapter];
    showModal(`<div class="modal-head"><div><div class="modal-kicker">BOSS REWARD · ROUND ${String(state.chapter + 1).padStart(2, '0')}</div><h2>Choose your reward.</h2></div></div><p>One reward, permanently woven into your expedition.</p><div class="reward-options"><button class="reward-option" data-reward="remove"><span>✂</span><b>Prune the deck</b><small>Remove any 2 components from your collection.</small></button><button class="reward-option" data-reward="rare"><span>✧</span><b>Claim a rare relic</b><small>Take a powerful relic. You may sell one if your shelf is full.</small></button><button class="reward-option" data-reward="boost"><span>✦</span><b>Deepen the essence</b><small>Choose 2 components; each gains +2 potency.</small></button></div><p class="reward-footnote">The defeated rule: ${round.rule}</p>`);
    $('#modal-content').querySelector('[data-reward="remove"]').addEventListener('click', () => showComponentReward('remove'));
    $('#modal-content').querySelector('[data-reward="rare"]').addEventListener('click', showRareReward);
    $('#modal-content').querySelector('[data-reward="boost"]').addEventListener('click', () => showComponentReward('boost'));
  }
  function showComponentReward(mode) {
    const boosting = mode === 'boost';
    const title = boosting ? 'Choose 2 components to strengthen.' : 'Choose 2 components to remove.';
    const selection = state.deck.map(card => `<label class="reward-component"><input type="checkbox" data-card-choice="${card.id}"><span class="component-mini-icon" style="color:${families[card.family].color}">${card.icon}</span><span><b>${card.name}</b><small>${card.family} · Rank ${card.rank} · +${card.value} potency</small></span></label>`).join('');
    showModal(`<div class="modal-head"><div><div class="modal-kicker">BOSS REWARD · COMPONENT SELECTION</div><h2>${title}</h2></div></div><p>Select exactly two components from your deck (${state.deck.length} total).</p><div class="reward-component-list">${selection}</div><div class="reward-selection-footer"><span><b id="reward-selected-count">0</b> / 2 selected</span><button class="button button-primary" id="confirm-component-reward" disabled>${boosting ? 'APPLY POTENCY +2' : 'REMOVE COMPONENTS'}</button></div>`);
    const modal = $('#modal-content');
    const choices = [...modal.querySelectorAll('[data-card-choice]')];
    choices.forEach(input => input.addEventListener('change', () => {
      const checked = choices.filter(choice => choice.checked);
      if (checked.length > 2) input.checked = false;
      const count = choices.filter(choice => choice.checked).length;
      $('#reward-selected-count').textContent = count;
      $('#confirm-component-reward').disabled = count !== 2;
    }));
    $('#confirm-component-reward').addEventListener('click', () => {
      const ids = new Set(choices.filter(choice => choice.checked).map(choice => Number(choice.dataset.cardChoice)));
      if (ids.size !== 2) return;
      if (boosting) {
        state.deck.forEach(card => { if (ids.has(card.id)) card.value += 2; });
        toast('Two components gained +2 potency.');
      } else {
        state.deck = state.deck.filter(card => !ids.has(card.id));
        state.hand = state.hand.filter(card => !ids.has(card.id));
        state.drawPile = state.drawPile.filter(card => !ids.has(card.id));
        state.discardPile = state.discardPile.filter(card => !ids.has(card.id));
        state.selected.clear();
        toast('Two components were removed from your deck.');
      }
      render();
      finishBossReward();
    });
  }
  function showRareReward() {
    if (state.relics.length >= 6) {
      const choices = state.relics.map((relic, index) => `<div class="market-item"><div class="market-art">${relic.icon}</div><div class="market-info"><b>${relic.name}</b><small>${relic.description}</small></div><button class="buy-button" data-reward-sell="${index}">SELL · ¤5</button></div>`).join('');
      showModal(`<div class="modal-head"><div><div class="modal-kicker">RELIC SHELF FULL</div><h2>Make room for a rare relic.</h2></div></div><p>Sell one carried relic for ¤5, then your boss reward will be claimed.</p><div class="market-items">${choices}</div>`);
      $('#modal-content').querySelectorAll('[data-reward-sell]').forEach(button => button.addEventListener('click', () => sellRelic(Number(button.dataset.rewardSell), showRareReward)));
      return;
    }
    const rareKinds = new Set(['lens', 'antler', 'tongs', 'cicada']);
    const owned = new Set(state.relics.map(relic => relic.kind));
    let candidates = relicCatalog.filter(relic => rareKinds.has(relic.kind) && !owned.has(relic.kind));
    if (!candidates.length) candidates = relicCatalog.filter(relic => !owned.has(relic.kind));
    const relic = shuffle(candidates)[0];
    if (!relic) { toast('There are no relics left to claim.'); showBossReward(); return; }
    state.relics.push({ ...relic });
    render();
    toast(`${relic.name} joined your collection.`);
    finishBossReward();
  }
  function showRelicMenu() {
    const entries = state.relics.length ? state.relics.map((relic, index) => `<div class="relic-manage-item"><span class="relic-icon">${relic.icon}</span><div><b>${relic.name}</b><small>${relic.description}</small></div><button class="buy-button" data-sell-menu="${index}">SELL · ¤5</button></div>`).join('') : '<div class="empty-relic">No relics carried yet.<br><span>Find a little magic at the market.</span></div>';
    showModal(`<div class="modal-head"><div><div class="modal-kicker">RELIC COLLECTION · ${state.relics.length} / 6</div><h2>Your keepsakes.</h2></div><button class="close-modal" data-close aria-label="Close">×</button></div><p>Sell a relic for ¤5 to make room for something new. Relics remain active until sold.</p><div class="relic-manage-list">${entries}</div><div class="modal-actions"><button class="button button-primary" data-close>BACK TO THE STILL ↗</button></div>`);
    $('#modal-content').querySelectorAll('[data-sell-menu]').forEach(button => button.addEventListener('click', () => sellRelic(Number(button.dataset.sellMenu), showRelicMenu)));
  }
  function sellRelic(index, callback) {
    if (!Number.isInteger(index) || !state.relics[index]) return;
    const [relic] = state.relics.splice(index, 1);
    state.coins += 5;
    render();
    toast(`${relic.name} sold for ¤5.`);
    if (callback) callback();
  }
  function continueRun() {
    closeModal();
    if (state.ended) {
      resetGame();
      return;
    }
    if (state.chapterCleared && state.chapter >= chapters.length - 1) {
      showFinalWin();
      return;
    }
    if (state.chapterCleared) {
      state.chapter++;
      state.market = [];
      state.marketRefreshes = 0;
      beginChapter();
      toast(`Round ${state.chapter + 1} begins. Your purse is ready.`);
    }
  }
  function showChapterClear() {
    if (state.ended || !state.chapterCleared) return;
    const round = chapters[state.chapter];
    const earned = 10 + (state.chapter + 1) * 2;
    state.coins += earned;
    const final = state.chapter === chapters.length - 1;
    const title = round.boss ? 'The boss is vanquished.' : final ? 'The great work.' : 'A batch well made.';
    const copy = round.boss ? `You mastered the rule: ${round.rule}. Claim a reward before returning to the market.` : final ? 'The old formula glows in the glass. You have completed all twenty rounds.' : 'Your potion finds a buyer before the glass has cooled. The road continues.';
    showModal(`<div class="chapter-win"><div class="win-seal">${round.boss ? '♛' : '✳'}</div><div class="modal-kicker">ROUND ${String(state.chapter + 1).padStart(2, '0')} ${round.boss ? 'BOSS DEFEATED' : 'CLEARED'}</div><h2>${title}</h2><p>${copy}</p><div class="win-stats"><div><b>¤ ${state.score.toLocaleString()}</b><span>BATCH VALUE</span></div><div><b>+¤ ${earned}</b><span>EXPEDITION COIN</span></div></div><div class="modal-actions"><button class="button button-primary" id="round-clear-continue">${round.boss ? 'CHOOSE BOSS REWARD ↗' : final ? 'COMPLETE THE EXPEDITION ↗' : 'VISIT NIGHT MARKET ↗'}</button></div></div>`);
    $('#round-clear-continue').addEventListener('click', () => {
      if (round.boss) showBossReward();
      else if (final) showFinalWin();
      else showShop();
    });
  }
  function showFinalWin() {
    showModal(`<div class="chapter-win"><div class="win-seal">☼</div><div class="modal-kicker">THE LAST GREAT BATCH · 20 ROUNDS</div><h2>Master of the still.</h2><p>Twenty rounds, five bosses, countless curious ingredients, one legendary elixir. The alchemical arts are yours to keep.</p><div class="win-stats"><div><b>${state.relics.length}</b><span>RELICS FOUND</span></div><div><b>${state.deck.length}</b><span>COMPONENTS KEPT</span></div></div><div class="modal-actions"><button class="button button-primary" id="new-run">BEGIN A NEW EXPEDITION ↗</button></div></div>`);
    $('#new-run').addEventListener('click', resetGame);
  }
  function showGameOver() {
    showModal(`<div class="chapter-win"><div class="win-seal" style="background:#f2e7db;color:#bd795c">⌁</div><div class="modal-kicker">THE STILL HAS GONE QUIET</div><h2>Not quite the formula.</h2><p>Your last batch came to ¤ ${state.score.toLocaleString()} of ¤ ${state.target.toLocaleString()}. A good alchemist learns as much from the dregs.</p><div class="win-stats"><div><b>CHAPTER ${state.chapter + 1}</b><span>EXPEDITION ENDED</span></div><div><b>¤ ${state.coins}</b><span>COIN REMAINING</span></div></div><div class="modal-actions"><button class="button button-primary" id="restart-run">TRY A NEW FORMULA ↗</button></div></div>`);
    $('#restart-run').addEventListener('click', resetGame);
  }
  function resetGame() {
    closeModal();
    nextId = 1;
    state.chapter = 0; state.coins = 8; state.relics = []; state.deck = startingDeck();
    state.ended = false; state.chapterCleared = false; state.market = [];
    $('#result-area').innerHTML = '';
    beginChapter();
  }
  $('#brew-button').addEventListener('click', brew);
  $('#discard-button').addEventListener('click', refine);
  $('#open-shop').addEventListener('click', showShop);
  $('#relic-menu-button').addEventListener('click', showRelicMenu);
  $('#help-button').addEventListener('click', showHowTo);
  $('#modal-backdrop').addEventListener('click', (event) => { if (event.target === $('#modal-backdrop')) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('#modal-backdrop').classList.contains('hidden')) closeModal(); });

  state.deck = startingDeck();
  beginChapter();
})();
