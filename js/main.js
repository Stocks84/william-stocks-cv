// Tailwind script
function initializeTailwind() {
    document.documentElement.style.setProperty('--accent', '#22d3ee');
}

// Dark mode toggle
function toggleDarkMode() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    
    const iconDesktop = document.getElementById('darkIcon');
    const iconMobile = document.getElementById('darkIconMobile');
    
    const isDark = html.classList.contains('dark');
    
    if (isDark) {
        if (iconDesktop) {
            iconDesktop.classList.remove('fa-moon');
            iconDesktop.classList.add('fa-sun');
        }
        if (iconMobile) {
            iconMobile.classList.remove('fa-moon');
            iconMobile.classList.add('fa-sun');
        }
        localStorage.setItem('theme', 'dark');
    } else {
        if (iconDesktop) {
            iconDesktop.classList.remove('fa-sun');
            iconDesktop.classList.add('fa-moon');
        }
        if (iconMobile) {
            iconMobile.classList.remove('fa-sun');
            iconMobile.classList.add('fa-moon');
        }
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const iconDesktop = document.getElementById('darkIcon');
    const iconMobile = document.getElementById('darkIconMobile');
    
    const isDark = savedTheme === 'dark';
    
    if (isDark) {
        document.documentElement.classList.add('dark');
        if (iconDesktop) {
            iconDesktop.classList.remove('fa-moon');
            iconDesktop.classList.add('fa-sun');
        }
        if (iconMobile) {
            iconMobile.classList.remove('fa-moon');
            iconMobile.classList.add('fa-sun');
        }
    } else {
        document.documentElement.classList.remove('dark');
        if (iconDesktop) {
            iconDesktop.classList.add('fa-moon');
            iconDesktop.classList.remove('fa-sun');
        }
        if (iconMobile) {
            iconMobile.classList.add('fa-moon');
            iconMobile.classList.remove('fa-sun');
        }
    }
}

// CV Theme Toggle: Mountain (cool dark) vs Traditional (light classic)
let currentTheme = 'mountain';

function toggleCVTheme() {
    const body = document.body;
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const iconMobile = document.getElementById('themeIconMobile');
    const labelMobile = document.getElementById('themeLabelMobile');
    
    if (currentTheme === 'mountain') {
        // Switch to Traditional
        body.classList.remove('mountain');
        body.classList.add('traditional');
        currentTheme = 'traditional';
        
        if (icon) icon.classList.replace('fa-mountain', 'fa-file-lines');
        if (label) label.textContent = 'Mountain';
        if (iconMobile) iconMobile.classList.replace('fa-mountain', 'fa-file-lines');
        if (labelMobile) labelMobile.textContent = 'Switch to Mountain View';
        
        localStorage.setItem('cvTheme', 'traditional');
    } else {
        // Switch to Mountain
        body.classList.remove('traditional');
        body.classList.add('mountain');
        currentTheme = 'mountain';
        
        if (icon) icon.classList.replace('fa-file-lines', 'fa-mountain');
        if (label) label.textContent = 'Classic';
        if (iconMobile) iconMobile.classList.replace('fa-file-lines', 'fa-mountain');
        if (labelMobile) labelMobile.textContent = 'Switch to Classic View';
        
        localStorage.setItem('cvTheme', 'mountain');
    }
}

