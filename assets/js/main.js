(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('[data-navigation]');
  const yearEl = document.querySelector('[data-current-year]');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closeMenu = ({ returnFocus = false } = {}) => {
    if (!menuButton || !navigation) return;
    const wasOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (returnFocus && wasOpen) menuButton.focus();
  };

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.addEventListener('click', event => {
      if (event.target.closest('a, button')) closeMenu();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu({ returnFocus: true });
    });

    const desktopMedia = window.matchMedia('(min-width: 48rem)');
    desktopMedia.addEventListener('change', event => {
      if (event.matches) closeMenu();
    });
  }

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const selector = link.getAttribute('href');
      if (!selector || selector === '#') return;
      const target = document.querySelector(selector);
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.pushState(null, '', selector);
    });
  });

  // Live section filter + "/" keyboard shortcut
  const searchInput = document.querySelector('#docs-search');
  const docSections = [...document.querySelectorAll('[data-doc-section]')];
  const filterStatus = document.querySelector('#docs-filter-status');
  const emptyState = document.querySelector('#docs-empty');

  if (searchInput && docSections.length) {
    let announceTimer = null;

    const applyFilter = () => {
      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      docSections.forEach(section => {
        const matches = !query || (section.textContent || '').toLowerCase().includes(query);
        section.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }

      if (filterStatus) {
        window.clearTimeout(announceTimer);
        announceTimer = window.setTimeout(() => {
          filterStatus.textContent = `Showing ${visibleCount} of ${docSections.length} sections.`;
        }, 120);
      }
    };

    searchInput.addEventListener('input', applyFilter);

    document.addEventListener('keydown', event => {
      if (
        event.key === '/' &&
        document.activeElement !== searchInput &&
        !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')
      ) {
        event.preventDefault();
        searchInput.focus();
      }
    });
  }

  // Accessible install tabs
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const panels = [...group.querySelectorAll('[role="tabpanel"]')];

    const activate = (tab, moveFocus = false) => {
      tabs.forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach(panel => {
        panel.hidden = panel.id !== tab.getAttribute('aria-controls');
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        let nextIndex = index;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;

        event.preventDefault();
        activate(tabs[nextIndex], true);
      });
    });

    activate(tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
  });

  // Sidebar TOC Scrollspy
  const tocNav = document.querySelector('.docs-toc');
  if (tocNav) {
    const tocLinks = [...tocNav.querySelectorAll('a[href^="#"]')];
    const targets = tocLinks
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (CSS.supports('scroll-target-group: auto')) {
      const syncAria = () => {
        const current = tocNav.querySelector('a:target-current');
        tocLinks.forEach(link => {
          if (link === current) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      };
      syncAria();
      document.addEventListener('scrollend', syncAria);
    } else if ('IntersectionObserver' in window && targets.length) {
      const setActive = id => {
        tocLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('target-current', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      };

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

      targets.forEach(section => observer.observe(section));
    }
  }

  // Copy code blocks
  document.querySelectorAll('[data-copy-code]').forEach(button => {
    button.addEventListener('click', () => {
      const figure = button.closest('.code-figure');
      const code = figure?.querySelector('pre code');
      if (!code || !navigator.clipboard) return;

      navigator.clipboard.writeText(code.textContent || '').then(() => {
        const original = button.textContent;
        button.textContent = 'Copied';
        window.setTimeout(() => {
          button.textContent = original;
        }, 1800);
      }).catch(() => {
        button.textContent = 'Select manually';
      });
    });
  });

  // Copy manual link
  const copyUrlButton = document.querySelector('[data-copy-url]');
  const shareStatus = document.querySelector('#share-status');
  if (copyUrlButton && shareStatus) {
    copyUrlButton.addEventListener('click', () => {
      const url = window.location.href.split('#')[0];
      if (!navigator.clipboard) {
        shareStatus.textContent = `Copy URL: ${url}`;
        return;
      }

      navigator.clipboard.writeText(url).then(() => {
        shareStatus.textContent = 'Manual link copied to clipboard.';
      }).catch(() => {
        shareStatus.textContent = `Copy from your address bar: ${url}`;
      });
    });
  }

  // Print action
  document.querySelectorAll('[data-print]').forEach(button => {
    button.addEventListener('click', () => window.print());
  });
})();
