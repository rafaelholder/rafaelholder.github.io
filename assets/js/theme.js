(function () {
    document.documentElement.classList.add("js");
    try {
        if (localStorage.getItem('theme') === 'light') {
            document.documentElement.classList.remove('dark');
            document.querySelector('meta[name="theme-color"]').content = '#f4f5f7';
        }
    } catch (e) {}
})();
