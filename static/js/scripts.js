const CONTENT_DIR = 'contents/';
const SECTION_NAMES = ['home', 'projects', 'publications', 'awards'];

window.addEventListener('DOMContentLoaded', async () => {
    // Bootstrap scroll navigation.
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav && window.bootstrap) {
        new bootstrap.ScrollSpy(document.body, { target: '#mainNav', offset: 90 });
    }

    // Close the mobile navigation after a section link is selected.
    const navbarToggler = document.querySelector('.navbar-toggler');
    document.querySelectorAll('#navbarResponsive .nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Load editable site settings from YAML.
    try {
        const response = await fetch(CONTENT_DIR + 'config.yml');
        if (!response.ok) throw new Error(`Could not load config.yml (${response.status})`);
        const configText = await response.text();
        const config = jsyaml.load(configText) || {};
        Object.entries(config).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element && value !== null && value !== undefined) element.innerHTML = value;
        });
        if (config.title) document.title = config.title;
    } catch (error) {
        console.error('Homepage configuration could not be loaded:', error);
    }

    // Load the page sections from Markdown files.
    if (window.marked) marked.setOptions({ gfm: true, breaks: false });
    await Promise.all(SECTION_NAMES.map(async (name) => {
        const target = document.getElementById(name + '-md');
        if (!target) return;
        try {
            const response = await fetch(CONTENT_DIR + name + '.md');
            if (!response.ok) throw new Error(`Could not load ${name}.md (${response.status})`);
            const markdown = await response.text();
            target.innerHTML = marked.parse(markdown);
        } catch (error) {
            target.innerHTML = `<p class="content-load-error">This section could not be loaded. Please check <code>contents/${name}.md</code>.</p>`;
            console.error(error);
        }
    }));

    // Typeset optional mathematical notation if MathJax is available.
    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise().catch((error) => console.warn('MathJax typesetting:', error));
    }
});
