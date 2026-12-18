import { useState } from 'react';
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoInformationCircleOutline,
  IoWarningOutline,
} from 'react-icons/io5';
import {
  Button,
  Drawer,
  Input,
  Message,
  Modal,
  notice,
  Progress,
  Shimmer,
  Switch,
  Tooltip,
} from 'components';
import type { DrawerPlacement } from 'components';
import type { DocPageData } from '../types';
import { tr } from '../localize';

// ---- Modal ------------------------------------------------------------------

function BasicModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label={tr('Open modal')} onClick={() => setOpen(true)} />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={tr('About this page')}
      >
        {tr(
          'This dialog is a native <dialog>: Escape, the close button or a click on the backdrop closes it, and focus stays inside while it is open.',
        )}
      </Modal>
    </>
  );
}

function ConfirmModal() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button
        color="red"
        outline
        label={tr('Delete 3 requests')}
        onClick={() => setOpen(true)}
      />
      <Modal
        open={open}
        onClose={close}
        title={tr('Delete 3 requests?')}
        width={420}
        closeOnBackdrop={false}
        footer={
          <>
            <Button outline label={tr('Cancel')} onClick={close} />
            <Button
              color="red"
              label={tr('Delete')}
              onClick={() => {
                close();
                notice.success(tr('3 requests were deleted.'), {
                  title: tr('Deleted'),
                });
              }}
            />
          </>
        }
      >
        {tr('This cannot be undone.')}
      </Modal>
    </>
  );
}

function FormModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const close = () => setOpen(false);
  function create() {
    if (!name.trim()) {
      notice.warning(tr('Please enter a name first.'));
      return;
    }
    close();
    notice.success(tr('Request "{name}" was created.').replace('{name}', name));
    setName('');
  }
  return (
    <>
      <Button outline label={tr('New request')} onClick={() => setOpen(true)} />
      <Modal
        open={open}
        onClose={close}
        title={tr('New request')}
        footer={
          <>
            <Button outline label={tr('Cancel')} onClick={close} />
            <Button label={tr('Create')} onClick={create} />
          </>
        }
      >
        <Input
          required
          label={tr('Name')}
          value={name}
          onChange={setName}
          placeholder={tr('Request name...')}
        />
      </Modal>
    </>
  );
}

