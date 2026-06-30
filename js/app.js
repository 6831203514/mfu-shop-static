// UI wiring: rendering the catalog, filters, search, drawer and toast.
(function () {
  var products = window.SHOP.products;
  var categories = window.SHOP.categories;

  var state = { filter: 'All', query: '' };

  // ---------- helpers ----------
  function formatPrice(n) { return '฿' + n.toLocaleString('en-US'); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      }
    }
    if (children) {
      for (var i = 0; i < children.length; i++) {
        var c = children[i];
        if (c == null) continue;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  // ---------- hero collage ----------
  function renderHero() {
    var collage = document.getElementById('hero-collage');
    if (!collage) return;
    var picks = [products[0], products[4], products[11], products[10]];
    collage.innerHTML = '';
    for (var i = 0; i < picks.length; i++) {
      var tile = el('div', { class: 'tile' }, [
        el('img', { src: picks[i].image, alt: picks[i].name, loading: 'lazy' })
      ]);
      collage.appendChild(tile);
    }
  }

  // ---------- tabs ----------
  function renderTabs() {
    var wrap = document.getElementById('category-tabs');
    wrap.innerHTML = '';
    var all = ['All'].concat(categories);
    all.forEach(function (cat) {
      var btn = el('button', {
        class: 'tab' + (state.filter === cat ? ' is-active' : ''),
        type: 'button',
        onclick: function () { state.filter = cat; renderTabs(); renderGrid(); }
      }, [cat]);
      wrap.appendChild(btn);
    });
  }

  // ---------- product grid ----------
  function visibleProducts() {
    var q = state.query.trim().toLowerCase();
    return products.filter(function (p) {
      var matchCat = state.filter === 'All' || p.category === state.filter;
      var matchQuery = !q
        || p.name.toLowerCase().indexOf(q) !== -1
        || p.description.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQuery;
    });
  }

  function renderGrid() {
    var grid = document.getElementById('product-grid');
    var empty = document.getElementById('empty-state');
    var list = visibleProducts();

    grid.innerHTML = '';
    if (!list.length) { empty.hidden = false; return; }
    empty.hidden = true;

    list.forEach(function (p) {
      var card = el('article', { class: 'card' }, [
        el('div', { class: 'card-image' }, [
          el('img', { src: p.image, alt: p.name, loading: 'lazy' })
        ]),
        el('div', { class: 'card-body' }, [
          el('div', { class: 'card-title-row' }, [
            el('div', null, [
              el('p', { class: 'card-cat' }, [p.category]),
              el('h3', { class: 'card-title' }, [p.name])
            ]),
            el('span', { class: 'card-price' }, [formatPrice(p.price)])
          ]),
          el('p', { class: 'card-desc' }, [p.description]),
          el('button', {
            class: 'btn btn-primary',
            type: 'button',
            onclick: function () {
              window.Cart.add(p.id);
              toast(p.name + ' added to cart');
            }
          }, ['Add to cart'])
        ])
      ]);
      grid.appendChild(card);
    });
  }

  // ---------- toast ----------
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 1800);
  }

  // ---------- drawer ----------
  function openDrawer() { document.getElementById('drawer').hidden = false; }
  function closeDrawer() { document.getElementById('drawer').hidden = true; }

  function renderCart(s) {
    var body = document.getElementById('cart-lines');
    var subtotal = document.getElementById('cart-subtotal');
    var place = document.getElementById('place-order');
    var badge = document.getElementById('cart-count');

    badge.hidden = s.count === 0;
    badge.textContent = s.count;
    subtotal.textContent = formatPrice(s.total);
    place.disabled = s.lines.length === 0;

    body.innerHTML = '';
    if (!s.lines.length) {
      body.appendChild(el('p', { class: 'cart-empty' }, ['Your cart is empty.']));
      return;
    }

    s.lines.forEach(function (line) {
      var p = line.product;
      var row = el('div', { class: 'line' }, [
        el('div', { class: 'line-thumb' }, [el('img', { src: p.image, alt: p.name })]),
        el('div', { class: 'line-main' }, [
          el('div', { class: 'line-top' }, [
            el('span', { class: 'line-name' }, [p.name]),
            el('button', {
              class: 'icon-btn',
              type: 'button',
              'aria-label': 'Remove ' + p.name,
              onclick: function () { window.Cart.remove(p.id); },
              html: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
            })
          ]),
          el('p', { class: 'line-each' }, [formatPrice(p.price) + ' each']),
          el('div', { class: 'line-bottom' }, [
            el('div', { class: 'qty' }, [
              el('button', { type: 'button', 'aria-label': 'Decrease quantity', onclick: function () { window.Cart.setQty(p.id, line.qty - 1); }, html: '&minus;' }),
              el('span', { class: 'qty-val' }, [String(line.qty)]),
              el('button', { type: 'button', 'aria-label': 'Increase quantity', onclick: function () { window.Cart.setQty(p.id, line.qty + 1); }, html: '+' })
            ]),
            el('strong', null, [formatPrice(p.price * line.qty)])
          ])
        ])
      ]);
      body.appendChild(row);
    });
  }

  // ---------- init ----------
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('year').textContent = String(new Date().getFullYear());

    renderHero();
    renderTabs();
    renderGrid();

    document.getElementById('search').addEventListener('input', function (e) {
      state.query = e.target.value;
      renderGrid();
    });

    document.getElementById('open-cart').addEventListener('click', openDrawer);
    document.querySelectorAll('[data-close-drawer]').forEach(function (n) {
      n.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });

    document.getElementById('place-order').addEventListener('click', function () {
      toast('Order placed — pick up at the school office.');
      window.Cart.clear();
      closeDrawer();
    });

    window.Cart.subscribe(renderCart);
  });
})();
