import { page } from '@rstest/browser';
import { expect, test } from '@rstest/core';
import { render, screen } from '@testing-library/react';
import {
  Popover,
  PopoverContent,
  PopoverPositioner,
  PopoverTrigger,
  Toast,
  ToastCloseTrigger,
  ToastTitle,
  ToastToaster,
  createToaster,
  toast,
  useToastContext,
} from '@/index';

const responsivePlacements = [
  'top-start',
  'top',
  'top-end',
  'bottom-start',
  'bottom',
  'bottom-end',
] as const;

test('renders the default toaster content and keeps closable and action behavior', async () => {
  const toaster = createToaster({ duration: Infinity });
  let actionCount = 0;

  render(<ToastToaster toaster={toaster} />);

  toaster.create({
    title: 'Changes saved',
    description: 'Your workspace is up to date.',
    action: { label: 'Undo', onClick: () => actionCount++ },
  });

  await expect.element(page.getByText('Changes saved')).toBeVisible();
  await expect.element(page.getByText('Your workspace is up to date.')).toBeVisible();
  await expect.element(page.getByRole('button', { name: 'Undo', exact: true })).toBeVisible();
  await expect
    .element(page.getByRole('button', { name: 'Close toast', exact: true }))
    .toBeVisible();

  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  expect(actionCount).toBe(1);
  await expect.element(page.getByText('Changes saved')).toHaveCount(0);

  toaster.create({ title: 'Persistent notice', closable: false });
  await expect.element(page.getByText('Persistent notice')).toBeVisible();
  await expect
    .element(page.getByRole('button', { name: 'Close toast', exact: true }))
    .toHaveCount(0);
});

test('uses info for implicit and explicit info toast types', async () => {
  const toaster = createToaster({ duration: Infinity });

  render(<ToastToaster toaster={toaster} />);

  toaster.create({ title: 'Implicit info toast' });
  expect(
    (await screen.findByText('Implicit info toast'))
      .closest('[data-slot="toast-root"]')!
      .getAttribute('data-type'),
  ).toBe('info');

  toaster.create({ title: 'Explicit info toast', type: 'info' });
  expect(
    (await screen.findByText('Explicit info toast'))
      .closest('[data-slot="toast-root"]')!
      .getAttribute('data-type'),
  ).toBe('info');
});

test('shows a spinner next to the title of loading toasts only', async () => {
  const toaster = createToaster({ duration: Infinity });

  render(<ToastToaster toaster={toaster} />);

  const id = toaster.create({ title: 'Saving changes', type: 'loading' });
  const loadingTitle = (await screen.findByText('Saving changes')).closest(
    '[data-slot="toast-title"]',
  )!;
  expect(loadingTitle.querySelector('[data-slot="spinner-root"]')).not.toBeNull();
  expect(loadingTitle.querySelector('[role="status"]')).toBeNull();

  toaster.update(id, { title: 'Changes saved', type: 'success' });
  const successTitle = (await screen.findByText('Changes saved')).closest(
    '[data-slot="toast-title"]',
  )!;
  expect(successTitle.querySelector('[data-slot="spinner-root"]')).toBeNull();
});

test('keeps the short Toast root form and exported context hook available for custom composition', async () => {
  const toaster = createToaster({ duration: Infinity });

  function ContextTitle() {
    const toast = useToastContext();
    return <ToastTitle>{toast.title}</ToastTitle>;
  }

  render(
    <ToastToaster toaster={toaster}>
      {(toast) => (
        <Toast key={toast.id}>
          <ContextTitle />
          <ToastCloseTrigger asChild aria-label="Dismiss custom toast">
            <button type="button">Dismiss</button>
          </ToastCloseTrigger>
        </Toast>
      )}
    </ToastToaster>,
  );

  toaster.create({ title: 'Custom toast' });

  await expect.element(page.getByText('Custom toast')).toBeVisible();
  await expect
    .element(page.locator('[data-slot="toast-root"]'))
    .toHaveAttribute('data-part', 'root');

  await page.getByRole('button', { name: 'Dismiss custom toast', exact: true }).click();
  await expect.element(page.getByText('Custom toast')).toHaveCount(0);
});

