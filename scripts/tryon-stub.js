/**
 * Stub for Looksy commercial SDK: opens the same overlay flow a real widget would use.
 * Replace tryonStubOpen with Looksy.createWidget / init per vendor docs.
 */
(function () {
  var root = document.getElementById('tryon-modal');
  if (!root) return;

  var dialog = root.querySelector('.tryon-modal__dialog');
  var closeEls = root.querySelectorAll('[data-tryon-close]');
  var titleEl = document.getElementById('tryon-modal-title');
  var productEl = document.getElementById('tryon-modal-product');
  var sdkRoot = document.getElementById('tryon-sdk-root');
  var garmentPreview = document.getElementById('tryon-modal-garment');

  var lastFocus = null;

  function payloadFromButton(btn) {
    return {
      productId: btn.getAttribute('data-product-id') || 'unknown',
      label: btn.getAttribute('data-product-label') || '',
      price: btn.getAttribute('data-product-price') || '',
      garmentImageUrl: btn.getAttribute('data-garment-image') || ''
    };
  }

  function openTryOn(btn) {
    var p = payloadFromButton(btn);
    lastFocus = document.activeElement;
    productEl.textContent = p.label + (p.price ? ' · ' + p.price : '');
    titleEl.textContent = 'Virtual try-on';
    if (garmentPreview) {
      garmentPreview.src = p.garmentImageUrl;
      garmentPreview.alt = p.label || 'Garment';
    }
    sdkRoot.innerHTML = '';
    var pre = document.createElement('pre');
    pre.className = 'tryon-modal__payload';
    pre.textContent = JSON.stringify(
      {
        mountSelector: '#tryon-sdk-root',
        productId: p.productId,
        garmentImageUrl: p.garmentImageUrl,
        note: 'Stub only — real SDK receives this context and renders UI here.'
      },
      null,
      2
    );
    sdkRoot.appendChild(pre);

    root.removeAttribute('hidden');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('tryon-modal-open');
    requestAnimationFrame(function () {
      root.classList.add('is-open');
    });
    dialog.focus();

    if (typeof console !== 'undefined' && console.info) {
      console.info('[Looksy try-on stub] would call SDK with:', p);
    }
  }

  function closeTryOn() {
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('tryon-modal-open');
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var done = function () {
      root.setAttribute('hidden', '');
      sdkRoot.innerHTML = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };
    if (motion) {
      done();
    } else {
      window.setTimeout(done, 280);
    }
  }

  document.querySelectorAll('.btn-tryon').forEach(function (btn) {
    btn.setAttribute('type', 'button');
    btn.addEventListener('click', function () {
      openTryOn(btn);
    });
  });

  closeEls.forEach(function (el) {
    el.addEventListener('click', function () {
      closeTryOn();
    });
  });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeTryOn();
    }
  });
})();
