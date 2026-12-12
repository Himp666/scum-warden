/* Scum Warden — интерактивная карта острова SCUM.
   Данные: /assets/map/points.json (111 типов, 8277 точек), подложка /assets/map/island.webp.
   Координаты игры -> пиксели подложки по калибровке из приложения (HANDOVER.md §7). */
(function () {
  'use strict';

  var LON_LEFT = 619200, SPAN_X = 1524000;
  var LAT_TOP = 619199.938, SPAN_Y = 1523999.9375;

  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var T = lang === 'en' ? {
    points: function (n, total) { return n + ' of ' + total + ' points'; },
    all: 'ALL', places: 'PLACES', loot: 'LOOT', vehicles: 'VEHICLES', plants: 'PLANTS',
    search: 'Search type…', nothing: 'Nothing found',
    teleport: 'Copy teleport', copied: 'Copied!', sector: 'Sector',
    coords: 'Game coordinates', cluster: function (n) { return n + ' points — click to zoom in'; },
    legend: 'Filters', expand: 'Filters', collapse: 'Hide'
  } : {
    points: function (n, total) { return n + ' из ' + total + ' точек'; },
    all: 'ВСЁ', places: 'МЕСТА', loot: 'ЛУТ', vehicles: 'ТРАНСПОРТ', plants: 'РАСТЕНИЯ',
    search: 'Поиск типа…', nothing: 'Ничего не найдено',
    teleport: 'Скопировать телепорт', copied: 'Скопировано!', sector: 'Сектор',
    coords: 'Игровые координаты', cluster: function (n) { return n + ' точек — клик, чтобы приблизить'; },
    legend: 'Фильтры', expand: 'Фильтры', collapse: 'Скрыть'
  };

  var PRESETS = {
    /* «МЕСТА» как в приложении: бункеры, аванпосты, здания, места, квесты, лут, радиация.
       Ключи категорий стабильные (не зависят от языка и автоперевода). */
    places: ['bunkers', 'outposts', 'buildings', 'places', 'quests', 'loot', 'radiation'],
    loot: ['loot'],
    vehicles: ['vehicles'],
    plants: ['resources']
  };

  var mapEl = document.getElementById('scmap');
  var panelEl = document.getElementById('map-filters');
  var searchEl = document.getElementById('map-search');
  var statusEl = document.getElementById('map-status');

  var map = L.map(mapEl, {
    crs: L.CRS.Simple,
    minZoom: -1,
    maxZoom: 2.5,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    attributionControl: false,
    preferCanvas: true,
    zoomControl: true
  });

  var enabled = null;      // Set of enabled type indexes
  var types = [];
  var points = [];
  var layer = null;        // L.LayerGroup: точки или кластеры
  var total = 0;
  var dataW = 1078, dataH = 1080;

  fetch('/assets/map/points.json?v=2', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      types = data.types;
      dataW = data.w; dataH = data.h;
      points = data.points.map(function (p) {
        return {
          t: p[0],
          x: p[1], y: p[2], z: p[3],
          u: (LON_LEFT - p[1]) / SPAN_X * data.w,
          v: (LAT_TOP - p[2]) / SPAN_Y * data.h
        };
      });
      total = points.length;
      enabled = new Set(types.map(function (_, i) { return i; }));

      var bounds = [[0, 0], [data.h, data.w]];
      L.imageOverlay('/assets/map/island.webp', bounds, { className: 'map-island' }).addTo(map);
      map.fitBounds(bounds);
      map.setMaxBounds([[0 - data.h * 0.15, 0 - data.w * 0.15],
                        [data.h * 1.15, data.w * 1.15]]);

      buildPanel();
      render();
      var t = null;
      map.on('zoomend moveend', function () {
        clearTimeout(t);
        t = setTimeout(render, 120);
      });
      document.getElementById('map-loading').hidden = true;
    })
    .catch(function (e) {
      document.getElementById('map-loading').textContent = 'map data error: ' + e;
    });

  /* Сектор 5×5 как в игре: строки D,C,B,A,Z сверху вниз, столбцы 4..0 слева направо. */
  function sectorFor(u, v, w, h) {
    var rows = ['D', 'C', 'B', 'A', 'Z'];
    var r = Math.min(4, Math.max(0, Math.floor(v / h * 5)));
    var c = Math.min(4, Math.max(0, Math.floor(u / w * 5)));
    return rows[r] + (4 - c);
  }

  function typeName(ti) {
    var t = types[ti];
    return lang === 'en' ? t.name_en : t.name_ru;
  }
  function catName(ti) {
    var t = types[ti];
    return lang === 'en' ? t.cat_en : t.cat_ru;
  }

  var catLabelCache = null;
  function catLabel(key) {
    if (!catLabelCache) {
      catLabelCache = {};
      types.forEach(function (t) { catLabelCache[t.cat] = lang === 'en' ? t.cat_en : t.cat_ru; });
    }
    return catLabelCache[key] || key;
  }

  function buildPanel() {
    var byCat = {};
    types.forEach(function (t, i) {
      (byCat[t.cat] = byCat[t.cat] || []).push(i);
    });

    var html = '';
    html += '<div class="map-presets">' +
      '<button type="button" data-preset="all" class="on">' + T.all + '</button>' +
      '<button type="button" data-preset="places">' + T.places + '</button>' +
      '<button type="button" data-preset="loot">' + T.loot + '</button>' +
      '<button type="button" data-preset="vehicles">' + T.vehicles + '</button>' +
      '<button type="button" data-preset="plants">' + T.plants + '</button>' +
      '</div>';

    Object.keys(byCat).sort(function (a, b) {
      return catLabel(a).localeCompare(catLabel(b));
    }).forEach(function (key) {
      var list = byCat[key];
      html += '<div class="map-cat" data-cat="' + key + '">' +
        '<label class="map-cat-head"><input type="checkbox" checked>' +
        '<span>' + catLabel(key) + '</span><span class="cnt">' + list.length + '</span></label>' +
        '<div class="map-types">';
      list.forEach(function (ti) {
        html += '<label class="map-type" data-type="' + ti + '">' +
          '<input type="checkbox" checked>' +
          '<i style="background:' + types[ti].color + '"></i>' +
          '<span>' + typeName(ti) + '</span></label>';
      });
      html += '</div></div>';
    });

    panelEl.innerHTML = html;

    panelEl.addEventListener('change', function (e) {
      var input = e.target;
      if (input.type !== 'checkbox') return;
      var catBox = input.closest('.map-cat-head');
      if (catBox) {
        var cat = catBox.closest('.map-cat');
        var on = input.checked;
        cat.querySelectorAll('.map-type input').forEach(function (b) { b.checked = on; });
      }
      syncFromUi();
    });

    panelEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-preset]');
      if (!btn) return;
      applyPreset(btn.getAttribute('data-preset'), btn);
    });
    searchEl.addEventListener('input', function () {
      var q = searchEl.value.trim().toLowerCase();
      panelEl.querySelectorAll('.map-cat').forEach(function (cat) {
        var shown = 0;
        cat.querySelectorAll('.map-type').forEach(function (row) {
          var hit = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
          row.hidden = !hit;
          if (hit) shown++;
        });
        cat.hidden = shown === 0;
      });
    });
  }

  function applyPreset(name, btn) {
    panelEl.querySelectorAll('.map-presets button').forEach(function (b) { b.classList.toggle('on', b === btn); });
    var cats = name === 'all' ? null : PRESETS[name];
    panelEl.querySelectorAll('.map-cat').forEach(function (cat) {
      var on = !cats || cats.indexOf(cat.getAttribute('data-cat')) !== -1;
      cat.querySelector('.map-cat-head input').checked = on;
      cat.querySelectorAll('.map-type input').forEach(function (b) { b.checked = on; });
    });
    syncFromUi(true);
  }

  /* После любого клика по галочкам: обновить enabled и перерисовать.
     keepPreset=true — не снимать подсветку с кнопки пресета (её только что нажали). */
  function syncFromUi(keepPreset) {
    enabled = new Set();
    panelEl.querySelectorAll('.map-type').forEach(function (row) {
      if (row.querySelector('input').checked) enabled.add(parseInt(row.getAttribute('data-type'), 10));
    });
    panelEl.querySelectorAll('.map-cat').forEach(function (cat) {
      var all = cat.querySelectorAll('.map-type input');
      var on = cat.querySelectorAll('.map-type input:checked');
      cat.querySelector('.map-cat-head input').checked = all.length > 0 && on.length === all.length;
    });
    if (!keepPreset) {
      var any = document.querySelector('.map-presets button.on');
      if (any) any.classList.remove('on');
    }
    render();
  }

  function visiblePoints() {
    var out = [];
    for (var i = 0; i < points.length; i++) if (enabled.has(points[i].t)) out.push(points[i]);
    return out;
  }

  function render() {
    if (!enabled) return;
    if (layer) { map.removeLayer(layer); layer = null; }

    var vis = visiblePoints();
    statusEl.textContent = T.points(vis.length, total);
    layer = L.layerGroup();

    var z = map.getZoom();
    if (z < 0.5) {
      // кластеры: сетка 64 px, кружок со счётчиком; цвет — самый частый тип в ячейке
      var cell = 84, buckets = {};
      vis.forEach(function (p) {
        var pt = map.latLngToContainerPoint([dataH - p.v, p.u]);
        var key = Math.floor(pt.x / cell) + ':' + Math.floor(pt.y / cell);
        var b = buckets[key] || (buckets[key] = { n: 0, x: 0, y: 0, types: {} });
        b.n++; b.x += pt.x; b.y += pt.y;
        b.types[p.t] = (b.types[p.t] || 0) + 1;
      });
      Object.keys(buckets).forEach(function (k) {
        var b = buckets[k];
        var top = 0, best = -1;
        Object.keys(b.types).forEach(function (ti) {
          if (b.types[ti] > best) { best = b.types[ti]; top = parseInt(ti, 10); }
        });
        var latlng = map.containerPointToLatLng([b.x / b.n, b.y / b.n]);
        var size = Math.min(44, 19 + Math.sqrt(b.n) * 2.6);
        var icon = L.divIcon({
          className: 'mp-cluster-wrap',
          html: '<div class="mp-cluster" style="width:' + size + 'px;height:' + size +
                'px;background:' + types[top].color + '">' + b.n + '</div>',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2]
        });
        L.marker(latlng, { icon: icon, keyboard: false })
          .addTo(layer)
          .bindTooltip(T.cluster(b.n), { direction: 'top' })
          .on('click', function (e) {
            map.setView(e.latlng, Math.min(map.getZoom() + 1, 2.5));
          });
      });
    } else {
      vis.forEach(function (p) {
        var m = L.circleMarker([dataH - p.v, p.u], {
          radius: 4.5, stroke: false, fillColor: types[p.t].color, fillOpacity: .9
        });
        m.bindPopup(popupHtml(p), { maxWidth: 300 });
        m.addTo(layer);
      });
    }

    layer.addTo(map);
  }

  var boundsCache = null;
  function mapBounds() { return { h: dataH, w: dataW }; }

  function popupHtml(p) {
    var u = p.u, v = p.v;
    var sec = sectorFor(u, v, mapBounds().w, mapBounds().h);
    var name = typeName(p.t);
    var cmd = '#Teleport ' + p.x + ' ' + p.y + ' ' + p.z;
    return '<div class="mp-pop">' +
      '<b>' + name + '</b>' +
      '<div class="mp-row">' + T.sector + ': <b>' + sec + '</b> · ' + catName(p.t) + '</div>' +
      '<div class="mp-row">' + T.coords + ':</div>' +
      '<code class="mp-coords">' + p.x + ' ' + p.y + ' ' + p.z + '</code>' +
      '<button type="button" class="mp-copy" data-cmd="' + cmd + '">' + T.teleport + '</button>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.mp-copy');
    if (!btn) return;
    var text = btn.getAttribute('data-cmd');
    var done = function () {
      btn.textContent = T.copied;
      setTimeout(function () { btn.textContent = T.teleport; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) {}
      document.body.removeChild(ta);
    }
  });

  var toggle = document.getElementById('map-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      panelEl.classList.toggle('collapsed');
      toggle.textContent = panelEl.classList.contains('collapsed') ? T.expand : T.collapse;
    });
  }
})();