export const modalPage: DocPageData = {
  id: 'modal',
  title: 'Modal',
  group: 'Feedback',
  description:
    'A native modal <dialog>. The browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape: no portal, focus trap or scroll lock in JavaScript. The body only renders while open.',
  importCode: "import { Modal } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      code: `const [open, setOpen] = useState(false);
<Button label="Open modal" onClick={() => setOpen(true)} />
<Modal open={open} onClose={() => setOpen(false)} title="About this page">
  …
</Modal>`,
      Demo: BasicModal,
    },
    {
      title: 'Confirmation',
      description:
        'Actions go in footer. With closeOnBackdrop={false} only the buttons, the close button and Escape close it.',
      code: `<Modal
  open={open}
  onClose={close}
  title="Delete 3 requests?"
  width={420}
  closeOnBackdrop={false}
  footer={
    <>
      <Button outline label="Cancel" onClick={close} />
      <Button color="red" label="Delete" onClick={remove} />
    </>
  }
>
  This cannot be undone.
</Modal>`,
      Demo: ConfirmModal,
    },
    {
      title: 'Form',
      description:
        'The first field of the body is focused when the modal opens.',
      code: `<Modal open={open} onClose={close} title="New request" footer={…}>
  <Input required label="Name" value={name} onChange={setName} />
</Modal>`,
      Demo: FormModal,
    },
  ],
  api: [
    {
      title: 'Modal props',
      rows: [
        {
          name: 'open',
          type: 'boolean',
          required: true,
          description: 'Whether the dialog is shown.',
        },
        {
          name: 'onClose',
          type: '() => void',
          required: true,
          description:
            'Called on Escape, the close button and a backdrop click.',
        },
        {
          name: 'title',
          type: 'ReactNode',
          description: 'Heading; also labels the dialog.',
        },
        { name: 'children', type: 'ReactNode', description: 'Body.' },
        {
          name: 'footer',
          type: 'ReactNode',
          description: 'Actions, right-aligned under the body.',
        },
        {
          name: 'width',
          type: 'number | string',
          default: '520',
          description: 'Dialog width; never wider than the viewport.',
        },
        {
          name: 'closeOnBackdrop',
          type: 'boolean',
          default: 'true',
          description: 'Close when the backdrop is clicked.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class names.',
        },
      ],
    },
  ],
};

// ---- Drawer -----------------------------------------------------------------

function BasicDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label={tr('Open drawer')} onClick={() => setOpen(true)} />
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title={tr('Request NTO_20202')}
      >
        <p className="docsText">
          {tr(
            'A drawer keeps the page in view while you look at one record. It is a native <dialog>: Escape, the close button or a click on the backdrop closes it.',
          )}
        </p>
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index} className="docsText">
            {tr('Step {n}: checked and passed.').replace(
              '{n}',
              String(index + 1),
            )}
          </p>
        ))}
      </Drawer>
    </>
  );
}

const placements: DrawerPlacement[] = ['right', 'left', 'top', 'bottom'];

function PlacementDrawer() {
  const [placement, setPlacement] = useState<DrawerPlacement | null>(null);
  return (
    <div className="docsInline">
      {placements.map((value) => (
        <Button
          key={value}
          outline
          label={value}
          onClick={() => setPlacement(value)}
        />
      ))}
      <Drawer
        open={placement !== null}
        onClose={() => setPlacement(null)}
        placement={placement ?? 'right'}
        size={placement === 'top' || placement === 'bottom' ? 240 : 320}
        title={placement ?? ''}
      >
        {tr('Opens from the chosen edge, full length along it.')}
      </Drawer>
    </div>
  );
}

function FilterDrawer() {
  const [open, setOpen] = useState(false);
  const [tech, setTech] = useState('');
  const [urgent, setUrgent] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button outline label={tr('Filters')} onClick={() => setOpen(true)} />
      <Drawer
        open={open}
        onClose={close}
        title={tr('Filters')}
        size={360}
        footer={
          <>
            <Button
              outline
              label={tr('Reset')}
              onClick={() => {
                setTech('');
                setUrgent(false);
              }}
            />
            <Button
              label={tr('Apply')}
              onClick={() => {
                close();
                notice.success(tr('Filters applied.'));
              }}
            />
          </>
        }
      >
        <div className="row">
          <Input label={tr('Tech')} value={tech} onChange={setTech} />
        </div>
        <Switch
          label={tr('Urgent only')}
          checked={urgent}
          onChange={setUrgent}
        />
      </Drawer>
    </>
  );
}

export const drawerPage: DocPageData = {
  id: 'drawer',
  title: 'Drawer',
  group: 'Feedback',
  description:
    'A panel along one edge of the screen, for details, filters or a form beside the page. Like Modal it is a native modal <dialog>: the browser puts it in the top layer, makes the page behind it inert, keeps focus inside and closes it on Escape. It appears in place, without a slide. The header and footer stay put while the body scrolls.',
  importCode: "import { Drawer } from 'basis104';",
  examples: [
    {
      title: 'Basic',
      description:
        'Opens from the right, 400px wide. A long body scrolls on its own; the header stays.',
      code: `const [open, setOpen] = useState(false);
<Button label="Open drawer" onClick={() => setOpen(true)} />
<Drawer open={open} onClose={() => setOpen(false)} title="Request NTO_20202">
  …
</Drawer>`,
      Demo: BasicDrawer,
    },
    {
      title: 'Placement',
      description:
        'placement picks the edge. size is the width for left and right, the height for top and bottom; it never exceeds the screen.',
      code: `<Drawer placement="left" size={320} … />
<Drawer placement="bottom" size={240} … />`,
      Demo: PlacementDrawer,
    },
    {
      title: 'Filters with actions',
      description:
        'Actions go in footer, which stays at the bottom. The first field of the body is focused when the drawer opens.',
      code: `<Drawer
  open={open}
  onClose={close}
  title="Filters"
  size={360}
  footer={
    <>
      <Button outline label="Reset" onClick={reset} />
      <Button label="Apply" onClick={apply} />
    </>
  }
>
  <Input label="Tech" value={tech} onChange={setTech} />
  <Switch label="Urgent only" checked={urgent} onChange={setUrgent} />
</Drawer>`,
      Demo: FilterDrawer,
    },
  ],
  api: [
    {
      title: 'Drawer props',
      rows: [
        {
          name: 'open',
          type: 'boolean',
          required: true,
          description: 'Whether the drawer is shown.',
        },
        {
          name: 'onClose',
          type: '() => void',
          required: true,
          description:
            'Called on Escape, the close button and a backdrop click.',
        },
        {
          name: 'title',
          type: 'ReactNode',
          description: 'Heading; also labels the drawer.',
        },
        { name: 'children', type: 'ReactNode', description: 'Body.' },
        {
          name: 'footer',
          type: 'ReactNode',
          description: 'Actions, right-aligned at the bottom of the panel.',
        },
        {
          name: 'placement',
          type: "'right' | 'left' | 'top' | 'bottom'",
          default: "'right'",
          description: 'The edge it opens from.',
        },
        {
          name: 'size',
          type: 'number | string',
          default: '400',
          description:
            'Width for left and right, height for top and bottom; never larger than the screen.',
        },
        {
          name: 'closeOnBackdrop',
          type: 'boolean',
          default: 'true',
          description: 'Close when the backdrop is clicked.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class names.',
        },
      ],
    },
  ],
};

// ---- Notice -----------------------------------------------------------------

export const noticePage: DocPageData = {
  id: 'notice',
  title: 'Notice',
  group: 'Feedback',
  description:
    'Toast notifications, called from anywhere (no provider or hook). The state shows as a tinted background and an icon: info, success, warning, error and loading. Only <NoticeHost> re-renders when one appears. The stack is a popover in the top layer, so it shows above modals and stays clickable.',
  importCode: `import { NoticeHost, notice } from 'basis104';

// once, near the root
<NoticeHost />`,
  examples: [
    {
      title: 'Types',
      code: `notice.info('Simulation queued.');
notice.success('Booking applied to FAB12.', { title: 'Applied' });
notice.warning('Capacity is above 90% for N05 next week.');
notice.error('Could not reach the scheduler.', { title: 'Request failed' });`,
      Demo: () => (
        <div className="docsInline">
          <Button
            color="blue"
            label={tr('Info')}
            onClick={() => notice.info(tr('Simulation queued.'))}
          />
          <Button
            color="green"
            label={tr('Success')}
            onClick={() =>
              notice.success(tr('Booking applied to FAB12.'), {
                title: tr('Applied'),
              })
            }
          />
          <Button
            color="yellow"
            label={tr('Warning')}
            onClick={() =>
              notice.warning(tr('Capacity is above 90% for N05 next week.'))
            }
          />
          <Button
            color="red"
            label={tr('Error')}
            onClick={() =>
              notice.error(tr('Could not reach the scheduler.'), {
                title: tr('Request failed'),
              })
            }
          />
        </div>
      ),
    },
    {
      title: 'Duration',
      description:
        'Notices close after 4 seconds; duration: 0 keeps one until it is closed.',
      code: `const id = notice.error('Connection lost.', { duration: 0 });
notice.close(id);
notice.clear();`,
      Demo: () => (
        <div className="docsInline">
          <Button
            outline
            color="red"
            label={tr('Sticky error')}
            onClick={() =>
              notice.error(tr('Connection lost. Reconnecting…'), {
                duration: 0,
              })
            }
          />
          <Button
            outline
            label={tr('Quick (1s)')}
            onClick={() => notice.info(tr('Copied.'), { duration: 1000 })}
          />
          <Button
            outline
            label={tr('Clear all')}
            onClick={() => notice.clear()}
          />
        </div>
      ),
    },
    {
      title: 'Loading',
      description:
        'notice.loading stays until it is updated; notice.update turns it into success or error in place. notice.promise does both for a promise.',
      code: `const id = notice.loading('Applying booking…');
await apply();
notice.update(id, { type: 'success', message: 'Booking applied.' });

notice.promise(runSimulation(), {
  loading: 'Running simulation…',
  success: (result) => \`Done: \${result}\`,
  error: 'Simulation failed.',
});`,
      Demo: () => (
        <div className="docsInline">
          <Button
            outline
            label={tr('Loading → success')}
            onClick={() => {
              const id = notice.loading(tr('Applying booking…'));
              window.setTimeout(
                () =>
                  notice.update(id, {
                    type: 'success',
                    message: tr('Booking applied.'),
                  }),
                1500,
              );
            }}
          />
          <Button
            outline
            label={tr('Promise (fails)')}
            onClick={() => {
              notice
                .promise(
                  new Promise<string>((_, reject) => {
                    window.setTimeout(() => reject(new Error('timeout')), 1500);
                  }),
                  {
                    loading: tr('Running simulation…'),
                    success: (result) => `${tr('Done:')} ${result}`,
                    error: tr('Simulation failed: the scheduler timed out.'),
                  },
                )
                .catch(() => {});
            }}
          />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'notice',
      nameLabel: 'Method',
      rows: [
        {
          name: 'notice.loading(message, options?)',
          type: '=> number',
          description:
            'Loading notice with a spinner; stays until updated or closed.',
        },
        {
          name: 'notice.update(id, { type?, message?, title?, duration? })',
          type: '=> void',
          description:
            'Changes a notice in place; a new type restarts its timer.',
        },
        {
          name: 'notice.promise(promise, { loading, success, error })',
          type: '=> Promise',
          description:
            'Loading while the promise runs, then success or error (messages can be functions of the result).',
        },
        {
          name: 'notice.info(message, options?)',
          type: '=> number',
          description: 'Shows an info notice; returns its id.',
        },
        {
          name: 'notice.success(message, options?)',
          type: '=> number',
          description: 'Success notice.',
        },
        {
          name: 'notice.warning(message, options?)',
          type: '=> number',
          description: 'Warning notice.',
        },
        {
          name: 'notice.error(message, options?)',
          type: '=> number',
          description: 'Error notice (announced as an alert).',
        },
        {
          name: 'notice.close(id)',
          type: '=> void',
          description: 'Closes one notice.',
        },
        {
          name: 'notice.clear()',
          type: '=> void',
          description: 'Closes all notices.',
        },
      ],
    },
    {
      title: 'Options',
      nameLabel: 'Option',
      rows: [
        { name: 'title', type: 'ReactNode', description: 'Bold first line.' },
        {
          name: 'duration',
          type: 'number',
          default: '4000',
          description: 'Milliseconds before it closes; 0 keeps it open.',
        },
      ],
    },
  ],
};

// ---- Tooltip ----------------------------------------------------------------

export const tooltipPage: DocPageData = {
  id: 'tooltip',
  title: 'Tooltip',
  group: 'Feedback',
  description:
    'A short hint next to an element. It is a native popover, so it is never clipped by a scrolling or overflow-hidden parent; showing and hiding call showPopover() / hidePopover() directly, without React state, so hovering re-renders nothing.',
  importCode: "import { Tooltip } from 'basis104';",
  examples: [
    {
      title: 'Triggers',
      description:
        'hover shows after a short delay (and on keyboard focus); active only while the pointer is pressed; click toggles and closes on Escape or a click outside.',
      code: `<Tooltip content="Shown on hover or focus">
  <Button outline label="Hover" />
</Tooltip>
<Tooltip trigger="active" content="Shown while pressed">
  <Button outline label="Press and hold" />
</Tooltip>
<Tooltip trigger="click" content="Click again or outside to close">
  <Button outline label="Click" />
</Tooltip>`,
      Demo: () => (
        <div className="docsInline">
          <Tooltip content={tr('Shown on hover or focus')}>
            <Button outline label={tr('Hover')} />
          </Tooltip>
          <Tooltip trigger="active" content={tr('Shown while pressed')}>
            <Button outline label={tr('Press and hold')} />
          </Tooltip>
          <Tooltip
            trigger="click"
            content={tr('Click again or outside to close')}
          >
            <Button outline label={tr('Click')} />
          </Tooltip>
        </div>
      ),
    },
    {
      title: 'Placement',
      description:
        'The tooltip flips to the other side when it does not fit, and stays inside the window.',
      code: `<Tooltip placement="top" content="top"><Button outline label="Top" /></Tooltip>
<Tooltip placement="right" content="right">...</Tooltip>`,
      Demo: () => (
        <div className="docsInline">
          {(
            [
              'top',
              'right',
              'bottom',
              'left',
              'top-start',
              'bottom-end',
            ] as const
          ).map((placement) => (
            <Tooltip key={placement} placement={placement} content={placement}>
              <Button outline label={placement} />
            </Tooltip>
          ))}
        </div>
      ),
    },
    {
      title: 'On any element',
      description:
        'children can be text, an icon or a field. Long content wraps at 280px.',
      code: `<Tooltip content="Lots that wait more than 4 hours are flagged in red.">
  <IoInformationCircleOutline />
</Tooltip>`,
      Demo: () => (
        <p>
          {tr('Queue time')}{' '}
          <Tooltip
            placement="right"
            content={tr(
              'Lots that wait more than 4 hours are flagged in red. The limit is set per route in Settings.',
            )}
          >
            <IoInformationCircleOutline aria-label={tr('About queue time')} />
          </Tooltip>
        </p>
      ),
    },
  ],
  api: [
    {
      title: 'Tooltip props',
      rows: [
        {
          name: 'content',
          type: 'ReactNode',
          required: true,
          description: 'What the tooltip shows.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          required: true,
          description: 'The element the tooltip belongs to.',
        },
        {
          name: 'trigger',
          type: "'hover' | 'active' | 'click'",
          default: "'hover'",
          description:
            'hover: pointer over or focus inside. active: while pressed. click: toggled by clicks.',
        },
        {
          name: 'placement',
          type: "'top' | 'bottom' | 'left' | 'right' + '-start' | '-end'",
          default: "'top'",
          description: 'Preferred side and alignment.',
        },
        {
          name: 'delay',
          type: 'number',
          default: '150',
          description: 'Delay before showing on hover, in ms.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Never show.',
        },
      ],
    },
  ],
};

// ---- Message ----------------------------------------------------------------

export const messagePage: DocPageData = {
  id: 'message',
  title: 'Message',
  group: 'Feedback',
  description:
    'A static message in the page flow: a note, a hint or a warning that stays where it is. For messages that appear and go away, use notice. Plain markup and CSS, no state.',
  importCode: "import { Message } from 'basis104';",
  examples: [
    {
      title: 'Tag',
      description:
        'A short tag on the left names what the message is about; this is how the docs mark virtualized components.',
      code: `<Message tag="Virtualized">
  Rows and columns are virtualized. <a href="#/overview">How virtualization works</a>
</Message>`,
      Demo: () => (
        <Message tag="Virtualized">
          {tr('Rows and columns are virtualized.')}{' '}
          <a href="#/overview">{tr('How virtualization works')}</a>
        </Message>
      ),
    },
    {
      title: 'Types',
      description:
        'info follows the theme tint; success, warning and error use the status colours.',
      code: `<Message type="info" icon={<IoInformationCircleOutline />}>…</Message>
<Message type="success" icon={<IoCheckmarkCircleOutline />}>…</Message>
<Message type="warning" icon={<IoWarningOutline />}>…</Message>
<Message type="error" icon={<IoCloseCircleOutline />}>…</Message>`,
      Demo: () => (
        <div className="docsStackFull">
          <Message type="info" icon={<IoInformationCircleOutline />}>
            {tr('The simulation uses the WIP snapshot from yesterday.')}
          </Message>
          <Message type="success" icon={<IoCheckmarkCircleOutline />}>
            {tr('100,000 rows imported.')}
          </Message>
          <Message type="warning" icon={<IoWarningOutline />}>
            {tr('3 lots wait more than 4 hours.')}
          </Message>
          <Message type="error" icon={<IoCloseCircleOutline />}>
            {tr('The route N05 could not be loaded.')}
          </Message>
        </div>
      ),
    },
    {
      title: 'Title and action',
      code: `<Message
  type="warning"
  title="Unsaved changes"
  action={<Button outline label="Save" />}
>
  You edited 12 cells. Save them before leaving this page.
</Message>`,
      Demo: () => (
        <Message
          type="warning"
          icon={<IoWarningOutline />}
          title={tr('Unsaved changes')}
          action={<Button outline label={tr('Save')} />}
        >
          {tr('You edited 12 cells. Save them before leaving this page.')}
        </Message>
      ),
    },
  ],
  api: [
    {
      title: 'Message props',
      rows: [
        {
          name: 'type',
          type: "'info' | 'success' | 'warning' | 'error'",
          default: "'info'",
          description: 'Colour. info follows the theme tint.',
        },
        {
          name: 'tag',
          type: 'ReactNode',
          description: 'A small filled label on the left.',
        },
        {
          name: 'icon',
          type: 'ReactNode',
          description: 'An icon on the left, in the message colour.',
        },
        {
          name: 'title',
          type: 'ReactNode',
          description: 'Bold first line.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          description: 'The message text.',
        },
        {
          name: 'action',
          type: 'ReactNode',
          description: 'Shown on the right, e.g. a link or a Button.',
        },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class on the box.',
        },
      ],
    },
  ],
};

