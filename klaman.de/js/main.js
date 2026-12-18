(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs.
    // This build defaults to resetAnimation:true, which strips the "animated"
    // class on animationend so every reveal re-runs each time it scrolls back
    // into view. Turning it off makes each reveal play exactly once.
    new WOW({resetAnimation: false}).init();


    /* =========================================================
       Scroll handling - one throttled handler
       =========================================================
       Previously four separate unthrottled listeners ran on every scroll
       frame, and the link highlighter re-measured each nav link individually,
       forcing a layout recalculation per link per frame. All layout reads
       below are batched ahead of the writes so the browser flushes layout
       once per frame instead of once per element. */
    var $navContainer = $('.sticky-top .container');
    var $topbarWidth = $('.topbar .container').width();
    var $backToTop = $('.back-to-top');
    var $spyLinks = $('.navbar-nav a.nav-link');
    var $spyTargets = $spyLinks.map(function () {
        var href = $(this).attr('href') || '';
        // Only in-page fragments resolve to an element; skip cross-page links.
        return href.charAt(0) === '#' ? $(href) : $();
    });
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var scrollTicking = false;
    var backToTopVisible = null;

    var updateOnScroll = function () {
        // ---- reads (batched) ----
        var y = window.pageYOffset;
        var viewport = document.documentElement.clientWidth;
        var atBottom = (window.innerHeight + y) >= document.body.offsetHeight - 150;
        var probe = y + 100;
        var tops = [];
        var heights = [];
        var i;
        for (i = 0; i < $spyTargets.length; i++) {
            var el = $spyTargets[i];
            if (el && el.length) {
                tops[i] = el.offset().top;
                heights[i] = el.outerHeight();
            } else {
                tops[i] = null;
                heights[i] = 0;
            }
        }

        // ---- writes ----
        // The navbar picks up a shadow once the topbar has scrolled away.
        if (viewport > 992) {
            if (y > 45) {
                $navContainer.addClass('shadow-sm').css('max-width', '100%');
            } else {
                $navContainer.removeClass('shadow-sm').css('max-width', $topbarWidth);
            }
        } else {
            $navContainer.addClass('shadow-sm').css('max-width', '100%');
        }

        // Back-to-top only fades when its state actually changes.
        var showBackToTop = y > 300;
        if (showBackToTop !== backToTopVisible) {
            backToTopVisible = showBackToTop;
            $backToTop.stop(true, true).fadeTo(200, showBackToTop ? 1 : 0);
        }

        // Highlight the section in view; clear it at the footer.
        if (atBottom) {
            $spyLinks.removeClass('active');
        } else {
            for (i = 0; i < tops.length; i++) {
                if (tops[i] !== null && probe >= tops[i] && probe < tops[i] + heights[i]) {
                    $spyLinks.removeClass('active');
                    $spyLinks.eq(i).addClass('active');
                }
            }
        }

        scrollTicking = false;
    };

    var requestScrollUpdate = function () {
        if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateOnScroll);
        }
    };

    $(window).on('scroll resize', requestScrollUpdate);
    $(window).on('resize', function () {
        $topbarWidth = $('.topbar .container').width();
    });
    updateOnScroll();

    $backToTop.on('click', function (event) {
        event.preventDefault();
        // Native smooth scroll instead of a 1500ms jQuery tween, which also
        // meant loading easing.js for a single easeInOutExpo call.
        window.scrollTo({
            top: 0,
            behavior: reduceMotion.matches ? 'auto' : 'smooth'
        });
    });


    // Hero Header
    // Single image now, so there is nothing to rotate, loop or page through:
    // autoplay, arrows and dots are all off. The class name is kept because the
    // layout rules in style.css are written against it.
    $(".header-carousel").owlCarousel({
        items: 1,
        autoplay: false,
        autoplayTimeout: 7000,
        smartSpeed: 800,
        center: false,
        dots: false,
        loop: false,
        margin: 0,
        nav : false
    });



    // Project carousel
    $(".project-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        smartSpeed: 600,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : false,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:2
            }
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


    // Back to top button, smooth active link switching and language handling
   // are all handled by the single throttled scroll handler above.
   // Language handling lives in the inline script in Header.php, which applies
   // the class to <html> before first paint. Nothing to do here.

})(jQuery);