function loadCVTheme() {
    const saved = localStorage.getItem('cvTheme') || 'mountain';
    const body = document.body;
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const iconMobile = document.getElementById('themeIconMobile');
    const labelMobile = document.getElementById('themeLabelMobile');
    
    if (saved === 'traditional') {
        body.classList.remove('mountain');
        body.classList.add('traditional');
        currentTheme = 'traditional';
        
        if (icon) icon.classList.replace('fa-mountain', 'fa-file-lines');
        if (label) label.textContent = 'Mountain';
        if (iconMobile) iconMobile.classList.replace('fa-mountain', 'fa-file-lines');
        if (labelMobile) labelMobile.textContent = 'Switch to Mountain View';
    } else {
        body.classList.add('mountain');
        currentTheme = 'mountain';
        if (label) label.textContent = 'Classic';
        if (labelMobile) labelMobile.textContent = 'Switch to Classic View';
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('hamburgerIcon');
    
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        menu.classList.add('hidden');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function clamp01(n) {
    if (n < 0) return 0;
    if (n > 1) return 1;
    return n;
}

function segment(p, start, end) {
    return clamp01((p - start) / (end - start));
}

function smoothstep(t) {
    return t * t * (3 - 2 * t);
}

function setSkillWidths() {
    document.querySelectorAll('.skill-bar').forEach(function (bar) {
        bar.classList.add('is-in');
    });
}

function revealElement(el) {
    if (!el || el.classList.contains('visible')) return;
    el.classList.add('visible');
    if (!el.classList.contains('project-card')) return;
    el.addEventListener('transitionend', function onEnd(ev) {
        if (ev.propertyName !== 'opacity') return;
        el.style.transitionDelay = '0s';
        el.removeEventListener('transitionend', onEnd);
    });
}

// Animate skill bars on scroll
function animateSkillBars() {
    var bars = document.querySelectorAll('.skill-bar');
    if (!bars.length) return;

    if (reducedMotion() || !('IntersectionObserver' in window)) {
        setSkillWidths();
        return;
    }

    var skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            setSkillWidths();
            observer.disconnect();
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    observer.observe(skillsSection);
}

// Scroll animations. Hidden state is CSS under html.js only.
function initScrollAnimations() {
    var elements = document.querySelectorAll('.scroll-animate');

    if (reducedMotion() || !('IntersectionObserver' in window)) {
        elements.forEach(revealElement);
        setSkillWidths();
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            revealElement(entry.target);
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    elements.forEach(function (el) { observer.observe(el); });

    window.setTimeout(function () {
        document.querySelectorAll('.scroll-animate:not(.visible)').forEach(revealElement);
        setSkillWidths();
    }, 2000);
}

// Project data
const projects = [
    {
        title: "Luka vs Toys",
        description: "A fun, interactive web app designed specifically for a 4-year-old child. Features a simple rock-paper-scissors game and quick, safe access to the child's favourite YouTube channels. Built with a clean, responsive, and child-friendly interface.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        live: "https://stocks84.github.io/Luka_vs_Toys/",
        github: "https://github.com/Stocks84/Luka_vs_Toys"
    },
    {
        title: "Sanja Savasana Retreat",
        description: "Elegant single-page website for a yoga retreat in Austria. My very first front-end project, focused on creating a peaceful, professional online presence with calming design aesthetics and clear information architecture.",
        tech: ["HTML5", "CSS3"],
        live: "https://stocks84.github.io/Sanja-Savasana-Retreat/",
        github: "https://github.com/Stocks84/Sanja-Savasana-Retreat"
    },
    {
        title: "Ski School Pro",
        description: "A full-stack web application that allows clients to browse available ski instructors and book private lessons. Includes user authentication, an admin dashboard for instructors, lesson management, and booking system. Built with a robust backend and clean frontend.",
        tech: ["HTML5", "CSS3", "JavaScript", "Python", "Django", "MySQL", "Bootstrap", "jQuery"],
        live: "https://ski-school-pro-2-4db020aae0bc.herokuapp.com/",
        github: "https://github.com/Stocks84/Ski-School-Pro"
    },
    {
        title: "Old Fashion",
        description: "A full-stack social platform where users can create, share, and discover drinking games through a social media-style interface. Features user authentication, post creation, commenting system, and a clean, modern user experience.",
        tech: ["HTML5", "CSS3", "JavaScript", "React", "Python", "Django REST Framework", "MySQL", "Bootstrap"],
        live: "#",
        github: "https://github.com/Stocks84/Old-Fashion"
    },
    {
        title: "Will's Body",
        description: "An offline-first gym tracker PWA built in vanilla JavaScript with no build step. Features a floating rest timer, workout logging with session history, progression suggestions, and metallic dark/light themes, with all data stored on the device.",
        tech: ["HTML5", "CSS3", "JavaScript", "PWA", "Service Worker"],
        live: "https://stocks84.github.io/wills-body/",
        github: "https://github.com/Stocks84/wills-body"
    }
];

function showProjectModal(index) {
    const project = projects[index];
    const modal = document.getElementById('projectModal');
    
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    
    // Tech tags
    const techContainer = document.getElementById('modalTech');
    techContainer.innerHTML = '';
    project.tech.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        techContainer.appendChild(span);
    });
    
    // Links
    const liveLink = document.getElementById('modalLiveLink');
    const githubLink = document.getElementById('modalGithubLink');
    
    if (project.live && project.live !== '#') {
        liveLink.href = project.live;
        liveLink.style.display = 'flex';
    } else {
        liveLink.style.display = 'none';
    }
    
    githubLink.href = project.github;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function hideProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('flex');
    modal.classList.add('hidden');
}

// Print / Save as PDF - works reliably on both desktop and mobile
function downloadPDF() {
    const btns = document.querySelectorAll('button[onclick*="downloadPDF"]');
    const originalTexts = [];
    btns.forEach((btn, i) => {
        originalTexts[i] = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-2"></i> Preparing...`;
    });

    const wasMountain = document.body.classList.contains('mountain');

    // Switch to clean traditional layout
    document.body.classList.remove('mountain');
    document.body.classList.add('traditional');

    // Hide nav for clean print
    const nav = document.querySelector('nav');
    if (nav) nav.style.display = 'none';

    // Small delay so layout settles (important on mobile)
    setTimeout(() => {
        // Try to trigger print dialog
        try {
            window.print();
        } catch (e) {
            console.log('Print dialog not triggered automatically');
        }

        // Show helpful message for mobile users (where window.print() often does nothing)
        const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
        if (isMobile) {
            setTimeout(() => {
                const msg = document.createElement('div');
                msg.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#0f172a;color:#e2e8f0;padding:16px 20px;border-radius:16px;font-size:13px;max-width:88%;text-align:center;z-index:99999;box-shadow:0 10px 15px -3px rgb(0 0 0 / 0.4);border:1px solid #334155';
                msg.innerHTML = `
                    <div style="margin-bottom:8px;font-weight:600;">Print dialog didn't appear?</div>
                    <div style="font-size:12px;line-height:1.4;">Tap your browser's <strong>Share</strong> button (usually bottom or top right) → choose <strong>Print</strong> or <strong>Save as PDF</strong></div>
                `;
                document.body.appendChild(msg);
                
                // Auto-remove after 12 seconds
                setTimeout(() => {
                    if (msg && msg.parentNode) msg.parentNode.removeChild(msg);
                }, 12000);
            }, 600);
        }

        // Restore everything after print dialog closes (or after delay on mobile)
        setTimeout(() => {
            if (nav) nav.style.display = '';
            document.body.classList.remove('traditional');
            if (wasMountain) document.body.classList.add('mountain');

            btns.forEach((btn, i) => {
                btn.disabled = false;
                btn.innerHTML = originalTexts[i];
            });
        }, isMobile ? 2500 : 600);
    }, 220);
}

// Keyboard support for modal
function initKeyboardControls() {
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape") {
            const modal = document.getElementById('projectModal');
            if (!modal.classList.contains('hidden')) {
                hideProjectModal();
            }
        }
    });
}