// ---- Shimmer ----------------------------------------------------------------

function LoadingCard() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <div className="docsInline">
        <Switch checked={loading} onChange={setLoading} label="loading" />
      </div>
      <div className="docsCardDemo">
        <Shimmer shape="circle" width={44} loading={loading}>
          <span className="docsAvatar">JH</span>
        </Shimmer>
        <div>
          <Shimmer lines={3} loading={loading}>
            <strong>TMNK01.1 · N05-A</strong>
            <span>{tr('25 pcs waiting at 0002.000 for 3 h 12 min.')}</span>
            <span>{tr('Next step: 0003.000 (Etch)')}</span>
          </Shimmer>
        </div>
      </div>
    </>
  );
}

export const shimmerPage: DocPageData = {
  id: 'shimmer',
  title: 'Shimmer',
  group: 'Feedback',
  description:
    'A placeholder in the shape of the content that is still loading, so the page does not jump when it arrives. The highlight is a pseudo-element moved with transform: it animates on the compositor, with no layout, no paint and no React render per frame, and it stops for users who prefer reduced motion.',
  importCode: "import { Shimmer } from 'basis104';",
  examples: [
    {
      title: 'Shapes',
      description:
        'line for text (lines adds more, the last one shorter), rect for images and blocks, circle for avatars.',
      code: `<Shimmer lines={3} />
<Shimmer shape="rect" height={100} />
<Shimmer shape="circle" width={48} />`,
      Demo: () => (
        <div className="docsStackFull">
          <Shimmer lines={3} />
          <Shimmer shape="rect" height={100} />
          <Shimmer shape="circle" width={48} />
        </div>
      ),
    },
    {
      title: 'loading',
      description:
        'Wrap the real content: it replaces the placeholder when loading turns false, in the same place.',
      code: `<Shimmer shape="circle" width={44} loading={loading}>
  <Avatar />
</Shimmer>
<Shimmer lines={3} loading={loading}>
  <LotSummary />
</Shimmer>`,
      Demo: LoadingCard,
    },
    {
      title: 'Static',
      description:
        'animated={false} draws the shapes without the moving highlight, e.g. for many placeholders at once.',
      code: `<Shimmer lines={2} animated={false} />`,
      Demo: () => <Shimmer lines={2} animated={false} />,
    },
  ],
  api: [
    {
      title: 'Shimmer props',
      rows: [
        {
          name: 'shape',
          type: "'line' | 'rect' | 'circle'",
          default: "'line'",
          description: 'Text lines, a block, or an avatar.',
        },
        {
          name: 'lines',
          type: 'number',
          default: '1',
          description: 'Number of lines (line only); the last one is 60% wide.',
        },
        {
          name: 'width / height',
          type: 'number | string',
          description:
            'px for numbers. Defaults: line 100% × 1em, rect 100% × 120px, circle 40px.',
        },
        {
          name: 'animated',
          type: 'boolean',
          default: 'true',
          description:
            'The moving highlight. Always off with prefers-reduced-motion.',
        },
        {
          name: 'loading',
          type: 'boolean',
          default: 'true',
          description: 'When false, children are rendered instead.',
        },
        {
          name: 'children',
          type: 'ReactNode',
          description: 'The real content, shown when loading is false.',
        },
      ],
    },
  ],
};

