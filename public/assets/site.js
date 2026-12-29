/* Atrina site: keeps the page in step with its interactive parts. No dependencies. */
(function () {
  'use strict';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function fill(tpl, vals) {
    var one = tpl.match(ONE);
    if (one) return vals[one[1]];
    return tpl.replace(HOLE, function (_, k) { return vals[k] == null ? '' : vals[k]; });
  }

  function PageLogic() { this.state = {}; }
  PageLogic.prototype.setState = function (u) {
    this.state = Object.assign({}, this.state, typeof u === 'function' ? u(this.state) : u);
    var self = this;
    if (this._queued) return;
    this._queued = true;
    Promise.resolve().then(function () { self._queued = false; if (self._render) self._render(); });
  };
  window.PageLogic = PageLogic;

  function setAttr(el, name, v) {
    if (name === 'value') { if (el.value !== String(v)) el.value = v; return; }
    if (name === 'checked') { el.checked = !!v; return; }
    if (v == null || (typeof v === 'boolean' && name.indexOf('aria-') !== 0)) {
      if (v) el.setAttribute(name, ''); else el.removeAttribute(name);
      return;
    }
    if (el.getAttribute(name) !== String(v)) el.setAttribute(name, v);
  }

  /* name: the part of the page marked data-app="name" that this logic drives */
  window.startPart = function (name, Logic) {
    var root = document.querySelector('[data-app="' + name + '"]');
    if (!root) return;
    var c = new Logic(), vals = {}, jobs = [], refs = [];
    var mine = function (n) { return (n.nodeType === 1 ? n : n.parentElement).closest('[data-app]') === root; };
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_COMMENT), n = root, nodes = [];
    do { if (mine(n)) nodes.push(n); } while ((n = w.nextNode()));

    nodes.forEach(function (n) {
      if (n.nodeType === 8) {
        if (n.data.indexOf('{{') < 0) return;
        var text = n.nextSibling, tpl = n.data;
        if (!text || text.nodeType !== 3) text = n.parentNode.insertBefore(document.createTextNode(''), text);
        jobs.push(function () { var v = String(fill(tpl, vals)); if (text.data !== v) text.data = v; });
        return;
      }
      var d = n.dataset;
      if (d.bind) {
        var b = JSON.parse(d.bind);
        Object.keys(b).forEach(function (a) { jobs.push(function () { setAttr(n, a, fill(b[a], vals)); }); });
      }
      if (d.on) d.on.split(' ').forEach(function (p) {
        var kv = p.split(':');
        n.addEventListener(kv[0], function (e) { vals[kv[1]](e); });
      });
      if (d.if) jobs.push(function () {
        var show = !!vals[d.if];
        if (n.hidden !== show) return;
        n.hidden = !show;
        if (!show) n.querySelectorAll('form').forEach(function (f) { f.reset(); });
      });
      if (d.ref) refs.push(function () { vals[d.ref](n); });
    });

    c._render = function () { vals = c.renderVals(); jobs.forEach(function (j) { j(); }); };
    c._render();
    refs.forEach(function (r) { r(); });
    if (c.componentDidMount) c.componentDidMount();
  };
})();
(function () {
  'use strict';
  class Component extends PageLogic {
    state = { open: false };
    read() {
      let c = null;
      try { c = JSON.parse(localStorage.getItem('atrina-cookie-choice')); } catch (e) { }
      if (c && Date.now() - c.at > 365 * 864e5) c = null;
      if (this.gpc) return { stats: false, ads: false, at: 0 };
      return c;
    }
    write(stats, ads) {
      const c = { stats: stats && !this.gpc, ads: ads && !this.gpc, at: Date.now() };
      try { localStorage.setItem('atrina-cookie-choice', JSON.stringify(c)); } catch (e) { }
      window.dispatchEvent(new CustomEvent('atrina-cookie-choice', { detail: c }));
    }
    get gpc() { return navigator.globalPrivacyControl === true; }
    sync = (e) => this.setState({ open: !((e && e.detail) || this.read()) });
    componentDidMount() { this.sync(); window.addEventListener('atrina-cookie-choice', this.sync); }
    componentWillUnmount() { window.removeEventListener('atrina-cookie-choice', this.sync); }
    renderVals() {
      return {
        open: this.state.open,
        accept: () => this.write(true, true),
        decline: () => this.write(false, false),
      };
    }
  }
  startPart('cookies', Component);
})();
