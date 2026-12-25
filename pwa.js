// Install support. Works only when the app is served over https (or localhost).
(function () {
    'use strict';
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline support unavailable:', err));
    }

    // Floating "Install app" pill with a close button, the same as in Acacia POS.
    // It sits above the Support button and under drawers and pop-ups.
    let prompt = null, button = null;
    const KEY = 'acx_rider_install_hidden';
    const standalone = () => window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
    const remove = () => { button?.remove(); button = null; };
    const hidden = () => { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } };

    const show = () => {
        if (button || !document.body || standalone() || hidden()) return;
        button = document.createElement('div');
        button.style.cssText = 'position:fixed;right:16px;bottom:140px;z-index:44;display:flex;align-items:center;gap:6px;background:#059669;color:#fff;border-radius:999px;padding:5px 6px;font:600 13px system-ui,Segoe UI,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.28)';
        button.innerHTML = '<button type="button" style="border:0;background:none;color:inherit;font:inherit;padding:4px 4px 4px 10px;cursor:pointer">Install app</button>' +
            '<button type="button" data-x aria-label="Hide install button" style="border:0;background:none;color:inherit;font-size:16px;line-height:1;padding:4px 8px;opacity:.85;cursor:pointer">&times;</button>';
        button.addEventListener('click', async e => {
            if (e.target.hasAttribute('data-x')) {
                try { sessionStorage.setItem(KEY, '1'); } catch (x) {}
                remove();
                return;
            }
            if (!prompt) {
                // iPhone and some browsers have no install prompt, so say how to do it by hand
                const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
                alert(ios ? 'To install: tap Share, then "Add to Home Screen".'
                          : 'To install: open the browser menu, then choose "Install app" or "Add to Home screen".');
                return;
            }
            const p = prompt;
            prompt = null;
            remove();
            p.prompt();
            await p.userChoice;
        });
        document.body.appendChild(button);
    };

    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        prompt = e;
        if (document.body) show();
        else document.addEventListener('DOMContentLoaded', show, { once: true });
    });
    // show the button even if the browser never offers its own prompt
    window.addEventListener('load', () => setTimeout(show, 3000));
    window.addEventListener('appinstalled', remove);
})();
