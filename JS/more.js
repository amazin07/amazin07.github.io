// "See more" buttons: each one opens and closes the region named in its
// aria-controls attribute. Labels can be overridden per button with
// data-more-label and data-less-label.
document.addEventListener('DOMContentLoaded', () => {
    const buttonFor = new Map();

    function setOpen(region, open) {
        const button = buttonFor.get(region);

        if (!button) {
            return;
        }

        button.setAttribute('aria-expanded', String(open));
        region.classList.toggle('is-open', open);
        button.querySelector('.more-toggle-label').textContent = open
            ? button.dataset.lessLabel || 'See less'
            : button.dataset.moreLabel || 'See more';
    }

    document.querySelectorAll('[data-more-toggle]').forEach((button) => {
        const region = document.getElementById(button.getAttribute('aria-controls'));

        if (!region || !button.querySelector('.more-toggle-label')) {
            return;
        }

        buttonFor.set(region, button);
        button.addEventListener('click', () => {
            setOpen(region, button.getAttribute('aria-expanded') !== 'true');
        });
    });

    // A link to something inside a closed region (projects.html#beatflow)
    // opens every region around it, without animating, then scrolls to it.
    function revealHashTarget() {
        const target = document.getElementById(location.hash.slice(1));

        if (!target) {
            return;
        }

        let opened = false;

        for (let region = target.closest('.more'); region; region = region.parentElement.closest('.more')) {
            if (!region.classList.contains('is-open')) {
                region.style.transition = 'none';
                setOpen(region, true);
                void region.offsetHeight;
                region.style.transition = '';
                opened = true;
            }
        }

        if (opened) {
            target.scrollIntoView();
        }
    }

    revealHashTarget();
    window.addEventListener('hashchange', revealHashTarget);
});
