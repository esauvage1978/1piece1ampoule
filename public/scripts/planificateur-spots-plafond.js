(function () {
  var ROOMS = {
    salon: { lux: 175, k: 1.85, kelvin: '2700–3000 K', ip: 'IP20', l: 5, w: 4, bath: false, label: 'Salon' },
    cuisine: { lux: 300, k: 1.75, kelvin: '4000 K', ip: 'IP44', l: 4, w: 3, bath: false, label: 'Cuisine' },
    sdb: { lux: 300, k: 1.9, kelvin: '3000–4000 K', ip: 'IP44 min.', l: 2.5, w: 2, bath: true, label: 'Salle de bain' },
    couloir: { lux: 125, k: 1.7, kelvin: '3000 K', ip: 'IP20', l: 6, w: 1.4, bath: false, label: 'Couloir' },
    bureau: { lux: 500, k: 1.8, kelvin: '4000 K', ip: 'IP20', l: 4, w: 3, bath: false, label: 'Bureau / Atelier', en12464: true },
    chambre: { lux: 125, k: 1.85, kelvin: '2700–3000 K', ip: 'IP20', l: 4, w: 3.5, bath: false, label: 'Chambre' },
  };

  var state = { room: 'salon' };
  var MIN_WALL = 0.45;

  function el(id) { return document.getElementById(id); }
  function num(v) { return Math.min(12, Math.max(1.5, parseFloat(String(v).replace(',', '.')) || 1.5)); }
  function cm(m) { return Math.round(m * 100); }
  function beamDeg() {
    var r = document.querySelector('input[name="psp-beam"]:checked');
    return r ? parseInt(r.value, 10) : 60;
  }

  function pickGrid(L, W, totalLm) {
    var best = null;
    var scoreBest = Infinity;
    for (var rows = 1; rows <= 10; rows++) {
      for (var cols = 1; cols <= 10; cols++) {
        var ex = L / cols;
        var ey = W / rows;
        if (ex / 2 < MIN_WALL - 1e-4 || ey / 2 < MIN_WALL - 1e-4) continue;
        var n = rows * cols;
        var lmSpot = totalLm / n;
        if (lmSpot < 220 || lmSpot > 950) continue;
        var score = Math.abs(lmSpot - 520) + Math.abs((ex + ey) / 2 - 1.35) * 40;
        if (score < scoreBest) {
          scoreBest = score;
          best = { rows: rows, cols: cols, ex: ex, ey: ey, mx: ex / 2, my: ey / 2, n: n, lmSpot: lmSpot };
        }
      }
    }
    if (!best) {
      var rows = 1, cols = 1;
      best = { rows: rows, cols: cols, ex: L, ey: W, mx: L / 2, my: W / 2, n: 1, lmSpot: totalLm };
    }
    return best;
  }

  function spotPositions(L, W, grid) {
    var pts = [];
    var idx = 1;
    for (var r = 0; r < grid.rows; r++) {
      for (var c = 0; c < grid.cols; c++) {
        pts.push({
          x: grid.mx + c * grid.ex,
          y: grid.my + r * grid.ey,
          id: 'S' + idx++,
        });
      }
    }
    return pts;
  }

  function bathZoneAt(x, y, showerType) {
    var headX = 0.6;
    var headY = 0.4;
    if (showerType === 'receveur') {
      if (x >= 0 && x <= 1.2 && y >= 0 && y <= 0.8) return 1;
      if (x >= -0.6 && x <= 1.8 && y >= -0.6 && y <= 1.4) return 2;
      return -1;
    }
    var dx = x - headX;
    var dy = y - headY;
    var d = Math.sqrt(dx * dx + dy * dy);
    /* Plafond : pas de volume 0 (réservé au volume intérieur receveur / baignoire) */
    if (d <= 1.2) return 1;
    if (d <= 1.8) return 2;
    return -1;
  }

  function spotVolume(vol, heightM) {
    if (heightM > 2.25) return { zone: 'hors', above: true };
    if (vol === 0) return { zone: '0', above: false };
    if (vol === 1) return { zone: '1', above: false };
    if (vol === 2) return { zone: '2', above: false };
    return { zone: 'hors', above: false };
  }

  function ipForSpot(meta, room, bath, volInfo) {
    if (!bath) return { ip: ROOMS[room].ip, cls: 'Classe I / II', badge: 'ok' };
    if (volInfo.zone === '0' || volInfo.zone === '1') {
      return { ip: 'TBTS 12 V · IPX4–7', cls: 'Classe III · transfo hors volumes', badge: 'warn' };
    }
    if (volInfo.zone === '2') {
      return { ip: 'IPX4 min.', cls: 'Classe II ou TBTS III', badge: 'info' };
    }
  if (volInfo.above) {
      return { ip: 'IP44 conseillé', cls: 'Classe I / II (> 2,25 m)', badge: 'ok' };
    }
    return { ip: 'IP44 plafond', cls: 'Classe I / II', badge: 'ok' };
  }

  function drawSvg(L, W, grid, pts, roomCfg, heightM, showCones) {
    var pad = 50;
    var scale = Math.min(400 / L, 300 / W);
    var innerW = L * scale;
    var innerH = W * scale;
    var ox = pad + 30;
    var oy = pad + 20;
    var svg = el('psp-svg');
    if (!svg) return '';
    var html = '';
    html += '<rect x="0" y="0" width="520" height="420" fill="#fafaf9"/>';
    html += '<rect x="' + ox + '" y="' + oy + '" width="' + innerW + '" height="' + innerH + '" fill="#f5f5f4" stroke="#292524" stroke-width="2"/>';

    if (roomCfg.bath) {
      var st = el('psp-shower').value;
      el('psp-legend').classList.remove('hidden');
      el('psp-legend').innerHTML =
        '<p class="font-semibold text-stone-800">Légende volumes NF C 15-100</p>' +
        '<ul class="mt-1 grid gap-1 sm:grid-cols-2">' +
        '<li><span class="inline-block h-3 w-3 rounded bg-blue-900"></span> Volume 0 — IPX7 · TBTS ≤ 12 V (III)</li>' +
        '<li><span class="inline-block h-3 w-3 rounded bg-blue-600"></span> Volume 1 — IPX4 min. · TBTS ≤ 12 V (III)</li>' +
        '<li><span class="inline-block h-3 w-3 rounded bg-cyan-200"></span> Volume 2 — IPX4 · Classe II / TBTS III</li>' +
        '<li><span class="inline-block h-3 w-3 rounded bg-stone-100 border border-stone-300"></span> Hors volume — IP44 plafond conseillé</li></ul>';

      if (st === 'receveur') {
        var ry = oy + innerH - 0.8 * scale;
        html += '<rect x="' + ox + '" y="' + ry + '" width="' + (1.2 * scale) + '" height="' + (0.8 * scale) + '" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="1.5"/>';
        html += '<rect x="' + (ox + 0.1 * scale) + '" y="' + (ry + 0.1 * scale) + '" width="' + (1.0 * scale) + '" height="' + (0.6 * scale) + '" fill="rgba(30,58,138,0.55)" stroke="#1e3a8a" stroke-width="1"/>';
        html += '<text x="' + (ox + 0.6 * scale) + '" y="' + (ry + 0.45 * scale) + '" text-anchor="middle" font-size="8" fill="#fff" font-weight="bold">Vol.0</text>';
        html += '<rect x="' + (ox - 0.6 * scale) + '" y="' + (oy + innerH - 1.4 * scale) + '" width="' + (2.4 * scale) + '" height="' + (1.4 * scale) + '" fill="rgba(103,232,249,0.25)" stroke="#06b6d4"/>';
      } else {
        var cx = ox + 0.6 * scale;
        var cy = oy + innerH - 0.4 * scale;
        html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (0.35 * scale) + '" fill="rgba(30,58,138,0.55)" stroke="#1e3a8a"/>';
        html += '<text x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle" font-size="7" fill="#fff" font-weight="bold">0</text>';
        html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (1.2 * scale) + '" fill="rgba(37,99,235,0.2)" stroke="#2563eb"/>';
        html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (1.8 * scale) + '" fill="rgba(103,232,249,0.2)" stroke="#06b6d4"/>';
      }
    } else {
      el('psp-legend').classList.add('hidden');
    }

    var hUse = Math.max(0.5, heightM - 0.85);
    var radM = hUse * Math.tan((beamDeg() * Math.PI) / 180 / 2);

    if (showCones) {
      pts.forEach(function (p) {
        var cx = ox + p.x * scale;
        var cy = oy + innerH - p.y * scale;
        html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (radM * scale) + '" fill="rgba(251,191,36,0.15)" stroke="rgba(217,119,6,0.35)" stroke-width="1"/>';
      });
    }

    pts.forEach(function (p) {
      var cx = ox + p.x * scale;
      var cy = oy + innerH - p.y * scale;
      var vol = roomCfg.bath ? bathZoneAt(p.x, p.y, el('psp-shower').value) : -1;
      var volInfo = roomCfg.bath ? spotVolume(vol, heightM) : null;
      var stroke = '#b45309';
      if (vol === 1) stroke = '#1d4ed8';
      if (vol === 2) stroke = '#0891b2';
      html += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#fff" stroke="' + stroke + '" stroke-width="2.5"/>';
      html += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="9" font-weight="bold" fill="#292524">' + p.id + '</text>';
      if (volInfo && (volInfo.zone === '1' || volInfo.zone === '2')) {
        var volLabel = 'V' + volInfo.zone + (heightM > 2.25 ? '>' : '≤') + '2,25m';
        html += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="7" font-weight="bold" fill="' + stroke + '">' + volLabel + '</text>';
      }
    });

    // Cotes extérieures longueur
    html += '<text x="' + (ox + innerW / 2) + '" y="' + (oy - 8) + '" text-anchor="middle" font-size="11" fill="#44403c">' + cm(L) + ' cm</text>';
    html += '<text x="' + (ox - 10) + '" y="' + (oy + innerH / 2) + '" text-anchor="middle" font-size="11" fill="#44403c" transform="rotate(-90 ' + (ox - 10) + ' ' + (oy + innerH / 2) + ')">' + cm(W) + ' cm</text>';

  // Cotes intérieures pointillées
    var mx = grid.mx * scale, my = grid.my * scale;
    html += '<line x1="' + ox + '" y1="' + (oy + innerH + 14) + '" x2="' + (ox + mx) + '" y2="' + (oy + innerH + 14) + '" stroke="#78716c" stroke-dasharray="3 2"/>';
    html += '<text x="' + (ox + mx / 2) + '" y="' + (oy + innerH + 28) + '" text-anchor="middle" font-size="9" fill="#57534e">marge ' + cm(grid.mx) + ' cm</text>';
    if (grid.cols > 1) {
      html += '<line x1="' + (ox + mx) + '" y1="' + (oy + innerH + 14) + '" x2="' + (ox + mx + grid.ex * scale) + '" y2="' + (oy + innerH + 14) + '" stroke="#78716c" stroke-dasharray="3 2"/>';
      html += '<text x="' + (ox + mx + grid.ex * scale / 2) + '" y="' + (oy + innerH + 28) + '" text-anchor="middle" font-size="9" fill="#57534e">entraxe ' + cm(grid.ex) + ' cm</text>';
    }
    // Cotes intérieures largeur (axe Y)
    var dimX = ox - 18;
    html += '<line x1="' + dimX + '" y1="' + oy + '" x2="' + dimX + '" y2="' + (oy + my) + '" stroke="#78716c" stroke-dasharray="3 2"/>';
    html += '<text x="' + (dimX - 4) + '" y="' + (oy + my / 2) + '" text-anchor="end" font-size="9" fill="#57534e">' + cm(grid.my) + '</text>';
    if (grid.rows > 1) {
      html += '<line x1="' + dimX + '" y1="' + (oy + my) + '" x2="' + dimX + '" y2="' + (oy + my + grid.ey * scale) + '" stroke="#78716c" stroke-dasharray="3 2"/>';
      html += '<text x="' + (dimX - 4) + '" y="' + (oy + my + (grid.ey * scale) / 2) + '" text-anchor="end" font-size="9" fill="#57534e">' + cm(grid.ey) + '</text>';
    }

    svg.innerHTML = html;
    return svg.outerHTML;
  }

  function normsList(data) {
    var items = [];
    var circuitBadge = data.n > 8 ? 'alert' : 'ok';
    items.push({
      badge: circuitBadge,
      text:
        'Circuit éclairage NF C 15-100 : disjoncteur 16 A, 1,5 mm², différentiel 30 mA, ' +
        data.n +
        ' point(s) sur ce plan' +
        (data.n > 8 ? ' — dépassement des 8 points : prévoir un 2ᵉ circuit.' : ' (≤ 8 points/circuit).') +
        ' Règle des 300 VA par local pour spots groupés ; au moins 2 circuits d’éclairage recommandés dans un logement hors T1.',
    });
    items.push({
      badge: data.bath ? 'info' : 'ok',
      text: data.ipSummary,
    });
    var ins = el('psp-insul').value;
    if (ins === 'roll') {
      items.push({
        badge: 'warn',
        text:
          'Isolation déroulée (NF C 15-100 rév. 2024) : spot marqué « recouvrable d’isolant » ou capot/entretoise thermique obligatoire ; fixation sur élément stable.',
      });
    } else if (ins === 'blown') {
      items.push({
        badge: 'warn',
        text:
          'Isolation soufflée : protection poussières IP5X sur spot/driver ou cloche étanche avant remblai ; fixation stable obligatoire (fin exemption < 200 g).',
      });
    } else {
      items.push({
        badge: 'ok',
        text: 'Pas d’isolant au contact : respecter le dégagement fabricant autour du spot et du driver.',
      });
    }
    var luxNote = data.en12464
      ? 'Éclairement : repère NF EN 12464-1 à 500 lx (bureau/atelier) ; repères résidentiels plus bas pour le séjour.'
      : 'Éclairement : repères résidentiels / usages courants (' +
        data.lux +
        ' lx visés) — distincts de la NF EN 12464-1 (lieux de travail).';
    items.push({ badge: 'info', text: luxNote });
    return items;
  }

  function renderNormsUl(items) {
    var ul = el('psp-norms');
    ul.innerHTML = items
      .map(function (it) {
        var cls =
          it.badge === 'alert'
            ? 'bg-red-100 text-red-800'
            : it.badge === 'warn'
              ? 'bg-amber-100 text-amber-900'
              : it.badge === 'info'
                ? 'bg-blue-100 text-blue-900'
                : 'bg-emerald-100 text-emerald-900';
        return (
          '<li class="flex gap-2"><span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ' +
          cls +
          '">' +
          (it.badge === 'alert' ? 'Attention' : it.badge === 'warn' ? 'Isolant' : it.badge === 'info' ? 'Info' : 'OK') +
          '</span><span>' +
          it.text +
          '</span></li>'
        );
      })
      .join('');
  }

  function updateShop(data) {
    var dim = el('psp-dim').checked;
    var ins = el('psp-insul').value;
    var lines = [
      '<strong>' + data.n + ' spots</strong> — environ <strong>' + Math.round(data.lmSpot) + ' lm</strong> chacun',
      'Teinte cible : <strong>' + data.kelvin + '</strong>',
      'IP conseillé : <strong>' + data.kpiIp + '</strong>',
    ];
    if (dim) lines.push('Variateur : prévoir spots <strong>dimmables</strong> + variateur compatible LED.');
    if (ins === 'roll') lines.push('Isolant déroulé : spots <strong>IC / recouvrables</strong> ou <strong>capots thermiques</strong>.');
    if (ins === 'blown') lines.push('Isolant soufflé : <strong>IP5X</strong> ou cloche étanche.');
    if (data.bath) lines.push('Salle de bain : vérifier chaque spot dans les volumes (TBTS 12 V en vol. 0–1).');
    el('psp-shop-dyn').innerHTML = '<p>' + lines.join('</p><p class="mt-2">') + '</p>';
  }

  function calc() {
    var room = state.room;
    var cfg = ROOMS[room];
    var L = num(el('psp-length-n').value);
    var W = num(el('psp-width-n').value);
    el('psp-length').value = L;
    el('psp-width').value = W;
  el('psp-length-n').value = L;
    el('psp-width-n').value = W;

    var heightM = parseFloat(el('psp-height').value) || 2.5;
    var totalLm = cfg.lux * L * W * cfg.k;
    var grid = pickGrid(L, W, totalLm);
    var pts = spotPositions(L, W, grid);
    var showCones = el('psp-cones').checked;

    var kpiIp = cfg.ip;
    var kpiClass = cfg.bath ? 'Volumes NF C 15-100' : 'Éclairage sec';
    if (cfg.bath) {
      var worst = 'hors';
      pts.forEach(function (p) {
        var v = bathZoneAt(p.x, p.y, el('psp-shower').value);
        var vi = spotVolume(v, heightM);
        if (vi.zone === '0' || vi.zone === '1') worst = 'tbts';
        else if (vi.zone === '2' && worst !== 'tbts') worst = 'ip44';
      });
      if (worst === 'tbts') {
        kpiIp = 'TBTS 12 V';
        kpiClass = 'IPX4 min. · Classe III';
      } else if (heightM <= 2.25) {
        kpiIp = 'IP44 min.';
        kpiClass = 'Classe II plafond';
      }
    }

    el('psp-kpi-spots').textContent = grid.n + ' spots';
    el('psp-kpi-grid').textContent = grid.rows + ' rangées × ' + grid.cols;
    el('psp-kpi-pitch').textContent = cm(grid.ex) + ' × ' + cm(grid.ey) + ' cm';
    el('psp-kpi-walls').textContent = 'murs ' + cm(grid.mx) + ' / ' + cm(grid.my) + ' cm';
    el('psp-kpi-lm').textContent = Math.round(grid.lmSpot) + ' lm / spot';
    el('psp-kpi-k').textContent = cfg.kelvin + (cfg.en12464 ? ' · EN 12464-1' : '');
    var ipEl = el('psp-kpi-ip');
    var ipBadge =
      kpiIp.indexOf('TBTS') >= 0
        ? 'bg-blue-100 text-blue-900'
        : kpiIp.indexOf('IP44') >= 0
          ? 'bg-cyan-100 text-cyan-900'
          : 'bg-stone-100 text-stone-800';
    ipEl.innerHTML =
      '<span class="inline-block rounded-lg px-2 py-0.5 text-xl font-extrabold ' + ipBadge + '">' + kpiIp + '</span>';
    el('psp-kpi-class').textContent = kpiClass;

    drawSvg(L, W, grid, pts, cfg, heightM, showCones);

    var ipSummary = cfg.bath
      ? 'Salle de bain : IP et TBTS selon volumes — spots au-dessus vol. 1 ou 2' +
        (heightM <= 2.25 ? ' (hauteur ≤ 2,25 m).' : ' (plafond > 2,25 m : hors volume vertical).')
      : 'Pièce sèche : ' + cfg.ip + ' suffisant en plafond (cuisine/couloir : IP44 recommandé vapeur/grease).';

    var normItems = normsList({
      n: grid.n,
      bath: cfg.bath,
      ipSummary: ipSummary,
      en12464: !!cfg.en12464,
      lux: cfg.lux,
    });
    renderNormsUl(normItems);

    updateShop({
      n: grid.n,
      lmSpot: grid.lmSpot,
      kelvin: cfg.kelvin,
      kpiIp: kpiIp,
      bath: cfg.bath,
    });

    el('psp-print-title').textContent = 'Plan spots — ' + cfg.label + ' (' + L.toFixed(1).replace('.', ',') + ' × ' + W.toFixed(1).replace('.', ',') + ' m)';
    el('psp-print-kpis').innerHTML =
      '<div><strong>Spots :</strong> ' +
      grid.n +
      ' (' +
      grid.rows +
      '×' +
      grid.cols +
      ')</div><div><strong>Entraxe :</strong> ' +
      cm(grid.ex) +
      ' × ' +
      cm(grid.ey) +
      ' cm</div><div><strong>lm/spot :</strong> ' +
      Math.round(grid.lmSpot) +
      '</div><div><strong>IP :</strong> ' +
      kpiIp +
      '</div>';
    el('psp-print-svg-wrap').innerHTML = el('psp-svg').outerHTML;
    el('psp-print-norms').innerHTML = normItems.map(function (i) { return '<li>' + i.text + '</li>'; }).join('');
    el('psp-print-shop').innerHTML = el('psp-shop-dyn').innerHTML;
  }

  function setRoom(room) {
    state.room = room;
    var cfg = ROOMS[room];
    document.querySelectorAll('.psp-room').forEach(function (btn) {
      btn.setAttribute('data-active', btn.getAttribute('data-room') === room ? 'true' : 'false');
    });
    el('psp-length-n').value = cfg.l;
    el('psp-width-n').value = cfg.w;
    el('psp-shower-wrap').classList.toggle('hidden', !cfg.bath);
    if (room === 'salon' || room === 'chambre') el('psp-dim').checked = true;
    if (room === 'cuisine' || room === 'bureau') el('psp-dim').checked = false;
    calc();
  }

  function bindPair(rangeId, numId) {
    el(rangeId).addEventListener('input', function () {
      el(numId).value = this.value;
      calc();
    });
    el(numId).addEventListener('input', function () {
      el(rangeId).value = this.value;
      calc();
    });
  }

  document.querySelectorAll('.psp-room').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setRoom(btn.getAttribute('data-room'));
    });
  });

  bindPair('psp-length', 'psp-length-n');
  bindPair('psp-width', 'psp-width-n');

  ['psp-height', 'psp-insul', 'psp-shower', 'psp-dim', 'psp-cones'].forEach(function (id) {
    el(id).addEventListener('change', calc);
    el(id).addEventListener('input', calc);
  });
  document.querySelectorAll('input[name="psp-beam"]').forEach(function (r) {
    r.addEventListener('change', calc);
  });

  el('psp-print').addEventListener('click', function () {
    el('psp-print-zone').classList.remove('hidden');
    window.print();
    el('psp-print-zone').classList.add('hidden');
  });

  el('psp-reset').addEventListener('click', function () {
    el('psp-height').value = '2.5';
    el('psp-insul').value = 'none';
    el('psp-shower').value = 'receveur';
    el('psp-cones').checked = true;
    document.querySelector('input[name="psp-beam"][value="60"]').checked = true;
    setRoom('salon');
  });

  setRoom('salon');
})();