// ---- Progress ---------------------------------------------------------------

function ProgressDemo() {
  const [value, setValue] = useState(35);
  return (
    <div className="docsStackFull">
      <Progress label={tr('Uploading lots.csv')} value={value} showValue />
      <div className="docsInline">
        <Button
          outline
          label="−10"
          onClick={() => setValue((v) => Math.max(v - 10, 0))}
        />
        <Button
          outline
          label="+10"
          onClick={() => setValue((v) => Math.min(v + 10, 100))}
        />
      </div>
    </div>
  );
}

export const progressPage: DocPageData = {
  id: 'progress',
  title: 'Progress',
  group: 'Feedback',
  description:
    'How far a task has got. The fill is scaled with transform: scaleX(), so a new value changes one CSS variable and the bar is neither laid out nor painted again. Without a value the bar is indeterminate: a band sweeps with transform only, and stops for users who prefer reduced motion.',
  importCode: "import { Progress } from 'basis104';",
  examples: [
    {
      title: 'Value',
      code: `<Progress label="Uploading lots.csv" value={value} showValue />`,
      Demo: ProgressDemo,
    },
    {
      title: 'Colours, heights and indeterminate',
      code: `<Progress value={80} color="green" />
<Progress value={45} color="yellow" height={10} />
<Progress value={92} color="red" height={3} rounded={false} />
<Progress label="Waiting for the scheduler" />`,
      Demo: () => (
        <div className="docsStackFull">
          <Progress value={80} color="green" />
          <Progress value={45} color="yellow" height={10} />
          <Progress value={92} color="red" height={3} rounded={false} />
          <Progress label={tr('Waiting for the scheduler')} />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Progress props',
      rows: [
        {
          name: 'value',
          type: 'number',
          description: 'Current value; undefined makes the bar indeterminate.',
        },
        {
          name: 'max',
          type: 'number',
          default: '100',
          description: 'Value of a full bar.',
        },
        {
          name: 'label',
          type: 'ReactNode',
          description: 'Text above the bar (also its accessible name).',
        },
        {
          name: 'showValue',
          type: 'boolean',
          default: 'false',
          description: 'Percentage on the right of the label.',
        },
        {
          name: 'color',
          type: 'ButtonColor',
          default: "'tint'",
          description: 'Fill colour.',
        },
        {
          name: 'height',
          type: 'number',
          default: '6',
          description: 'Bar height in px.',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'true',
          description:
            'Rounded track ends. By design, Dense caps the corners and Tight makes them square.',
        },
      ],
    },
  ],
};
