// Simple cart store with localStorage persistence.
// Exposes window.Cart with subscribe / add / remove / setQty / clear / state().
(function (root) {
  var STORAGE_KEY = 'mfu-cart-v1';
  var listeners = [];
  var items = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) {}
  }

  function emit() {
    persist();
    for (var i = 0; i < listeners.length; i++) listeners[i](state());
  }

  function lines(catalog) {
    var out = [];
    for (var id in items) {
      if (!Object.prototype.hasOwnProperty.call(items, id)) continue;
      var product = null;
      for (var i = 0; i < catalog.length; i++) {
        if (catalog[i].id === id) { product = catalog[i]; break; }
      }
      if (product) out.push({ product: product, qty: items[id] });
    }
    return out;
  }

  function state() {
    var catalog = (root.SHOP && root.SHOP.products) || [];
    var ls = lines(catalog);
    var count = 0;
    var total = 0;
    for (var i = 0; i < ls.length; i++) {
      count += ls[i].qty;
      total += ls[i].qty * ls[i].product.price;
    }
    return { lines: ls, count: count, total: total };
  }

  root.Cart = {
    state: state,
    subscribe: function (fn) { listeners.push(fn); fn(state()); },
    add: function (id) { items[id] = (items[id] || 0) + 1; emit(); },
    remove: function (id) { delete items[id]; emit(); },
    setQty: function (id, qty) {
      if (qty <= 0) { delete items[id]; } else { items[id] = qty; }
      emit();
    },
    clear: function () { items = {}; emit(); }
  };
})(window);
