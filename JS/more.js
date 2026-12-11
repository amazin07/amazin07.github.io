// "See more" buttons: each one opens and closes the region named in its
// aria-controls attribute. Labels can be overridden per button with
// data-more-label and data-less-label.
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-more-toggle]').forEach((button) => {
        const region = document.getElementById(button.getAttribute('aria-controls'));
        const label = button.querySelector('.more-toggle-label');

        if (!region || !label) {
            return;
        }

        const moreLabel = button.dataset.moreLabel || 'See more';
        const lessLabel = button.dataset.lessLabel || 'See less';

        button.addEventListener('click', () => {
            const open = button.getAttribute('aria-expanded') !== 'true';

            button.setAttribute('aria-expanded', String(open));
            region.classList.toggle('is-open', open);
            label.textContent = open ? lessLabel : moreLabel;
        });
    });
});
