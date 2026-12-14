// ==========================================================
// Refonte : menu mobile et animations d'apparition
// ==========================================================

// ---------- Menu mobile ----------
const burger = document.querySelector('.burger');
const menuMobile = document.getElementById('menu-mobile');

function setMenu(ouvert) {
    document.documentElement.classList.toggle('menu-ouvert', ouvert);
    burger.setAttribute('aria-expanded', String(ouvert));
    burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    // fermé, le menu sort de l'ordre de tabulation
    menuMobile.inert = !ouvert;
}

if (burger && menuMobile) {
    setMenu(false);

    burger.addEventListener('click', () => {
        setMenu(!document.documentElement.classList.contains('menu-ouvert'));
    });

    // un lien choisi referme le menu
    menuMobile.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.documentElement.classList.contains('menu-ouvert')) {
            setMenu(false);
            burger.focus();
        }
    });

    // repasser en grand écran referme le menu
    matchMedia('(min-width: 1001px)').addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
    });
}

// ---------- Apparitions au défilement ----------
// Chaque groupe : les éléments qui apparaissent, décalés les uns après les autres.
const GROUPES = [
    '.case__entete',
    '.bloc__intro',
    '.apropos__texte > *',
    '.domaines > li',
    '.outils__groupe',
    '.case__texte > *',
    '.case__visuels > *',
    '.case__aussi',
    '.sous-titre',
    '.projets > *',
    '.archives',
    '.parcours > li',
    '.joindre > *',
];

const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduit && 'IntersectionObserver' in window) {
    const cibles = [];

    GROUPES.forEach((selecteur) => {
        document.querySelectorAll(selecteur).forEach((el) => {
            // rang dans son parent, pour décaler l'apparition (plafonné)
            const rang = Array.prototype.indexOf.call(el.parentElement.children, el);
            el.style.setProperty('--rang', Math.min(rang, 6));
            el.classList.add('anim');
            cibles.push(el);
        });
    });

    const observateur = new IntersectionObserver((entrees) => {
        entrees.forEach((entree) => {
            if (entree.isIntersecting) {
                entree.target.classList.add('visible');
                observateur.unobserve(entree.target);
            }
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    cibles.forEach((el) => observateur.observe(el));
}

// Activité GitHub en fond du hero : une case par jour, 53 semaines en colonnes.
(function () {
    const svg = document.querySelector('.hero__activite-grille');
    if (!svg) return;

    fetch('data/activite-github.json')
        .then(r => (r.ok ? r.json() : null))
        .then(donnees => {
            if (!donnees) return;
            const PAS = 14;      // taille d'une case + espace
            const CASE = 11;
            const NS = 'http://www.w3.org/2000/svg';
            const semaines = donnees.semaines;

            svg.setAttribute('viewBox', `0 0 ${semaines.length * PAS} ${7 * PAS}`);
            const frag = document.createDocumentFragment();
            semaines.forEach((jours, x) => {
                jours.forEach((niveau, y) => {
                    if (niveau === null) return;
                    const r = document.createElementNS(NS, 'rect');
                    r.setAttribute('x', x * PAS);
                    r.setAttribute('y', y * PAS);
                    r.setAttribute('width', CASE);
                    r.setAttribute('height', CASE);
                    r.setAttribute('rx', 2);
                    r.setAttribute('class', 'n' + niveau);
                    frag.append(r);
                });
            });
            svg.append(frag);
            svg.closest('.hero__activite').classList.add('prete');
        })
        .catch(() => { /* sans données, le hero reste tel quel */ });
})();