/* =========================================================
   Language switcher
   =========================================================
   The click handlers live in the inline script in Header.php, next to
   window.setLanguage. They are deliberately not wired up here: this file
   starts with })(jQuery), so anything jQuery-dependent stops working
   whenever the CDN request for jQuery fails. */


/* =========================================================
   Contact form: validation, language sync, clean URL
   ========================================================= */
(function () {
    "use strict";

    var form = document.querySelector('[data-contact-form]');
    if (!form) { return; }

    var langField = form.querySelector('[data-contact-lang]');
    var submitBtn = form.querySelector('button[type="submit"]');

    // Keep the server-side email language in sync with the visible language.
    var syncLang = function () {
        if (langField) {
            langField.value = document.documentElement.classList.contains('lang-de') ? 'de' : 'en';
        }
    };
    syncLang();

    // window.setLanguage() dispatches 'languagechange' after every switch.
    document.addEventListener('languagechange', syncLang);

    var messages = {
        de: {
            name: 'Bitte geben Sie Ihren Namen an.',
            email: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
            message: 'Bitte schreiben Sie eine kurze Nachricht (mindestens 10 Zeichen).'
        },
        en: {
            name: 'Please enter your name.',
            email: 'Please enter a valid email address.',
            message: 'Please write a short message (at least 10 characters).'
        }
    };

    var isGerman = function () {
        return document.documentElement.classList.contains('lang-de');
    };

    var setInvalid = function (field, message) {
        if (!field) { return; }
        field.classList.add('is-invalid');
        var feedback = field.parentNode.querySelector('.invalid-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            field.parentNode.appendChild(feedback);
        }
        feedback.textContent = message;
    };

    var clearInvalid = function (field) {
        if (!field) { return; }
        field.classList.remove('is-invalid');
        var feedback = field.parentNode.querySelector('.invalid-feedback');
        if (feedback) { feedback.remove(); }
    };

    form.addEventListener('submit', function (event) {
        var lang = isGerman() ? 'de' : 'en';
        var copy = messages[lang];
        var name = form.elements.name;
        var email = form.elements.email;
        var message = form.elements.message;
        var ok = true;

        [name, email, message].forEach(clearInvalid);

        if (!name.value.trim()) {
            setInvalid(name, copy.name);
            ok = false;
        }

        if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
            setInvalid(email, copy.email);
            ok = false;
        }

        if (message.value.trim().length < 10) {
            setInvalid(message, copy.message);
            ok = false;
        }

        if (!ok) {
            event.preventDefault();
            var first = form.querySelector('.is-invalid');
            if (first) { first.focus(); }
            return;
        }

        syncLang();
        if (submitBtn) {
            submitBtn.disabled = true;
            var label = submitBtn.querySelector('.lang-en');
            if (label) { label.textContent = 'Sending...'; }
        }
    });

    // Strip ?contact=... from the address bar once the alert is on screen.
    var alertBox = document.querySelector('[data-contact-alert]');
    if (alertBox && window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title,
            window.location.pathname + window.location.hash);
    }

    if (alertBox) {
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
})();


/* =========================================================
   Partner logo marquee (index.php)
   =========================================================
   The scroll itself is a CSS animation declared next to the markup, so the
   strip still moves if this file never runs. Here it is handed over to the
   Web Animations API, which buys three things CSS cannot do on its own:
   a hover slow-down that eases instead of snapping, a hard pause while the
   section is off screen, and a real pause control for keyboard users
   (WCAG 2.2.2 - the CSS version could only be stopped with a mouse). */