var motion = {
    welcome: null,
    face: null,
    btn: null,
    apron: null,
    qr: null,
    typeEls: [],
    items: [],
    icons: [],
    railFill: null,
    ended: true,
    handoff: false,
    activeStage: false,
    ticking: false,
    lastDoc: -1,
    lastRail: -1,
    railCurrent: -2,
    welcomeKey: '',
    probe: null
};

function layoutRail() {
    var timeline = document.querySelector('.timeline');
    var rail = document.querySelector('.timeline-rail');
    if (!timeline || !rail || motion.icons.length < 2) return;
    var tRect = timeline.getBoundingClientRect();
    var first = motion.icons[0].getBoundingClientRect();
    var last = motion.icons[motion.icons.length - 1].getBoundingClientRect();
    var top = first.top - tRect.top;
    var height = Math.max(0, last.top - first.top);
    if (Math.abs((parseFloat(rail.style.top) || 0) - top) > 0.5) rail.style.top = top + 'px';
    if (Math.abs((parseFloat(rail.style.height) || 0) - height) > 0.5) rail.style.height = height + 'px';
}

function fitWordmark() {
    var el = document.querySelector('.footer-wordmark');
    if (!el) return;
    var container = el.closest('.max-w-7xl');
    if (!container) return;
    var cs = getComputedStyle(container);
    var available = container.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 1;
    if (!(available > 0)) return;

    if (!motion.probe) {
        var holder = document.createElement('div');
        holder.className = 'no-print';
        holder.setAttribute('aria-hidden', 'true');
        holder.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;';
        var probe = document.createElement('span');
        probe.style.cssText = 'display:inline-block;white-space:nowrap;font-weight:600;letter-spacing:-0.03em;line-height:0.9;';
        holder.appendChild(probe);
        document.body.appendChild(holder);
        motion.probe = probe;
    }

    var font = getComputedStyle(el);
    motion.probe.style.fontFamily = font.fontFamily;
    motion.probe.textContent = el.textContent;
    motion.probe.style.fontSize = '100px';
    var measured = motion.probe.scrollWidth || motion.probe.getBoundingClientRect().width;
    if (!(measured > 0)) return;
    var size = 100 * (available / measured);
    if (size < 28) size = 28;
    if (size > 72) size = 72;
    motion.probe.style.fontSize = size + 'px';
    var fitted = motion.probe.scrollWidth || motion.probe.getBoundingClientRect().width;
    if (fitted > available && size > 28) size = Math.max(28, size * (available / fitted));
    var next = (Math.round(size * 100) / 100) + 'px';
    if (el.style.fontSize !== next) el.style.fontSize = next;
}

