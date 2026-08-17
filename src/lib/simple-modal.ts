const MODAL_MARGIN = 12;

const modalPositionCleanups = new WeakMap<HTMLElement, () => void>();

function updateModalPosition(modal: HTMLElement): void {
  const panel = modal.querySelector<HTMLElement>(
    '.simple-modal__panel'
  );

  if (!panel) return;

  const viewport = window.visualViewport;

  const viewportWidth = viewport?.width ?? window.innerWidth;
  const viewportHeight = viewport?.height ?? window.innerHeight;

  const panelRect = panel.getBoundingClientRect();

  const panelWidth = panelRect.width;
  const panelHeight = panelRect.height;

  const availableWidth = viewportWidth - MODAL_MARGIN * 2;

  const left =
    panelWidth <= availableWidth
      ? (viewportWidth - panelWidth) / 2
      : MODAL_MARGIN;

  const availableHeight = viewportHeight - MODAL_MARGIN * 2;

  const top =
    panelHeight <= availableHeight
      ? (viewportHeight - panelHeight) / 2
      : MODAL_MARGIN;

  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
}

function setupModalPosition(modal: HTMLElement): void {
  modalPositionCleanups.get(modal)?.();

  const panel = modal.querySelector<HTMLElement>(
    '.simple-modal__panel'
  );

  if (!panel) return;

  let rafId: number | null = null;

  const update = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }

    rafId = requestAnimationFrame(() => {
      rafId = null;

      if (modal.classList.contains('open')) {
        updateModalPosition(modal);
      }
    });
  };

  window.addEventListener('resize', update);

  window.visualViewport?.addEventListener('resize', update);
  window.visualViewport?.addEventListener('scroll', update);

  const resizeObserver = new ResizeObserver(update);
  resizeObserver.observe(panel);

  modalPositionCleanups.set(modal, () => {
    window.removeEventListener('resize', update);

    window.visualViewport?.removeEventListener('resize', update);
    window.visualViewport?.removeEventListener('scroll', update);

    resizeObserver.disconnect();

    if (rafId !== null) {
      cancelAnimationFrame(rafId);
    }
  });

  update();
}

function openModal(
  modal: HTMLElement | string,
  focusSelector?: string
): void {
  const modalElement =
    typeof modal === 'string'
      ? document.getElementById(modal)
      : modal;

  if (!modalElement) return;

  document.documentElement.setAttribute('data-simple-modal-open', 'true');
  modalElement.classList.add('open');
  modalElement.setAttribute('aria-hidden', 'false');

  setupModalPosition(modalElement);

  if (focusSelector) {
    const focusEl =
      modalElement.querySelector<HTMLElement>(focusSelector);

    if (focusEl) {
      focusEl.focus();
    }
  }
}

function closeModal(
  modal: HTMLElement | string,
  returnFocusSelector?: string
): void {
  const modalElement =
    typeof modal === 'string'
      ? document.getElementById(modal)
      : modal;

  if (!modalElement) return;

  document.documentElement.removeAttribute('data-simple-modal-open');
  modalElement.classList.remove('open');
  modalElement.setAttribute('aria-hidden', 'true');

  modalPositionCleanups.get(modalElement)?.();
  modalPositionCleanups.delete(modalElement);

  const panel = modalElement.querySelector<HTMLElement>(
    '.simple-modal__panel'
  );

  panel?.style.removeProperty('top');
  panel?.style.removeProperty('left');

  if (returnFocusSelector) {
    const returnEl =
      document.querySelector<HTMLElement>(returnFocusSelector);

    if (returnEl) {
      returnEl.focus();
    }
  }
}

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  if (target.closest('.simple-modal .close')) {
    const modal =
      target.closest<HTMLElement>('.simple-modal');

    if (modal) {
      closeModal(modal.id);
    }

    return;
  }

  if (target.classList.contains('simple-modal__backdrop')) {
    const modal =
      target.closest<HTMLElement>('.simple-modal');

    if (modal) {
      closeModal(modal.id);
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeModal =
      document.querySelector<HTMLElement>('.simple-modal.open');

    if (activeModal) {
      closeModal(activeModal.id);
    }
  }
});

export {
  openModal,
  closeModal
};