(function () {
    "use strict";

    var viewport = document.querySelector('[data-partners-viewport]');
    var track = document.querySelector('[data-partners-track]');
    if (!viewport || !track) { return; }

    var toggle = document.querySelector('[data-partners-toggle]');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    var NORMAL_RATE = 1;
    var HOVER_RATE = 0.25;

    var labels = {
        en: { pause: 'Pause partner logos', resume: 'Resume partner logos' },
        de: { pause: 'Partnerlogos anhalten', resume: 'Partnerlogos fortsetzen' }
    };

    var anim = null;
    var paused = false;
    var onScreen = false;
    var slow = false;
    var hold = false;

    var isGerman = function () {
        return document.documentElement.classList.contains('lang-de');
    };

    // The button only exists to pause, so it stays hidden - and so does its
    // handler - for visitors who asked for no motion at all.
    var syncLabel = function () {
        if (!toggle || reduceMotion.matches) { return; }
        var copy = labels[isGerman() ? 'de' : 'en'];
        toggle.textContent = paused ? copy.resume : copy.pause;
        toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
    };

    // There are four separate reasons to stop: the user hit pause, the pointer
    // or keyboard focus is on a logo, the visitor asked for no motion, or the
    // strip has scrolled out of sight.
    var refresh = function () {
        if (!anim) { return; }
        if (paused || hold || reduceMotion.matches || !onScreen) {
            anim.pause();
        } else {
            anim.play();
        }
    };

    // Hover eases the strip down to a quarter speed. Freezing it outright
    // reads as a glitch; a slowdown reads as responsive. This reads the
    // current state rather than being called per event, so releasing the
    // pause button while the pointer is still over the strip stays slow.
    var applyRate = function () {
        if (!anim) { return; }
        var shouldSlow = slow && !paused && !reduceMotion.matches && onScreen;
        anim.playbackRate = shouldSlow ? HOVER_RATE : NORMAL_RATE;
    };

    var setSlow = function (state) {
        slow = state;
        applyRate();
    };

    if (typeof track.animate === 'function') {
        track.classList.add('is-waapi');
        anim = track.animate(
            [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-50%)' }
            ],
            {
                duration: 55000,
                iterations: Infinity,
                easing: 'linear'
            }
        );
    }

    // Hovering the strip, or tabbing onto the pause control, slows it down.
    viewport.addEventListener('mouseenter', function () { setSlow(true); });
    viewport.addEventListener('mouseleave', function () { setSlow(false); });

    // The logos are the links, and a logo that drifts while you are trying to
    // click it is a frustrating target. So touching a link stops the strip dead
    // rather than just slowing it - the quarter-speed hover applies to the
    // empty space between logos. Delegated, because there are two copies of
    // every logo in the track.
    var onLink = function (event, state) {
        if (!event.target.closest || !event.target.closest('.klaman-partners__link')) { return; }
        hold = state;
        refresh();
    };
    viewport.addEventListener('mouseover', function (e) { onLink(e, true); });
    viewport.addEventListener('mouseout', function (e) { onLink(e, false); });
    viewport.addEventListener('focusin', function (e) { onLink(e, true); });
    viewport.addEventListener('focusout', function (e) { onLink(e, false); });

    // An infinite animation still costs compositing time once it has scrolled
    // out of view, so stop it rather than leaving it running off-screen.
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            onScreen = entries[0].isIntersecting;
            refresh();
            applyRate();
        }, { threshold: 0 });
        observer.observe(viewport);
    } else {
        onScreen = true;
    }

    if (toggle) {
        // Tabbing onto the control slows the strip down, so a keyboard user
        // can read the logos before deciding to stop them.
        toggle.addEventListener('focus', function () { setSlow(true); });
        toggle.addEventListener('blur', function () { setSlow(false); });

        toggle.addEventListener('click', function () {
            paused = !paused;
            // Also covers the no-Web-Animations fallback, where the running
            // animation is the CSS one.
            track.classList.toggle('is-paused', paused);
            refresh();
            applyRate();
            syncLabel();
        });
    }

    if (reduceMotion.addEventListener) {
        reduceMotion.addEventListener('change', function () {
            refresh();
            applyRate();
            syncLabel();
        });
    }

    // window.setLanguage() in Header.php dispatches this after every switch.
    document.addEventListener('languagechange', syncLabel);

    syncLabel();
})();
