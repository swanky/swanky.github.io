/**
* Template Name: Moderna - v4.1.0
* Template URL: https://bootstrapmade.com/free-bootstrap-template-corporate-moderna/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    if (!header.classList.contains('header-scrolled')) {
      offset -= 20
    }

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * 網站總覽面板。
   * 支援 Popover API 的瀏覽器交給原生（含焦點、Escape 與點外關閉）；
   * 舊瀏覽器用下方退路，避免出現第二套導覽實作。
   */
  const overviewPanel = select('#site-overview')
  const overviewTriggers = select('[popovertarget="site-overview"]', true)
  // 滿版選單切換到獨立閱讀器時不要把遮罩帶進下一頁的跨頁動畫。
  const overlayNavigation = document.createElement('style')
  overlayNavigation.textContent = '@view-transition { navigation: none; }'
  const skipTransition = () => {
    if (!overlayNavigation.isConnected) document.head.append(overlayNavigation)
  }
  const syncOverlayNavigation = () => {
    if (document.body.classList.contains('site-overview-open') || select('#navbar.navbar-mobile')) {
      skipTransition()
    } else {
      overlayNavigation.remove()
    }
  }
  // 桌機直接從子選單開啟獨立漫畫目錄時，該頁也沒有跨頁動畫。
  on('click', '#primary-navigation a[data-skip-transition]', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    skipTransition()
  }, true)
  window.addEventListener('pageshow', syncOverlayNavigation)
  if (overviewPanel && overviewTriggers.length) {
    const supportsPopover = 'showPopover' in HTMLElement.prototype
    // 搜尋會更換結果及分區連結，Tab 邊界要依當下可見的項目決定。
    overviewPanel.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return
      const items = [...overviewPanel.querySelectorAll('a[href],button:enabled,input:enabled')]
        .filter(item => item.tabIndex >= 0 && item.getClientRects().length)
      if (!items.length) return
      const first = items[0], last = items[items.length - 1]
      if (event.shiftKey ? event.target === first : event.target === last) {
        event.preventDefault()
        const destination = event.shiftKey ? last : first
        destination.focus()
      }
    })

    const setOverviewState = (isOpen) => {
      document.body.classList.toggle('site-overview-open', isOpen)
      syncOverlayNavigation()
      overviewTriggers.forEach((trigger) => {
        if (trigger.getAttribute('popovertargetaction') !== 'hide') {
          trigger.setAttribute('aria-expanded', String(isOpen))
        }
      })
    }

    if (supportsPopover) {
      overviewPanel.addEventListener('toggle', () => {
        setOverviewState(overviewPanel.matches(':popover-open'))
      })
    } else {
      overviewPanel.hidden = true
      overviewTriggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const shouldOpen = overviewPanel.hidden
          overviewPanel.hidden = !shouldOpen
          overviewPanel.classList.toggle('is-open', shouldOpen)
          setOverviewState(shouldOpen)
          if (shouldOpen) select('.site-overview__close')?.focus()
        })
      })
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !overviewPanel.hidden) {
          overviewPanel.hidden = true
          overviewPanel.classList.remove('is-open')
          setOverviewState(false)
          select('.site-overview-trigger')?.focus()
        }
      })
    }
  }

  /**
   * 目前所在頁標示：下拉子項、總覽面板、頁尾索引裡與目前網址相同的連結加 aria-current
   * （一級導覽的 active 由 Liquid 在 build 時決定；子項清單是靜態的，改在前端比對 pathname）
   */
  const here = location.pathname.replace(/index\.html$/, '')
  select('.navbar .dropdown ul a, .site-overview__links a, #footer .footer-nav a', true).forEach((link) => {
    try {
      const path = new URL(link.href, location.href).pathname.replace(/index\.html$/, '')
      if (path === here) link.setAttribute('aria-current', 'page')
    } catch (e) { /* mailto 等非 http 連結略過 */ }
  })

  /**
   * Back to top button
   * 手機：往下讀的時候收起來，才不會蓋住文字和按鈕；往上捲（想回頭找東西）才出現
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const phone = window.matchMedia('(max-width: 991px)')
    let last = 0
    const toggleBacktotop = () => {
      const y = window.scrollY
      if (y > 100 && Math.abs(y - last) < 8) return
      backtotop.classList.toggle('active', y > 100 && (!phone.matches || y < last))
      last = y
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  const mobileNavbar = select('#navbar')
  const mobileNavToggle = select('.mobile-nav-toggle')
  const navParents = select('#primary-navigation .dropdown > a', true)
  const setSubmenu = (link, expanded) => {
    link.setAttribute('aria-expanded', String(expanded))
    link.nextElementSibling.classList.toggle('dropdown-active', expanded)
  }
  const setMobileNavState = (isOpen, returnFocus = false) => {
    if (!mobileNavbar || !mobileNavToggle) return
    mobileNavbar.classList.toggle('navbar-mobile', isOpen)
    syncOverlayNavigation()
    const icon = mobileNavToggle.querySelector('i')
    icon?.classList.toggle('bi-list', !isOpen)
    icon?.classList.toggle('bi-x', isOpen)
    mobileNavToggle.setAttribute('aria-expanded', String(isOpen))
    mobileNavToggle.setAttribute('aria-label', isOpen ? '關閉主選單' : '開啟主選單')
    // 桌機的分類連結直接開啟總覽，只有手機抽屜把它當成展開按鈕。
    navParents.forEach((link, index) => {
      const submenu = link.nextElementSibling
      if (isOpen) {
        submenu.id ||= 'nav-submenu-' + index
        link.setAttribute('role', 'button')
        link.setAttribute('aria-controls', submenu.id)
        setSubmenu(link, false)
      } else {
        submenu.classList.remove('dropdown-active')
        link.removeAttribute('role')
        link.removeAttribute('aria-controls')
        link.removeAttribute('aria-expanded')
      }
    })
    if (returnFocus) mobileNavToggle.focus()
  }

  if (mobileNavbar && mobileNavToggle) {
    const firstLink = select('#primary-navigation a')
    mobileNavToggle.addEventListener('click', (event) => {
      const opening = !mobileNavbar.classList.contains('navbar-mobile')
      setMobileNavState(opening)
      if (opening && event.detail === 0) firstLink?.focus()
    })
    window.matchMedia('(max-width: 991px)').addEventListener('change', () => {
      if (mobileNavbar.classList.contains('navbar-mobile')) setMobileNavState(false)
    })
    mobileNavbar.addEventListener('click', (event) => {
      if (event.target === mobileNavbar && mobileNavbar.classList.contains('navbar-mobile')) {
        setMobileNavState(false, true)
      }
    })
    document.addEventListener('keydown', (event) => {
      if (!mobileNavbar.classList.contains('navbar-mobile')) return
      if (event.key === 'Escape') {
        setMobileNavState(false, true)
      } else if (event.key === 'Tab') {
        if (event.shiftKey && event.target === firstLink) {
          event.preventDefault()
          mobileNavToggle.focus()
        } else if (!event.shiftKey && event.target === mobileNavToggle) {
          event.preventDefault()
          firstLink?.focus()
        }
      } else if (event.key === ' ' && navParents.includes(event.target)) {
        event.preventDefault()
        if (!event.repeat) event.target.click()
      }
    })
  }

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (mobileNavbar.classList.contains('navbar-mobile')) {
      e.preventDefault()
      setSubmenu(this, this.getAttribute('aria-expanded') !== 'true')
    } else if (e.pointerType === 'touch' || (e.detail && window.matchMedia('(hover: none)').matches)) {
      // 寬螢幕觸控裝置沒有滑鼠懸停，用焦點打開選單，第一個子項可進總覽。
      e.preventDefault()
      this.focus()
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        setMobileNavState(false)
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Portfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer && typeof Isotope !== 'undefined') {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-wrap',
        layoutMode: 'fitRows'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox
   */
  const initPortfolioLightbox = () => {
    if (typeof GLightbox === 'undefined' || window.__portfolioLightbox) return
    window.__portfolioLightbox = GLightbox({
      selector: '.portfolio-lightbox',
      loop: true,
      zoomable: true,
      touchNavigation: true
    })
  }
  initPortfolioLightbox()
  if (!window.__portfolioLightbox) {
    window.addEventListener('load', initPortfolioLightbox, { once: true })
  }

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  });

})()
