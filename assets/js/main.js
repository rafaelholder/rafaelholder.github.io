// Troca de tema, endereços antigos e linhas de código que acompanham a leitura.
// O tema inicial já foi aplicado por theme.js, no <head>.
(function () {
    var root = document.documentElement;
    var storage = {
        get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento, só não lembra */ } }
    };

    // Endereços do site antigo de página única: ?lang=en e as âncoras das seções
    var params = new URLSearchParams(location.search);
    var onPtHome = location.pathname === '/' || location.pathname === '/index.html';
    if (onPtHome && params.get('lang') === 'en') {
        var en = { '#about': 'about/', '#sobre': 'about/', '#experiencia': 'about/', '#habilidades': 'about/', '#contato': 'about/', '#projects': 'projects/', '#portfolio': 'projects/' };
        location.replace('/en/' + (en[location.hash] || ''));
        return;
    }
    var oldAnchors = {
        '#sobre': 'sobre/', '#experiencia': 'sobre/', '#habilidades': 'sobre/', '#contato': 'sobre/',
        '#portfolio': 'projetos/', '#about': 'sobre/'
    };
    if (onPtHome && oldAnchors[location.hash]) {
        location.replace('/' + oldAnchors[location.hash]);
        return;
    }

    var button = document.getElementById('theme-toggle');
    var isDark = function () { return root.classList.contains('dark'); };
    var updateButton = function () {
        button.setAttribute('aria-label', isDark() ? button.dataset.labelLight : button.dataset.labelDark);
    };
    var themeColor = document.querySelector('meta[name="theme-color"]');
    var applyTheme = function (dark) {
        root.classList.toggle('dark', dark);
        themeColor.content = dark ? '#0f1115' : '#f4f5f7';
        updateButton();
    };

    button.addEventListener('click', function () {
        var dark = !isDark();
        storage.set('theme', dark ? 'dark' : 'light');
        applyTheme(dark);
    });

    updateButton();

    // Voltar pelo navegador traz a página guardada, com o tema de quando ela foi aberta
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) applyTheme(storage.get('theme') !== 'light');
    });

    // Post com split: true. O título que está sendo lido acende as linhas de data-lines ("6-14").
    var titles = Array.prototype.slice.call(document.querySelectorAll('.post-split .prose [data-lines]'));
    var lines = document.querySelectorAll('.post-split .code-cds .line');
    if (titles.length && lines.length) {
        var active = null;
        var queued = false;
        var follow = function () {
            queued = false;
            var limit = window.innerHeight * 0.45;
            var now = null;
            titles.forEach(function (t) { if (t.getBoundingClientRect().top < limit) now = t; });
            if (now === active) return;
            active = now;
            var range = now ? now.dataset.lines.split('-').map(Number) : [0, 0];
            lines.forEach(function (line) {
                var n = Number(line.dataset.n);
                line.classList.toggle('on', n >= range[0] && n <= (range[1] || range[0]));
            });
        };
        window.addEventListener('scroll', function () {
            if (!queued) { queued = true; requestAnimationFrame(follow); }
        }, { passive: true });
        follow();
    }
})();
