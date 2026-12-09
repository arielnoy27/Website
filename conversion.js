/* ============================================================
   conversion.js | small conversion helpers, loaded after common.js
   - Show-card CTAs pre-select the matching event type in the form.
   - Every [data-cta] click is recorded to dataLayer when present,
     so analytics can count which calls to action work.
   ============================================================ */
(function () {
    'use strict';

    document.addEventListener('click', function (event) {
        var eventTrigger = event.target.closest('[data-event-type]');
        if (eventTrigger) {
            var select = document.getElementById('eventType');
            var value = eventTrigger.getAttribute('data-event-type');
            if (select && value) {
                select.value = value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
            }
        }

        var ctaTrigger = event.target.closest('[data-cta]');
        if (ctaTrigger && window.dataLayer && typeof window.dataLayer.push === 'function') {
            window.dataLayer.push({
                event: 'cta_click',
                cta_id: ctaTrigger.getAttribute('data-cta')
            });
        }
    });

    /* WhatsApp buttons with data-wa-message open a chat with the message
       already written. The text is encoded here, so the markup stays readable. */
    document.querySelectorAll('[data-wa-message]').forEach(function (link) {
        var base = 'https://api.whatsapp.com/send?phone=972527590190';
        link.setAttribute('href', base + '&text=' + encodeURIComponent(link.getAttribute('data-wa-message')));
    });

    /* Nav "Check my date" button: hidden while the hero is on screen,
       revealed once the visitor has scrolled past it. The navbar gets
       the class .is-past-hero; desktop-conversion.css does the fade.
       rootMargin shifts the top edge down by the nav height, so the
       switch happens when the hero slides under the bar, not before. */
    var hero = document.getElementById('home');
    var navbar = document.getElementById('navbar');
    if (hero && navbar && 'IntersectionObserver' in window) {
        var navHeight = 72;
        var heroObserver = new IntersectionObserver(function (entries) {
            navbar.classList.toggle('is-past-hero', !entries[0].isIntersecting);
        }, { threshold: 0, rootMargin: '-' + navHeight + 'px 0px 0px 0px' });
        heroObserver.observe(hero);
    }
})();
