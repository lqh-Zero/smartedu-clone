/* ============================================================
   静态克隆站交互脚本（原站 React 交互的轻量静态实现）
   1. 顶部导航吸顶        2. 首页轮播 + 指示点 + 列表
   3. 导航横向滚动箭头    4. 课程教学学段面板切换
   5. 温馨提示单选标签（不含视频）  6. 右侧悬浮栏折叠/展开
   7. 搜索跳转官网        8. 返回顶部        9. 登录/注册/平台入口
   ============================================================ */
(function () {
    'use strict';

    var BASE = 'https://basic.smartedu.cn';

    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
    function hasClass(el, c) { return !!(el && el.classList && el.classList.contains(c)); }
    function toggleClass(el, c, on) { if (el && el.classList) el.classList.toggle(c, !!on); }

    /* ========================================================
       1. 顶部导航吸顶（与官网一致：滚动后切换为紧凑固定头部）
       ======================================================== */
    function initStickyHeader() {
        var headerContent = $('.index-module_header-content_Usvn5r_xedu');
        var headerInner = headerContent && $('.index-module_header_QeURDJ_xedu', headerContent);
        var logoBox = headerContent && $('.index-module_logo_vMO2eM_xedu', headerContent);
        var logoImg = headerContent && $('#logo', headerContent);
        if (!headerContent || !headerInner) return;

        var normalLogo = 'img/logo-new-default.ab3fc5da.webp';
        var stickyLogo = 'img/logo-icon.abf693b9.webp';
        var stickyOn = false;

        function setSticky(on) {
            if (on === stickyOn) return;
            stickyOn = on;
            toggleClass(headerContent, 'index-module_sticky_nWukHc_xedu', on);
            toggleClass(headerInner, 'theme-menu-sticky', on);
            toggleClass(headerInner, 'theme-menu-normal', !on);
            toggleClass(logoBox, 'theme-logo-sticky', on);
            if (logoImg) logoImg.src = on ? stickyLogo : normalLogo;
        }

        function onScroll() {
            var y = window.pageYOffset || document.documentElement.scrollTop || 0;
            /* 迟滞区间（90~150）：避免滚动停在阈值附近时反复切换 fixed / relative 造成抖动 */
            setSticky(stickyOn ? y > 90 : y > 150);
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ========================================================
       2. 首页轮播
       ======================================================== */
    function initBanner() {
        var slider = document.getElementById('cr-banner-slider');
        var track = document.getElementById('cr-banner-track');
        if (!slider || !track) return;

        var slides = Array.prototype.slice.call(track.children);
        var total = slides.length;
        if (!total) return;

        var dots = $all('#cr-banner-dots .index-module_dot_QUFQpq_xedu');
        var prevBtn = $('.slick-prev', slider);
        var nextBtn = $('.slick-next', slider);
        var listPanel = document.getElementById('cr-banner-list');
        var listIcon = $('#cr-dots-content .index-module_list-icon_pdOpGe_xedu');
        var wrap = $('.index-module_banner-wrap_XJbJiP_xedu');
        var current = 0;
        var timer = null;
        var DELAY = 5000;

        function render() {
            track.style.transform = 'translate3d(' + (-current * 100) + '%, 0, 0)';
            for (var i = 0; i < dots.length; i++) {
                toggleClass(dots[i], 'index-module_active_0MLsbo_xedu', i === current);
            }
            for (var j = 0; j < slides.length; j++) {
                toggleClass(slides[j], 'slick-active', j === current);
                slides[j].setAttribute('aria-hidden', j === current ? 'false' : 'true');
            }
        }
        function goTo(i) {
            current = ((i % total) + total) % total;
            render();
        }
        function next() { goTo(current + 1); }
        function prev() { goTo(current - 1); }
        function stop() {
            if (timer) { clearInterval(timer); timer = null; }
        }
        function play() {
            stop();
            timer = setInterval(next, DELAY);
        }
        function restart() { play(); }

        if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
        dots.forEach(function (d, i) {
            d.addEventListener('click', function () { goTo(i); restart(); });
        });

        /* 指示点右侧的“列表”按钮：展开全部轮播标题 */
        function closeList() {
            if (listPanel) listPanel.classList.remove('open');
            if (listIcon) listIcon.classList.remove('index-module_active_0MLsbo_xedu');
        }
        if (listPanel && listIcon) {
            listIcon.addEventListener('click', function (e) {
                e.stopPropagation();
                var open = listPanel.classList.toggle('open');
                toggleClass(listIcon, 'index-module_active_0MLsbo_xedu', open);
            });
            listPanel.addEventListener('click', function (e) {
                var target = e.target;
                while (target && target !== listPanel && !hasClass(target, 'cr-banner-list-item')) {
                    target = target.parentNode;
                }
                if (target && hasClass(target, 'cr-banner-list-item')) {
                    var idx = parseInt(target.getAttribute('data-index'), 10);
                    if (!isNaN(idx)) { goTo(idx); restart(); }
                    closeList();
                }
            });
            document.addEventListener('click', function (e) {
                if (!listPanel.classList.contains('open')) return;
                if (listPanel.contains(e.target) || listIcon.contains(e.target)) return;
                closeList();
            });
        }

        if (wrap) {
            wrap.addEventListener('mouseenter', stop);
            wrap.addEventListener('mouseleave', play);
        }

        /* 触摸滑动：只认「横向为主」的滑动（手机上页面是 1368 等比缩放，竖向滚动时手指稍斜
           就会被放大成几十 px 的 dx，以前会误触发轮播切换；改用 dx 与 dy 比较并提高阈值） */
        var touchX = null, touchY = null;
        slider.addEventListener('touchstart', function (e) {
            if (e.touches && e.touches.length === 1) {
                touchX = e.touches[0].clientX;
                touchY = e.touches[0].clientY;
            }
            stop();
        }, { passive: true });
        slider.addEventListener('touchend', function (e) {
            if (touchX === null) return;
            var t = e.changedTouches && e.changedTouches[0];
            var dx = (t ? t.clientX : touchX) - touchX;
            var dy = (t && touchY !== null ? t.clientY : touchY) - touchY;
            touchX = null; touchY = null;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0) next(); else prev(); }
            play();
        }, { passive: true });
        slider.addEventListener('touchcancel', function () { touchX = null; touchY = null; play(); }, { passive: true });

        render();
        play();
    }

    /* ========================================================
       3. 导航横向滚动 + 左右箭头
       ======================================================== */
    function initNavScroll() {
        var menuLeft = $('.index-module_menu-left_C4Iocg_xedu');
        if (!menuLeft) return;
        var menu = $('.index-module_menu_c3KGeL_xedu', menuLeft);
        var arrowBox = $('.index-module_arrow_3sUbR7_xedu', menuLeft);
        if (!menu) return;

        /* 原站由 JS 计算宽度后用外层滚动；静态化后让 ul 自身横向滚动 */
        menu.style.overflowX = 'auto';
        menu.style.overflowY = 'hidden';
        var scroller = menu;
        if (menu.scrollWidth <= menu.clientWidth + 2 && menuLeft.scrollWidth > menuLeft.clientWidth) {
            scroller = menuLeft;
        }

        if (!arrowBox) return;
        var btns = $all('.index-module_arrow-icon_WbkZjJ_xedu', arrowBox);
        var btnLeft = btns[0];
        var btnRight = btns[1];
        var ACTIVE = 'index-module_arrow-icon-active_maWGd9_xedu';

        function update() {
            var max = scroller.scrollWidth - scroller.clientWidth;
            var canLeft = scroller.scrollLeft > 2;
            var canRight = max > 2 && scroller.scrollLeft < max - 2;
            toggleClass(btnLeft, ACTIVE, canLeft);
            toggleClass(btnRight, ACTIVE, canRight);
            toggleClass(arrowBox, 'index-module_arrow-show_K0rLRG_xedu', true);
        }
        function scrollByStep(dir) {
            var step = 240 * dir;
            if (scroller.scrollBy) scroller.scrollBy({ left: step, behavior: 'smooth' });
            else scroller.scrollLeft += step;
        }
        if (btnLeft) btnLeft.addEventListener('click', function () {
            if (!hasClass(btnLeft, ACTIVE)) return;
            scrollByStep(-1);
        });
        if (btnRight) btnRight.addEventListener('click', function () {
            if (!hasClass(btnRight, ACTIVE)) return;
            scrollByStep(1);
        });
        scroller.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
    }

    /* ========================================================
       4. 课程教学：小学 / 初中 / 高中 面板切换
       ======================================================== */
    function initTagPanels() {
        var panels = $all('.index-module_class-container_vIPEws_xedu .index-module_tag-panel_hp6COa_xedu');
        if (!panels.length) return;
        var CURRENT = 'index-module_current_l5mSDC_xedu';
        panels.forEach(function (panel) {
            panel.addEventListener('click', function () {
                if (hasClass(panel, CURRENT)) return;
                panels.forEach(function (p) { p.classList.remove(CURRENT); });
                panel.classList.add(CURRENT);
            });
        });
    }

    /* ========================================================
       5. 温馨提示：单选标签（仅外观切换，不含视频/音频播放）
       ======================================================== */
    function initWarmTips() {
        $all('.fish-radio-group').forEach(function (group) {
            var labels = $all('.fish-radio-tag-wrapper', group);
            labels.forEach(function (label) {
                label.addEventListener('click', function (ev) {
                    ev.preventDefault();
                    labels.forEach(function (lb) {
                        lb.classList.remove('fish-radio-tag-wrapper-checked');
                        var tag = $('.fish-radio-tag', lb);
                        if (tag) tag.classList.remove('fish-radio-tag-checked');
                        var input = $('input[type="radio"]', lb);
                        if (input) input.checked = false;
                    });
                    label.classList.add('fish-radio-tag-wrapper-checked');
                    var tag = $('.fish-radio-tag', label);
                    if (tag) tag.classList.add('fish-radio-tag-checked');
                    var input = $('input[type="radio"]', label);
                    if (input) input.checked = true;
                });
            });
        });
    }

    /* ========================================================
       6. 右侧悬浮栏：折叠 / 展开 + 关闭提示气泡
       ======================================================== */
    function initFnToolbar() {
        var fn = $('.index-module_fn_u6tncG_xedu');
        var collapseBtn = fn && $('.index-module_collapse_XGN2Em_xedu', fn);
        var expandBtn = $('.index-module_expand_YR30GC_xedu');
        if (fn && collapseBtn && expandBtn) {
            collapseBtn.addEventListener('click', function () {
                fn.classList.add('index-module_hidden_qq5uWe_xedu');
                expandBtn.classList.add('index-module_show_PKtLRg_xedu');
            });
            expandBtn.addEventListener('click', function () {
                fn.classList.remove('index-module_hidden_qq5uWe_xedu');
                expandBtn.classList.remove('index-module_show_PKtLRg_xedu');
            });
        }

        var tipClose = $('.ai-assistant-day-tip-close');
        if (tipClose) {
            tipClose.addEventListener('click', function (e) {
                e.stopPropagation();
                var tip = tipClose.closest ? tipClose.closest('.fish-tooltip') : null;
                if (tip) tip.style.display = 'none';
            });
        }
    }

    /* ========================================================
       7. 搜索框：回车 / 点击搜索 → 官网搜索页
       ======================================================== */
    function initSearch() {
        var wrap = $('.index-module_search-input-wrapper_uygLQC_xedu');
        if (!wrap) return;
        var input = $('input.fish-input', wrap);
        var btn = $('.fish-input-search-button', wrap);
        function submit() {
            if (!input) return;
            var q = input.value.replace(/^\s+|\s+$/g, '');
            if (!q) { try { input.focus(); } catch (e) {} return; }
            window.location.href = BASE + '/search?keyword=' + encodeURIComponent(q);
        }
        if (input) {
            input.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.keyCode === 13) { e.preventDefault(); submit(); }
            });
        }
        if (btn) btn.addEventListener('click', function (e) { e.preventDefault(); submit(); });
    }

    /* ========================================================
       8. 返回顶部
       ======================================================== */
    function initBackTop() {
        var wrap = $('.fish-back-top');
        if (!wrap) return;
        var btn = $('.index-module_back-top_oudQXW_xedu', wrap);
        function onScroll() {
            var y = window.pageYOffset || document.documentElement.scrollTop || 0;
            toggleClass(wrap, 'cr-show', y > 480);
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        if (btn) btn.addEventListener('click', function () {
            if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
            else window.scrollTo(0, 0);
        });
    }

    /* ========================================================
       9. 登录 / 注册 / 平台入口
       ======================================================== */
    function initMiscLinks() {
        var login = $('.index-module_user-un-login-in-a_h-THK8_xedu');
        if (login) login.addEventListener('click', function () {
            window.location.href = 'https://auth.smartedu.cn/uias/login';
        });
        var register = $('.index-module_user-un-login-up_GQVnlI_xedu');
        if (register) register.addEventListener('click', function () {
            window.location.href = 'https://www.smartedu.cn/register';
        });
        var portalLogo = $('.theme-portal-logo');
        if (portalLogo) portalLogo.addEventListener('click', function () {
            window.open('https://www.smartedu.cn/', '_blank', 'noopener');
        });
        var a11y = $('#toolbarSwitch');
        if (a11y) a11y.addEventListener('click', function () {
            window.open(BASE + '/', '_blank', 'noopener');
        });
    }

    function init() {
        try { initStickyHeader(); } catch (e) {}
        try { initBanner(); } catch (e) {}
        try { initNavScroll(); } catch (e) {}
        try { initTagPanels(); } catch (e) {}
        try { initWarmTips(); } catch (e) {}
        try { initFnToolbar(); } catch (e) {}
        try { initSearch(); } catch (e) {}
        try { initBackTop(); } catch (e) {}
        try { initMiscLinks(); } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();