function initFooterWordmark() {
    fitWordmark();
    var container = document.querySelector('footer .max-w-7xl');
    if (!container || !('ResizeObserver' in window)) return;
    var observer = new ResizeObserver(function () {
        fitWordmark();
        layoutRail();
        scheduleFrame();
    });
    observer.observe(container);
    var timeline = document.querySelector('.timeline');
    if (timeline) observer.observe(timeline);
}

function initTimeline() {
    motion.items = Array.prototype.slice.call(document.querySelectorAll('#experience .timeline-item'));
    motion.icons = motion.items.map(function (item) { return item.firstElementChild; }).filter(Boolean);
    motion.railFill = document.querySelector('.timeline-rail__fill');
    layoutRail();
}

function clearWelcomeMotion() {
    motion.typeEls.forEach(function (el) {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.willChange = '';
    });
    if (motion.qr) {
        motion.qr.style.transform = '';
        motion.qr.style.opacity = '';
        motion.qr.style.willChange = '';
    }
    if (motion.apron) {
        motion.apron.style.transform = '';
        motion.apron.style.willChange = '';
    }
}

function settleName() {
    var name = document.getElementById('welcomeName');
    if (!name || document.documentElement.classList.contains('no-welcome')) return;
    if (reducedMotion()) return;
    var fontsAlready = !document.fonts || document.fonts.status === 'loaded';
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            name.classList.add('is-settled');
            if (fontsAlready || !document.fonts) return;
            document.fonts.ready.then(function () {
                if (motion.handoff || motion.ended) {
                    name.classList.add('is-settled');
                    return;
                }
                name.classList.remove('is-settled');
                void name.offsetWidth;
                requestAnimationFrame(function () { name.classList.add('is-settled'); });
            });
        });
    });
}

function setCvInert(on) {
    var nodes = document.body.children;
    for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].id === 'welcome') continue;
        if (on) nodes[i].setAttribute('inert', '');
        else nodes[i].removeAttribute('inert');
    }
}

