/*
 * Mobile hamburger menu for electoral-vote.com.
 *
 * Included on every page (after style.css). Adds a hamburger button to the
 * upper-left corner of the red header banner, and a popup menu with the main
 * site links. Both are only displayed on mobile-width screens (see the
 * "Hamburger menu" section of style.css); on desktop the main page shows the
 * same links in its left sidebar.
 *
 * Link URLs are relative to this script's directory (evp2026/), so the menu
 * works on any page regardless of its depth, and on test deployments under a
 * sub-path.
 */
(function () {
    // [link, icon, label]: relative to this script's directory, or absolute URLs.
    // Generated from the sidebar menu (<ul class="nav">) in /index.html by
    // .github/scripts/scrape.py; edits between the markers are overwritten.
    // BEGIN ITEMS
    var ITEMS = [
        ['Info/welcome.html', 'Art/Icon-welcome.gif', 'Welcome & FAQs'],
        ['Senate/senate_polls.html', 'Art/Icon-table.gif', 'Table of Senate polls'],
        ['Senate/Graphs/all.html', 'Art/Icon-graph.gif', 'Senate graphs'],
        ['Senate/averages.html', 'Art/Icon-averages.gif', 'Senate averages'],
        ['Senate/Tipping_point/Nov02.html', 'Art/Icon-gradient.gif', 'Tipping-point-state'],
        ['House/retirements.html', 'Art/Icon-retirement.gif', 'Congress: retirements'],
        ['Governor/governor_races.html', 'Art/Icon-governor.gif', "Governors' races"],
        ['Info/bloggers.html', 'Art/Icon-mouth.gif', 'Icons for bloggers'],
        ['Info/datagalore.html', 'Art/Icon-data.gif', 'Data galore']
    ];
    // END ITEMS

    var script = document.currentScript;
    var base = script ? script.src.replace(/[^\/]*$/, '') : '';

    function url(path) {
        return /^[a-z]+:/i.test(path) ? path : base + path;
    }

    function init() {
        var bar = document.querySelector('.header .bar');
        if (!bar || bar.querySelector('.nav-toggle')) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-toggle';
        btn.setAttribute('aria-label', 'Menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'nav-popup');
        btn.innerHTML = '<span></span><span></span><span></span>';

        var popup = document.createElement('nav');
        popup.className = 'nav-popup';
        popup.id = 'nav-popup';
        popup.setAttribute('aria-label', 'Main menu');
        var ul = document.createElement('ul');
        ITEMS.forEach(function (item) {
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = url(item[0]);
            if (item[1]) {
                var img = document.createElement('img');
                img.src = url(item[1]);
                img.alt = '';
                a.appendChild(img);
            }
            a.appendChild(document.createTextNode(item[2]));
            li.appendChild(a);
            ul.appendChild(li);
        });
        popup.appendChild(ul);

        bar.insertBefore(popup, bar.firstChild);
        bar.insertBefore(btn, bar.firstChild);

        function isOpen() {
            return document.body.classList.contains('nav-open');
        }
        function setOpen(open) {
            document.body.classList.toggle('nav-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(!isOpen());
        });
        // Close on a tap outside the menu, or on a menu link.
        document.addEventListener('click', function (e) {
            if (isOpen() && (!popup.contains(e.target) || e.target.closest('a'))) {
                setOpen(false);
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
