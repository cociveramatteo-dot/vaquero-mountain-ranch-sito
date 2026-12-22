/* Vaquero Mountain Ranch — Lightbox accessibile per la Gallery (IT/EN)
   Nessuna dipendenza esterna. Tastiera: Esc, frecce, Home/End, Tab trap, ritorno del focus. */
(function () {
  var dialog = document.getElementById('lightbox');
  if (!dialog) return;

  var buttons = Array.prototype.slice.call(document.querySelectorAll('.galleria__apri'));
  if (!buttons.length) return;

  var imgEl = dialog.querySelector('.lightbox__img');
  var captionEl = dialog.querySelector('.lightbox__didascalia');
  var counterEl = dialog.querySelector('.lightbox__contatore');
  var closeBtn = dialog.querySelector('[data-lb="close"]');
  var prevBtns = Array.prototype.slice.call(dialog.querySelectorAll('[data-lb="prev"]'));
  var nextBtns = Array.prototype.slice.call(dialog.querySelectorAll('[data-lb="next"]'));

  var items = buttons.map(function (btn) {
    var img = btn.querySelector('img');
    var figure = btn.closest('figure');
    var cap = figure ? figure.querySelector('figcaption') : null;
    return {
      btn: btn,
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      width: img ? img.getAttribute('width') : '',
      height: img ? img.getAttribute('height') : '',
      captionHtml: cap ? cap.innerHTML : ''
    };
  });

  var current = 0;
  var lastTrigger = null;

  function render(index) {
    current = (index + items.length) % items.length;
    var item = items[current];
    imgEl.setAttribute('src', item.src);
    imgEl.setAttribute('alt', item.alt);
    if (item.width) imgEl.setAttribute('width', item.width);
    if (item.height) imgEl.setAttribute('height', item.height);
    captionEl.innerHTML = item.captionHtml;
    counterEl.textContent = (current + 1) + ' / ' + items.length;
  }

  function openAt(index, trigger) {
    lastTrigger = trigger || buttons[index];
    render(index);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (dialog.hasAttribute('open')) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  buttons.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      openAt(idx, btn);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }
  prevBtns.forEach(function (b) {
    b.addEventListener('click', function () { render(current - 1); });
  });
  nextBtns.forEach(function (b) {
    b.addEventListener('click', function () { render(current + 1); });
  });

  dialog.addEventListener('click', function (ev) {
    if (ev.target === dialog) {
      closeLightbox();
    }
  });

  dialog.addEventListener('cancel', function (ev) {
    ev.preventDefault();
    closeLightbox();
  });

  dialog.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      render(current + 1);
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      render(current - 1);
    } else if (ev.key === 'Home') {
      ev.preventDefault();
      render(0);
    } else if (ev.key === 'End') {
      ev.preventDefault();
      render(items.length - 1);
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      closeLightbox();
    } else if (ev.key === 'Tab') {
      var focusables = Array.prototype.slice.call(
        dialog.querySelectorAll('button:not([disabled])')
      ).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }
  });
})();