function releaseWelcomeDialog() {
    motion.handoff = true;
    if (motion.welcome) motion.welcome.removeAttribute('aria-modal');
    setCvInert(false);
}

function endWelcome() {
    if (motion.ended) return;
    motion.ended = true;
    motion.handoff = true;
    document.documentElement.classList.remove('welcome-open');
    setCvInert(false);
    if (motion.welcome) {
        clearWelcomeMotion();
        motion.welcome.hidden = true;
        motion.welcome.setAttribute('inert', '');
        motion.welcome.removeAttribute('aria-modal');
        motion.welcome.removeAttribute('role');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    var heading = document.querySelector('header h1');
    if (heading) {
        try { heading.focus({ preventScroll: true }); } catch (err) { heading.focus(); }
    }
    motion.lastDoc = -1;
    scheduleFrame();
}

function startHandoff() {
    if (motion.ended) return;
    releaseWelcomeDialog();
    if (reducedMotion() || !motion.activeStage) {
        endWelcome();
        return;
    }
    var start = document.getElementById('cv-start');
    if (start) start.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function onWelcomeKey(e) {
    if (motion.ended) return;
    if (e.key === 'Escape') {
        var modal = document.getElementById('projectModal');
        if (modal && !modal.classList.contains('hidden')) return;
        e.preventDefault();
        endWelcome();
        return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && !motion.handoff && e.target === motion.btn) {
        e.preventDefault();
        startHandoff();
    }
}

function initWelcome() {
    var welcome = document.getElementById('welcome');
    var btn = document.getElementById('welcomeBtn');
    motion.welcome = welcome;
    motion.btn = btn;
    if (!welcome || !btn) return;

    motion.face = welcome.querySelector('.welcome-face');
    motion.apron = welcome.querySelector('.welcome-apron');
    motion.qr = welcome.querySelector('.welcome-qr');
    motion.typeEls = Array.prototype.slice.call(welcome.querySelectorAll('.welcome-kicker, #welcomeName, #welcomeHint, #welcomeBtn'));

    if (document.documentElement.classList.contains('no-welcome')) {
        welcome.hidden = true;
        welcome.setAttribute('inert', '');
        document.documentElement.classList.remove('welcome-open');
        motion.ended = true;
        motion.activeStage = false;
        return;
    }

    document.documentElement.classList.add('welcome-open');
    motion.ended = false;
    motion.handoff = false;
    motion.activeStage = !reducedMotion();
    setCvInert(true);
    settleName();
    try { btn.focus({ preventScroll: true }); } catch (err) { btn.focus(); }

    welcome.addEventListener('click', function (e) {
        if (motion.ended) return;
        if (e.target.closest('.welcome-qr')) return;
        e.preventDefault();
        startHandoff();
    });
    document.addEventListener('keydown', onWelcomeKey);
}

function applyWelcome(p) {
    var typeT = smoothstep(segment(p, 0.20, 0.70));
    var qrT = smoothstep(segment(p, 0.20, 0.75));
    var apronT = smoothstep(segment(p, 0.45, 1));
    var key = typeT.toFixed(3) + '|' + qrT.toFixed(3) + '|' + apronT.toFixed(3);
    if (key === motion.welcomeKey) return;
    motion.welcomeKey = key;

    var yType = (-20 * typeT).toFixed(2);
    var opType = (1 - typeT).toFixed(3);
    var moving = p > 0.001 && p < 0.99;
    motion.typeEls.forEach(function (el) {
        el.style.transform = 'translate3d(0, ' + yType + 'px, 0)';
        el.style.opacity = opType;
        el.style.willChange = moving ? 'transform' : '';
    });
    if (motion.qr) {
        var scale = (1 - 0.04 * qrT).toFixed(4);
        motion.qr.style.transform = 'translate3d(0, ' + (16 * qrT).toFixed(2) + 'px, 0) scale(' + scale + ')';
        motion.qr.style.opacity = (1 - qrT).toFixed(3);
        motion.qr.style.willChange = moving ? 'transform' : '';
    }
    if (motion.apron) {
        motion.apron.style.transform = 'translate3d(0, ' + ((1 - apronT) * 100).toFixed(2) + '%, 0)';
        motion.apron.style.willChange = moving ? 'transform' : '';
    }
}

function writeRail(read) {
    if (!read) return;
    if (Math.abs(read.p - motion.lastRail) >= 0.0008) {
        motion.lastRail = read.p;
        motion.railFill.style.transform = 'scaleY(' + read.p + ')';
    }
    var drawn = read.firstTop + read.p * read.span;
    var current = -1;
    for (var i = 0; i < read.rects.length; i++) {
        var rect = read.rects[i];
        var mark = i === read.rects.length - 1 ? rect.top : rect.top + rect.height / 2;
        if (drawn + 0.5 >= mark) current = i;
    }
    if (current === motion.railCurrent) return;
    motion.railCurrent = current;
    for (var j = 0; j < motion.items.length; j++) {
        motion.items[j].classList.toggle('is-current', j === current);
    }
}

function scheduleFrame() {
    if (motion.ticking) return;
    motion.ticking = true;
    requestAnimationFrame(runFrame);
}

function runFrame() {
    motion.ticking = false;

    var welcomeP = null;
    if (motion.activeStage && !motion.ended && motion.welcome && motion.face) {
        var rect = motion.welcome.getBoundingClientRect();
        var scrollable = motion.welcome.offsetHeight - motion.face.offsetHeight;
        welcomeP = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;
    }

    var welcomeOpen = document.documentElement.classList.contains('welcome-open');
    var docMax = document.documentElement.scrollHeight - window.innerHeight;
    var docP = (welcomeOpen || docMax <= 0)
        ? 0
        : clamp01((window.scrollY || document.documentElement.scrollTop) / docMax);

    var railRead = null;
    if (!reducedMotion() && motion.railFill && motion.icons.length >= 2) {
        var rects = motion.icons.map(function (icon) { return icon.getBoundingClientRect(); });
        var first = rects[0];
        var last = rects[rects.length - 1];
        var vh = window.innerHeight || 1;
        var span = last.top - first.top;
        var y0 = vh * 0.8;
        var y1 = vh * 0.4 - span;
        var denom = y0 - y1;
        railRead = {
            p: denom === 0 ? 1 : clamp01((y0 - first.top) / denom),
            rects: rects,
            firstTop: first.top,
            span: span
        };
    }

    var bar = document.getElementById('scrollProgress');
    if (bar && Math.abs(docP - motion.lastDoc) >= 0.0008) {
        motion.lastDoc = docP;
        bar.style.transform = 'scaleX(' + docP + ')';
    }
    writeRail(railRead);

    if (welcomeP === null) return;
    if (welcomeP > 0.001 && !motion.handoff) releaseWelcomeDialog();
    applyWelcome(welcomeP);
    if (welcomeP >= 0.99) endWelcome();
}

function initMotion() {
    window.addEventListener('scroll', scheduleFrame, { passive: true });
    window.addEventListener('resize', function () {
        layoutRail();
        fitWordmark();
        scheduleFrame();
    });
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            fitWordmark();
            layoutRail();
            scheduleFrame();
        });
    }
    window.addEventListener('beforeprint', function () {
        setSkillWidths();
        document.querySelectorAll('.scroll-animate').forEach(revealElement);
        layoutRail();
    });
    scheduleFrame();
}

// Initialize everything
function init() {
    initializeTailwind();
    loadTheme();
    loadCVTheme();
    animateSkillBars();
    initScrollAnimations();
    initTimeline();
    initFooterWordmark();
    initWelcome();
    initKeyboardControls();
    initMotion();

    var icon = document.getElementById('darkIcon');
    if (icon && document.documentElement.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

if (document.readyState === 'complete') init();
else document.addEventListener('DOMContentLoaded', init);

// PWA: register the service worker for offline use and home-screen install
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed', err));
    });
}
