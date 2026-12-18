/* Hyphal Health Co. | Faro Digital Studio */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const icon = (id) => '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  const categories = {
    tinctures: ['Tinctures', 'daily-support'],
    teas: ['Teas', 'sips-and-mixes'],
    pantry: ['Snacks & Pantry', 'foods'],
    pets: ['Pets', 'pets'],
    goods: ['Goods', 'goods'],
  };
  const species = {
    'lions-mane': 'Lion’s Mane',
    cordyceps: 'Cordyceps',
    reishi: 'Reishi',
    'turkey-tail': 'Turkey Tail',
    chaga: 'Chaga',
  };
  const current = $('.category')?.dataset.category;
  const home = current ? 'index.html' : '';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const detail = $('#detail');
  const form = $('#inquiry');
  let activeFilter = '';
  // Production-only GA4. Never put entered form values into analytics.
  function track(event, props) {
    window.gtag?.('event', event, props);
  }
  if (/^(www\.)?hyphalhealth\.com$/.test(location.hostname)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-621JZNRK00';
    document.head.append(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    gtag('js', new Date());
    gtag('config', 'G-621JZNRK00');
  }
  function mobileMenu(open) {
    $('#nav').classList.toggle('open', open);
    $('.toggle').setAttribute('aria-expanded', open);
    $('.toggle use').setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  function subMenu(open) {
    $('#sub').hidden = !open;
    $('.chev').setAttribute('aria-expanded', open);
  }
  $('.toggle').onclick = () => mobileMenu(!$('#nav').classList.contains('open'));
  $('.chev').onclick = () => subMenu($('#sub').hidden);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!$('#sub').hidden) {
      subMenu(false);
      $('.chev').focus();
    } else if ($('#nav').classList.contains('open')) {
      mobileMenu(false);
      $('.toggle').focus();
    }
  });
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!e.target.closest('.submenu') || link) subMenu(false);
    if (!e.composedPath().includes($('.head')) || link) mobileMenu(false);
    if (link?.href.startsWith(storeURL + '/')) {
      track('square_click', {
        destination: link.pathname,
        ...(link.dataset.offerKey ? { offer_key: link.dataset.offerKey } : {}),
      });
    }
    const btn = e.target.closest('[data-item]');
    if (btn) showItem(btn.dataset.item);
    if (link && detail.open && !link.href.startsWith(storeURL + '/')) detail.close();
    if (link && link.getAttribute('href')?.startsWith('#') && link.hash === location.hash) {
      e.preventDefault();
      route(true);
    }
  });
  $('.head').addEventListener('focusout', (e) => {
    if (e.relatedTarget && !$('.head').contains(e.relatedTarget)) {
      subMenu(false);
      mobileMenu(false);
    }
  });

  function card(item) {
    const opt = item.options.reduce((a, b) => (a.priceCents <= b.priceCents ? a : b));
    const portrait = item.photo.includes('-fl-oz') && item.id !== 'duo' ? ' portrait' : '';
    return (
      '<button class="card" data-item="' +
      item.id +
      '" aria-haspopup="dialog">' +
      '<span class="photo"><img class="' +
      portrait +
      '" src="assets/img/' +
      item.photo +
      '.webp" alt="" loading="lazy">' +
      '<svg class="icon quick" aria-hidden="true"><use href="#i-plus"/></svg></span>' +
      '<span class="cardline"><strong>' +
      item.name +
      '</strong><span class="price">' +
      (item.options.length > 1 ? '<small>From </small>' : '') +
      '$' +
      displayUSD(opt.priceCents) +
      '</span></span>' +
      '<span class="meta">' +
      item.notes +
      '</span></button>'
    );
  }
  function collection(filter) {
    if (!Object.hasOwn(categories, filter) && filter !== 'all') filter = 'featured';
    if (activeFilter === filter) return;
    activeFilter = filter;
    const list =
      filter === 'featured'
        ? products.slice(0, 4)
        : filter === 'all'
          ? products
          : products.filter((p) => p.category === filter);
    $('#cards').innerHTML = list.map(card).join('');
    $('#results').textContent = list.length + ' products shown';
    if (filter === 'goods' && !current) {
      $('#cards').insertAdjacentHTML(
        'beforeend',
        '<aside class="promo"><div><h3>On the workbench</h3><p>Shirts, keychains and bookmarks are in the works.</p><a class="btn" href="' +
          home +
          '#contact/goods">' +
          icon('tag') +
          'Get merch updates</a></div><img src="assets/img/fungi-2.webp" alt=""></aside>',
      );
    }
    if (current) return;
    $$('[data-filter]').forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.filter === filter));
    const cat = Object.hasOwn(categories, filter) ? categories[filter] : null;
    const action = cat
      ? '<a class="btn" href="' + cat[1] + '.html">Explore ' + cat[0] + '</a>'
      : filter === 'featured'
        ? '<button data-all class="btn">' + icon('grid') + 'View all products</button>'
        : '<a class="btn" href="' + storeURL + '/s/shop">' + icon('bag') + 'Shop on Square</a>';
    $('#collectionAction').innerHTML =
      action + '<a class="text-link" href="#wholesale">' + icon('store') + 'Wholesale inquiries</a>';
    $('[data-all]')?.addEventListener('click', () => {
      selectFilter('all');
      go('products');
      $('[data-filter="all"]').focus({ preventScroll: true });
    });
  }
  function selectFilter(filter) {
    collection(filter);
    history.replaceState(null, '', '#products/' + filter);
    track('filter_products', { category: filter });
  }
  $$('[data-filter]').forEach((b) => (b.onclick = () => selectFilter(b.dataset.filter)));
  function showItem(id, initialSize = 0) {
    let selection = 0;
    const item = products.find((p) => p.id === id);
    if (!item) return;
    const cat = categories[item.category];
    const extras = item.species
      .map((s) => '<a class="text-link" href="' + home + '#research/' + s + '">' + species[s] + '</a>')
      .join(' · ');
    const sizes =
      item.options.length === 1
        ? '<strong>' + item.options[0].size + '</strong>'
        : item.options
            .map((s, i) => '<button class="pill" data-choice="' + i + '">' + s.size + '</button>')
            .join('');
    $('#detailBody').innerHTML =
      '<img class="detail-img" alt="' +
      item.name +
      ' product photo or label">' +
      '<div class="detail-info"><a class="kicker" href="' +
      cat[1] +
      '.html">' +
      cat[0] +
      '</a>' +
      '<h2 id="item-title">' +
      item.name +
      '</h2><p>' +
      item.description +
      '</p>' +
      (item.extra ? '<p><strong>' + item.extra + '</strong></p>' : '') +
      '<div class="pills" role="group" aria-label="Package size">' +
      sizes +
      '</div>' +
      '<a class="btn" id="order"></a><small>Square confirms price, stock and delivery options.</small>' +
      (extras ? '<div class="species-links">Field guide · ' + extras + '</div>' : '') +
      '<div class="item-tools"><a class="text-link" id="ask" href="' +
      home +
      '#contact/product/' +
      id +
      '">Ask about this product</a><button type="button" class="text-link" id="share">' +
      icon('link') +
      'Copy link</button></div><small id="share-status" role="status"></small></div>';
    function size(n) {
      selection = n;
      $('#share-status').textContent = '';
      const opt = item.options[n];
      $('.detail-img').src = 'assets/img/store/' + opt.key + '.webp';
      $$('#detail [data-choice]').forEach((el, i) => el.setAttribute('aria-pressed', i === n));
      $('#order').href = squareItemURL(opt);
      $('#order').dataset.offerKey = opt.key;
      $('#order').innerHTML =
        icon('bag') +
        (id === 'chips' ? 'Check stock' : 'Shop') +
        ' on Square · $' +
        displayUSD(opt.priceCents);
    }
    $$('[data-choice]').forEach((el) => (el.onclick = () => size(Number(el.dataset.choice))));
    $('#share').onclick = async () => {
      const uri = new URL('index.html', location.href);
      uri.hash = 'item/' + id + '/' + item.options[selection].key;
      const status = $('#share-status');
      try {
        await navigator.clipboard.writeText(uri.href);
        status.textContent = 'Product link copied.';
      } catch {
        status.textContent = uri.href;
      }
    };
    size(item.options[initialSize] ? initialSize : 0);
    detail.showModal();
    detail.scrollTop = 0;
    track('product_open', { item_id: id });
  }
  $('.dismiss').onclick = () => detail.close();
  detail.addEventListener('close', () => {
    if (location.hash.startsWith('#item/'))
      history.replaceState(null, '', location.pathname + location.search);
  });
  detail.addEventListener('click', (e) => {
    if (e.target === detail) detail.close();
  });

  // Each topic gets a separate field set. Switching topics keeps drafts in memory.
  const introductions = {
    wholesale: 'Tell us about your shop, what you’d like to stock, and when you’d like it on the shelf.',
    speaking:
      'Planning a talk or workshop? Share a little about the audience and the questions they’re bringing.',
    partners: 'Let’s talk about a shared project, from a new recipe to a field trip or a podcast episode.',
    markets: 'Tell us where to set up the booth, who’s coming, and what makes your market special.',
    goods: 'Get the first look at new Hyphal shirts, keychains, bookmarks and other small runs.',
    product:
      'Ask about ingredients, a specific batch, or an order. The product name helps us find the right answer.',
    general: 'Have a mushroom question, a suggestion, or a story from the market? Send it our way.',
  };
  const topics = {
    wholesale: [
      'Wholesale inquiry',
      'Request wholesale details',
      'Tell us about your customers, quantities and ideal first order.',
      [
        ['business', 'Business', 'text', true],
        ['location', 'City & state', 'text', true],
        [
          'type',
          'Business type',
          ['Retail shop', 'Café or restaurant', 'Wellness practice', 'Pet shop', 'Distributor', 'Other'],
        ],
        [
          'interest',
          'Product interest',
          ['Tinctures', 'Teas', 'Snacks & Pantry', 'Pets', 'Goods', 'A mix of products'],
        ],
        [
          'volume',
          'Opening order',
          [
            'Samples first',
            'Under 24 units',
            '24 to 49 units',
            '50 to 99 units',
            '100+ units',
            'Still deciding',
          ],
        ],
        ['timing', 'Timing', ['This month', 'Next month', 'Next quarter', 'Just exploring']],
      ],
    ],
    speaking: [
      'Speaking request',
      'Send speaking request',
      'What should your audience take away from the talk?',
      [
        ['host', 'Organization or event', 'text', true],
        ['venue', 'City or online', 'text', true],
        ['date', 'Event date', 'date'],
        ['audience', 'Audience size', ['Under 25', '25 to 75', '76 to 150', '150+', 'TBD']],
        [
          'subject',
          'Topic',
          [
            'Functional mushrooms',
            'Growing mushrooms',
            'Food & farming',
            'Mushroom research',
            'Custom topic',
          ],
        ],
        ['budget', 'Speaker budget', 'text'],
      ],
    ],
    partners: [
      'Partnership inquiry',
      'Propose a partnership',
      'What would you like to make or explore together?',
      [
        ['organization', 'Organization or name', 'text', true],
        ['link', 'Website or social handle', 'text'],
        [
          'project',
          'Partnership type',
          [
            'Product collaboration',
            'Research or education',
            'Community project',
            'Media or podcast',
            'Art & design',
            'Other',
          ],
        ],
        ['timeline', 'Proposed timing', 'text'],
      ],
    ],
    markets: [
      'Market invitation',
      'Send invitation',
      'Include market hours, booth details and setup requirements.',
      [
        ['event', 'Event name', 'text', true],
        ['venue', 'Venue & city', 'text', true],
        ['date', 'Event date', 'date'],
        ['fee', 'Vendor fee', 'text'],
      ],
    ],
    goods: [
      'Merch updates',
      'Keep me posted',
      '',
      [
        [
          'merch',
          'I’m interested in',
          ['All merch', 'Apparel', 'Keychains', 'Bookmarks', 'Other small goods'],
          true,
        ],
        ['idea', 'What would you like to see?', 'text'],
      ],
    ],
    product: [
      'Product question',
      'Send question',
      'What would you like to know? For existing orders, leave out payment information.',
      [
        ['item', 'Product', [...products.map((p) => p.name), 'Other or undecided'], true],
        ['reference', 'Order or batch number', 'text'],
      ],
    ],
    general: ['Get in touch', 'Send message', 'What’s on your mind?', []],
  };
  let activeTopic = '';
  const drafts = {};
  const escapeHtml = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  function field([key, label, type, required]) {
    const attr = ' name="' + key + '"' + (required ? ' required' : '');
    const opts = Array.isArray(type);
    const control = opts
      ? '<select' +
        attr +
        '><option value="">Choose…</option>' +
        type.map((v) => '<option>' + escapeHtml(v) + '</option>').join('') +
        '</select>'
      : '<input' + attr + ' type="' + type + '" maxlength="160">';
    return '<label>' + label + (required ? '' : ' <small>(optional)</small>') + control + '</label>';
  }
  function inquiry(key, id) {
    if (!Object.hasOwn(topics, key)) key = 'general';
    const [title, send, hint, fields] = topics[key];
    if (activeTopic !== key) {
      if (activeTopic && !$('form button').disabled)
        drafts[activeTopic] = Object.fromEntries(new FormData(form));
      activeTopic = key;
      $('#topic').value = key;
      $$('[data-topic]').forEach((a) =>
        a.dataset.topic === key ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
      );
      $('#form-title').innerHTML = icon(
        document
          .querySelector('[data-topic="' + key + '"] use')
          .getAttribute('href')
          .slice(3),
      );
      $('#form-title').append(document.createTextNode(title));
      $('#topic-copy').textContent = introductions[key];
      form.dataset.activeTopic = key;
      $('#fields').innerHTML =
        fields.map(field).join('') +
        (key === 'goods'
          ? '<label class="wide consent"><input type="checkbox" name="consent" required value="yes">Email me about new Hyphal merchandise. I can opt out by replying at any time.</label>'
          : '');
      $('#fields').hidden = !fields.length;
      $('#messageField').hidden = key === 'goods';
      const msg = $('textarea');
      msg.disabled = key === 'goods';
      msg.placeholder = hint;
      msg.value = '';
      $('form button').textContent = send;
      $('#status').textContent = '';
      Object.entries(drafts[key] || {}).forEach(([name, value]) => {
        const input = form.elements.namedItem(name);
        if (input && !['email', 'name', 'topic', '_honeypot', 'consent'].includes(name)) input.value = value;
      });
    }
    const selected = products.find((p) => p.id === id);
    if (key === 'product' && selected) form.elements.namedItem('item').value = selected.name;
  }
  if (form) {
    $('#topic').value = 'general';
    $('.topic-select').hidden = true;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!form.reportValidity() || form.elements._honeypot.value) return;
      const button = $('form button'),
        status = $('#status'),
        key = activeTopic;
      if (button.disabled) return;
      const payload = Object.fromEntries(new FormData(form));
      payload._email = { subject: 'Hyphal Health | ' + topics[key][0] };
      payload.topic = topics[key][0];
      button.disabled = true;
      form.querySelectorAll('input,select,textarea').forEach((el) => (el.disabled = true));
      button.textContent = 'Sending…';
      status.textContent = '';
      status.className = '';
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 18000);
      try {
        const r = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        if (!r.ok) throw new Error('Submission failed');
        if (activeTopic === key) {
          form.reset();
          $('#topic').value = key;
          status.textContent =
            key === 'goods'
              ? 'Thanks! Your merch update request is in.'
              : 'Thanks! Your message is in. Look for a reply from Hyphal.';
        } else {
          status.textContent = topics[key][0] + ' sent.';
        }
        delete drafts[key];
        track('generate_lead', { topic: key });
      } catch {
        status.className = 'error';
        status.textContent =
          'Couldn’t confirm delivery. Please try again or message @hyphalhealth on Instagram.';
      } finally {
        clearTimeout(timer);
        button.disabled = false;
        form.querySelectorAll('input,select,textarea').forEach((el) => (el.disabled = false));
        $('textarea').disabled = activeTopic === 'goods';
        button.textContent = topics[activeTopic][1];
      }
    };
  }
  function go(section) {
    if (section === 'contact' && matchMedia('(max-width:760px)').matches && location.hash !== '#contact') {
      $('.topic-list').scrollIntoView({ block: 'start' });
      return;
    }
    document.getElementById(section)?.scrollIntoView({ block: 'start' });
  }
  function study(id) {
    if (!Object.hasOwn(species, id)) id = 'lions-mane';
    $$('[data-study]').forEach((a) =>
      a.dataset.study === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
    );
    $$('[data-entry]').forEach((a) => {
      a.hidden = a.dataset.entry !== id;
      if (a.hidden) a.querySelectorAll('details').forEach((note) => (note.open = false));
    });
  }
  function route(move) {
    let [section, choice, id] = location.hash.slice(1).split('/');
    if (current) {
      collection(current);
      return;
    }
    if (!activeFilter || section === 'products') collection(section === 'products' ? choice : 'featured');
    if (section === 'why-mushrooms') section = 'research';
    if (section === 'wholesale') {
      section = 'contact';
      choice = 'wholesale';
    }
    if (!activeTopic || section === 'contact') inquiry(section === 'contact' ? choice : 'wholesale', id);
    if (!$('.entry[hidden]') || section === 'research') study(choice);
    if (section === 'research' && Object.hasOwn(species, choice)) track('read_research', { species: choice });
    if (section === 'item') {
      const item = products.find((p) => p.id === choice);
      if (item && !detail.open) {
        // The first release shared numeric option positions. Keep those links working.
        const option = item.options.findIndex((o) => o.key === id);
        const oldPosition = /^[1-9][0-9]*$/.test(id || '') ? Number(id) - 1 : 0;
        showItem(choice, option >= 0 ? option : oldPosition);
      }
      return;
    }
    if (detail.open) detail.close();
    if (move && section) go(section);
  }
  route(false);
  window.addEventListener('hashchange', () => route(true));
  if (!current && location.hash) requestAnimationFrame(() => route(true));

  if (current) return;
  // Glints stay aligned with the reflection in the photograph across responsive crops.
  const reflections = $('.reflections');
  if (reflections && !reduced.matches) {
    for (let i = 0; i < 23; i++) {
      const glint = document.createElement('i');
      const depth = i / 23;
      glint.style.left = 50 + Math.sin(i * 7.46) * (10 + depth * 23) + '%';
      glint.style.top = depth * 99 + '%';
      glint.style.width = 3 + depth * 10 + (i % 4) * 2 + '%';
      glint.style.animationDelay = -i * 1.66 + 's';
      glint.style.animationDuration = 2 + (i % 5) * 0.36 + 's';
      reflections.append(glint);
    }
  }
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);
  const svg = (box, body) => '<svg viewBox="' + box + '" aria-hidden="true">' + body + '</svg>';
  // Spore print. Uneven radii, fine radial ridges and a scattering of spores.
  const radial = [];
  for (let n = 0; n < 158; n++) {
    const a = (n * 2 * Math.PI) / 158,
      r = 131 + 5 * Math.sin(a * 4) + 8 * Math.cos(3 * a);
    const start = rand(28, 76),
      end = r - rand(-2, 14);
    radial.push(
      '<path transform="rotate(' +
        (n * 360) / 158 +
        ')" stroke-width="' +
        rand(0.45, 1.75) +
        '" d="M' +
        start +
        ' 0 Q' +
        (start + 38) +
        ' 6 ' +
        end +
        ' 0"/>',
    );
    if (n % 2 === 1)
      radial.push(
        '<circle cx="' +
          Math.cos(a) * r * 1.08 +
          '" cy="' +
          Math.sin(a) * r * 1.08 +
          '" r="' +
          rand(0.35, 1.6) +
          '"/>',
      );
  }
  $('.prints').innerHTML = svg('-161 -161 322 322', radial.join(''));
  // A trio of ink caps beneath the FAQ. Stems and gills draw into place.
  function mushroom(x, y, angle, scale, delay) {
    let gills = '';
    for (let i = -5; i <= 5; i++)
      gills +=
        '<path d="M' + i * 1.1 + ' -36 Q' + i * 4 + ' -30 ' + i * 5.5 + ' ' + (-44 + i * i * 0.32) + '"/>';
    return (
      '<g transform="translate(' +
      x +
      ' ' +
      y +
      ') rotate(' +
      angle +
      ') scale(' +
      scale +
      ')" style="--delay:' +
      delay +
      's">' +
      '<path d="M-5 0Q-7 -4 -3 -16T-4 -38L4 -38Q6 -32 5 -23T5 -10L7 0 M-1 -4Q3 -16 0 -24"/>' +
      '<path d="M-32 -37 Q-16 -52 31 -38 C24 -49 14 -62 2 -63 S-29 -53 -32 -37 Z M-32 -37Q-25 -32 -5 -31M5 -31Q26 -33 31 -38M-20 -48 Q-16 -53 -8 -56M-11 -51Q-9 -53 -4 -54M19 -46L22 -43"/>' +
      gills +
      '</g>'
    );
  }
  $('.sprouts').innerHTML = svg(
    '0 0 249 94',
    '<path d="M0 85Q53 82 85 84T160 84T249 85M37 88h24m75 0h52M7 81h11M208 81h20M64 83q3 -9 -7 -19m10 16q0 -14 9 -22m-4 21 5 -8M169 82q0 -13 16 -25M180 81q4 -7 11 -8"/>' +
      mushroom(94, 83, -14, 0.7, 0.18) +
      mushroom(121, 83, 6, 1.12, 0) +
      mushroom(148, 83, 21, 0.58, 0.35) +
      '<path d="M88 23v10M83 28h10M162 12v7m-3.5 -3.5h7M51 42v6m-3 -3h6"/>',
  );
  $$('.sprouts path').forEach((path) => path.setAttribute('pathLength', '1'));
  if (reduced.matches) return;
  $$('.spores').forEach((host, i) => {
    for (let n = 0; n < (i === 0 ? 36 : 15); n++) {
      const spore = document.createElement('i');
      spore.style.cssText =
        '--x:' +
        rand(i === 0 ? 18 : 5, 98) +
        '%;--y:' +
        rand(0, i === 0 ? 80 : 25) +
        '%;--dx:' +
        rand(-50, 60) +
        'px;--r:' +
        rand(1.1, 3.3) +
        'px;--t:' +
        rand(6, 15) +
        's;--d:' +
        rand(-17, 0) +
        's';
      host.append(spore);
    }
  });
  // Follow the tangent of each parent filament. Side shoots ease away from that
  // tangent and start growing only when their parent reaches the junction.
  const strands = [],
    tips = [];
  let seed = 132;
  function jitter(min, max) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return min + ((max - min) * seed) / 4294967296;
  }
  function along([x, y], theta, distance) {
    return [x + distance * Math.cos(theta), y + distance * Math.sin(theta)];
  }
  const point = (xy) => xy.map((x) => x.toFixed(1)).join(' ');
  function filament(origin, angle, length, depth, start, turn = 0) {
    const direction = angle + turn + jitter(-0.2, 0.2);
    const endAngle = direction + jitter(-0.43, 0.43) + turn * 0.25;
    const end = along(origin, direction, length);
    const p1 = along(origin, angle + turn * 0.18, length * 0.36);
    const p2 = along(end, endAngle, -length * 0.33);
    const duration = length / 112;
    const timing = '--delay:' + start.toFixed(3) + 's;--duration:' + duration.toFixed(3) + 's';
    strands.push(
      '<path pathLength="1" style="' +
        timing +
        '" stroke-width="' +
        (0.42 + 0.18 * depth).toFixed(2) +
        '" d="M' +
        point(origin) +
        ' C' +
        point(p1) +
        ' ' +
        point(p2) +
        ' ' +
        point(end) +
        '"/>',
    );
    const next = start + duration;
    if (depth > 0) {
      const side = jitter(0, 1) < 0.5 ? -1 : 1;
      filament(end, endAngle, length * jitter(0.72, 0.88), depth - 1, next, -side * jitter(0.07, 0.22));
      filament(end, endAngle, length * jitter(0.55, 0.8), depth - 1, next, side * jitter(0.48, 0.93));
    } else if (jitter(0, 1) > 0.62) {
      tips.push(
        '<circle cx="' +
          end[0].toFixed(1) +
          '" cy="' +
          end[1].toFixed(1) +
          '" r="' +
          jitter(0.95, 2.3).toFixed(1) +
          '" style="--delay:' +
          next.toFixed(2) +
          's"/>',
      );
    }
  }
  [-2.96, -2.58, -2.12, -1.69, -1.31, -0.86, -0.4, -0.08].forEach((angle, i) =>
    filament([358, 410], angle, jitter(88, 107), 4, i * 0.105),
  );
  $('.network').innerHTML = svg('0 0 650 422', strands.join('') + tips.join(''));
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          e.target.classList.toggle('in-view', e.isIntersecting);
          if (e.isIntersecting && e.target.classList.contains('network')) e.target.classList.add('grown');
        }),
      { rootMargin: '45px' },
    );
    for (const el of $$('.network,.sprouts,.valley,.colony,.prints,.hero')) watcher.observe(el);
    document.body.classList.add('observed');
  }
})();
