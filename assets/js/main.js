// Troca de tema e de idioma. O tema inicial já foi aplicado por um script no <head>.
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
        location.replace('/en/' + location.hash);
        return;
    }
    var oldAnchors = {
        '#sobre': 'sobre/', '#experiencia': 'sobre/', '#habilidades': 'sobre/', '#contato': 'sobre/',
        '#portfolio': 'projetos/', '#blog': '',
        '#about': 'sobre/', '#projects': 'projetos/'
    };
    if (onPtHome && location.hash in oldAnchors && oldAnchors[location.hash]) {
        location.replace('/' + oldAnchors[location.hash]);
        return;
    }

    var button = document.getElementById('theme-toggle');
    var isDark = function () { return root.classList.contains('dark'); };
    var updateButton = function () {
        button.setAttribute('aria-label', isDark() ? button.dataset.labelLight : button.dataset.labelDark);
    };
    var applyTheme = function (dark) {
        root.classList.toggle('dark', dark);
        updateButton();
    };

    button.addEventListener('click', function () {
        var dark = !isDark();
        storage.set('theme', dark ? 'dark' : 'light');
        applyTheme(dark);
    });

    // Sem escolha salva, acompanha a troca de tema do sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!storage.get('theme')) applyTheme(e.matches);
    });
    updateButton();

    // Posts recentes em lista ou em grade, lembrando a escolha
    var listing = document.querySelector('.listing[data-view]');
    if (listing) {
        var viewButtons = listing.querySelectorAll('.view-toggle button');
        var setView = function (view) {
            listing.dataset.view = view;
            viewButtons.forEach(function (b) {
                b.setAttribute('aria-pressed', String(b.dataset.view === view));
            });
        };
        viewButtons.forEach(function (b) {
            b.addEventListener('click', function () {
                storage.set('view', b.dataset.view);
                setView(b.dataset.view);
            });
        });
        if (storage.get('view') === 'grid') setView('grid');
    }
})();
