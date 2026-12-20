// =====================================================
// AERIE — Learning Hub note pages
// =====================================================

// On small screens the list of notes starts folded, so the article comes first.
(function initNoteList() {
    const list = document.querySelector('.docs-nav');
    if (list && window.matchMedia('(max-width: 1024px)').matches) list.removeAttribute('open');
})();

// "On this page": highlight the section currently being read.
(function initToc() {
    const links = [...document.querySelectorAll('.docs-toc a')];
    const sections = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
    if (!sections.length) return;

    function update() {
        const line = 140; // just below the floating menu
        let current = sections[0];
        for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s;
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1];
        links.forEach(a => a.classList.toggle('is-active', a.hash === `#${current.id}`));
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
})();