test.each([true, false])(
  "preserves a nested popover's own portalled=%s setting",
  async (portalled) => {
    const toaster = createToaster({ duration: Infinity });
    const portalRef = { current: document.createElement('div') };
    document.body.append(portalRef.current);
    const view = render(
      <ToastToaster toaster={toaster} portalRef={portalRef}>
        {(toast) => (
          <Toast key={toast.id}>
            <ToastTitle />
            <Popover portalled={portalled}>
              <PopoverTrigger>Toast details</PopoverTrigger>
              <PopoverPositioner>
                <PopoverContent>Nested toast details</PopoverContent>
              </PopoverPositioner>
            </Popover>
          </Toast>
        )}
      </ToastToaster>,
    );
    toaster.create({ title: 'Toast with popover' });
    await page.getByRole('button', { name: 'Toast details', exact: true }).click();
    const content = await screen.findByText('Nested toast details');
    expect(portalRef.current.contains(content)).toBe(!portalled);
    view.unmount();
    portalRef.current.remove();
  },
);

test.each(
  responsivePlacements.flatMap((placement) =>
    (['ltr', 'rtl'] as const).map((dir) => ({ placement, dir })),
  ),
)(
  'keeps $placement toasts inside the viewport in $dir at the mobile breakpoint',
  async ({ placement, dir }) => {
    const toaster = createToaster({ placement, duration: Infinity, offsets: '24px', gap: 48 });
    const view = render(<ToastToaster toaster={toaster} dir={dir} />);
    // Copy the mounted group into a real viewport to test its responsive CSS.
    const frame = document.createElement('iframe');
    frame.style.cssText = 'width:320px;height:800px;border:0';
    document.body.append(frame);
    try {
      toaster.create({ title: 'Responsive notification' });
      await expect
        .element(page.locator('[data-slot="toast-root"]'))
        .toHaveAttribute('data-mounted', '');
      const frameDocument = frame.contentDocument!;
      const style = frameDocument.createElement('style');
      style.textContent = [...document.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
        .join('\n');
      frameDocument.head.append(style);
      const source = screen
        .getByText('Responsive notification')
        .closest('[data-slot="toast-toaster"]')!;
      frameDocument.body.append(source.cloneNode(true));
      const root = frameDocument.querySelector('[data-slot="toast-root"]')!;
      for (const width of [320, 500, 640, 641, 640]) {
        frame.style.width = `${width}px`;
        const toastWidth = width <= 640 ? Math.min(320, width - 48) : 320;
        await expect.poll(() => root.getBoundingClientRect().width).toBeCloseTo(toastWidth, 0);
        if (width <= 640) {
          expect(root.getBoundingClientRect().left).toBeCloseTo((width - toastWidth) / 2, 0);
          expect(root.getBoundingClientRect().right).toBeCloseTo((width + toastWidth) / 2, 0);
        }
        expect(
          placement.startsWith('top')
            ? root.getBoundingClientRect().top
            : frame.contentWindow!.innerHeight - root.getBoundingClientRect().bottom,
        ).toBeCloseTo(24, 0);
      }
    } finally {
      view.unmount();
      frame.remove();
    }
  },
);

test('renders toasts via default ToastToaster and Sonner-like toast helper', async () => {
  const view = render(<ToastToaster />);

  try {
    const id = toast('Draft saved', {
      description: 'Synced to cloud.',
      duration: Infinity,
    });
    await expect.element(page.getByText('Draft saved')).toBeVisible();
    await expect.element(page.getByText('Synced to cloud.')).toBeVisible();

    toast.success('Published', { duration: Infinity });
    const published = await screen.findByText('Published');
    expect(published.closest('[data-slot="toast-root"]')?.getAttribute('data-type')).toBe(
      'success',
    );

    toast.dismiss(id);
    await expect.element(page.getByText('Draft saved')).toHaveCount(0);
    toast.dismiss();
    await expect.element(page.getByText('Published')).toHaveCount(0);
  } finally {
    toast.remove();
    view.unmount();
  }
});

test('bridges the vacated first-toast slot in stacked overlap mode', async () => {
  const toaster = createToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 16,
    duration: Infinity,
  });
  const view = render(<ToastToaster toaster={toaster} />);

  try {
    toaster.create({ title: 'Stacked toast 1' });
    toaster.create({ title: 'Stacked toast 2' });
    toaster.create({ title: 'Stacked toast 3' });

    const firstLocator = page.locator('[data-slot="toast-root"][data-first]');
    await expect.element(firstLocator).toHaveAttribute('data-mounted', '');
    await firstLocator.hover();
    await expect.element(firstLocator).toHaveAttribute('data-stack', '');

    const first = document.querySelector('[data-slot="toast-root"][data-first]') as HTMLElement;
    const rect = first.getBoundingClientRect();
    const after = getComputedStyle(first, '::after');
    expect(after.position).toBe('absolute');
    expect(Number.parseFloat(after.height)).toBeGreaterThan(rect.height);
    expect(document.elementFromPoint(rect.left + rect.width / 2, rect.bottom + 8)).toBe(first);
  } finally {
    toaster.remove();
    view.unmount();
  }
});