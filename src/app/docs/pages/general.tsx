import { useState } from 'react';
import { IoMdAdd, IoMdDownload, IoMdTrash } from 'react-icons/io';
import {
  Button,
  ButtonGroup,
  Container,
  Divider,
  Hr,
  Input,
  notice,
  Row,
  Segment,
  SplitButton,
  Switch,
  Title,
} from 'components';
import type { ButtonColor, MenuItem } from 'components';
import { perLocale, tr } from '../localize';
import type { DocPageData } from '../types';
import { PressFeedback } from './pressFeedback';

const splitItems = perLocale((): MenuItem[] => [
  { key: 'draft', label: tr('Save as draft') },
  { key: 'copy', label: tr('Save a copy') },
  { type: 'divider', key: 'd1' },
  { key: 'discard', label: tr('Discard changes'), danger: true },
]);

const colors: ButtonColor[] = [
  'tint',
  'blue',
  'red',
  'orange',
  'yellow',
  'green',
  'purple',
  'pink',
];

/** A pretend API call: resolves (or rejects) after `ms`. */
function fakeRequest(ms: number, fail = false) {
  return new Promise<void>((resolve, reject) => {
    window.setTimeout(() => (fail ? reject(new Error('503')) : resolve()), ms);
  });
}

function BusyButtons() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="docsStack" style={{ gap: 16 }}>
      <div className="docsInline">
        <Button
          label={tr('Save')}
          loadingLabel
          onClick={async () => {
            await fakeRequest(1500);
            notice.success(tr('Saved.'));
          }}
        />
        <Button
          color="green"
          label={tr('Submit order')}
          loadingLabel={tr('Submitting…')}
          onClick={() => fakeRequest(2000)}
        />
        <Button
          outline
          icon={<IoMdDownload />}
          aria-label={tr('Download')}
          onClick={() => fakeRequest(1200)}
        />
        <Button
          outline
          color="red"
          label={tr('Request that fails')}
          loadingLabel
          onClick={() =>
            fakeRequest(1200, true).catch(() =>
              notice.error(tr('The server did not answer. Try again.')),
            )
          }
        />
      </div>
      <div className="docsInline">
        <Switch
          label={tr('loading prop')}
          checked={loading}
          onChange={(checked) => setLoading(checked)}
        />
        <Button loading={loading} loadingLabel label={tr('Controlled')} />
      </div>
    </div>
  );
}

export const buttonPage: DocPageData = {
  id: 'button',
  title: 'Button',
  group: 'General',
  description:
    'A native button. Pressing it scales the content with a CSS transform: no state, no re-render, no layout (see Why transform: scale below, with a live benchmark). Every other button attribute (type, title, aria-*, form…) passes through.',
  importCode: "import { Button } from 'basis104';",
  extra: <PressFeedback />,
  examples: [
    {
      title: 'Colors',
      description: 'Eight colours from the theme. tint is the theme accent.',
      code: `<Button color="tint" label="tint" />
<Button color="blue" label="blue" />
<Button color="red" label="red" />
…`,
      Demo: () => (
        <div className="docsInline">
          {colors.map((color) => (
            <Button key={color} color={color} label={color} />
          ))}
        </div>
      ),
    },
    {
      title: 'Outline',
      code: `<Button outline color="blue" label="blue" />`,
      Demo: () => (
        <div className="docsInline">
          {colors.map((color) => (
            <Button key={color} outline color={color} label={color} />
          ))}
        </div>
      ),
    },
    {
      title: 'With an icon',
      description: 'Any node works as icon, e.g. from react-icons.',
      code: `<Button color="green" icon={<IoMdAdd />} label="Add" />
<Button outline icon={<IoMdDownload />} label="Export" />
<Button outline color="red" icon={<IoMdTrash />} aria-label="delete" />`,
      Demo: () => (
        <div className="docsInline">
          <Button color="green" icon={<IoMdAdd />} label={tr('Add')} />
          <Button outline icon={<IoMdDownload />} label={tr('Export')} />
          <Button
            outline
            color="red"
            icon={<IoMdTrash />}
            aria-label="delete"
          />
        </div>
      ),
    },
    {
      title: 'Disabled',
      code: `<Button disabled label="Disabled" />
<Button disabled outline label="Disabled outline" />`,
      Demo: () => (
        <div className="docsInline">
          <Button disabled label={tr('Disabled')} />
          <Button disabled outline label={tr('Disabled outline')} />
        </div>
      ),
    },
    {
      title: 'Loading state',
      description:
        'When onClick returns a Promise (an async handler, an API call), the button is busy until it settles, whether it resolves or fails: a spinner, loadingLabel if given, aria-busy, and it acts disabled, so a second click sends nothing and a form is not submitted twice. It keeps focus. The label and the busy content share one grid cell, so the width never jumps. loading sets the state yourself.',
      code: `// Busy until the request settles; "Processing…" in the current language.
<Button
  label="Save"
  loadingLabel
  onClick={async () => {
    await api.save(form);
    notice.success('Saved.');
  }}
/>

// Your own text.
<Button label="Submit order" loadingLabel="Submitting…" onClick={() => api.submit(order)} />

// Icon only: the spinner takes the icon's place.
<Button outline icon={<IoMdDownload />} aria-label="Download" onClick={download} />

// Controlled.
<Button loading={mutation.isPending} loadingLabel label="Save" />`,
      Demo: BusyButtons,
    },
    {
      title: 'Rounded',
      description:
        'rounded gives pill ends; ButtonGroup and SplitButton take it too. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.',
      code: `<Button rounded label="Rounded" />
<Button rounded outline label="Outline" />`,
      Demo: () => (
        <div className="docsInline">
          <Button rounded label={tr('Rounded')} />
          <Button rounded outline label={tr('Outline')} />
          <Button rounded color="green" icon={<IoMdAdd />} label={tr('Add')} />
        </div>
      ),
    },
    {
      title: 'ButtonGroup',
      description:
        'Buttons joined into one control: inner corners squared, borders overlapping. Each button stays native and focusable.',
      code: `<ButtonGroup aria-label="View">
  <Button outline label="Day" />
  <Button outline label="Week" />
  <Button outline label="Month" />
</ButtonGroup>`,
      Demo: () => (
        <div className="docsInline">
          <ButtonGroup aria-label={tr('View')}>
            <Button outline label={tr('Day')} />
            <Button outline label={tr('Week')} />
            <Button outline label={tr('Month')} />
          </ButtonGroup>
          <ButtonGroup aria-label={tr('History')}>
            <Button label={tr('Undo')} />
            <Button label={tr('Redo')} />
          </ButtonGroup>
          <ButtonGroup rounded aria-label={tr('Align')}>
            <Button outline label={tr('Left')} />
            <Button outline label={tr('Center')} />
            <Button outline label={tr('Right')} />
          </ButtonGroup>
        </div>
      ),
    },
    {
      title: 'SplitButton',
      description:
        'A main action plus an arrow that opens a Menu of related actions.',
      code: `<SplitButton
  label="Save"
  onClick={save}
  items={[
    { key: 'draft', label: 'Save as draft' },
    { key: 'copy', label: 'Save a copy' },
    { type: 'divider', key: 'd1' },
    { key: 'discard', label: 'Discard changes', danger: true },
  ]}
  onSelect={(key) => …}
/>`,
      Demo: () => (
        <div className="docsInline">
          <SplitButton
            label={tr('Save')}
            onClick={() => notice.success(tr('Saved.'))}
            items={splitItems()}
            onSelect={(key) =>
              notice.info(tr('Chose {key}.').replace('{key}', key))
            }
          />
          <SplitButton
            outline
            label={tr('Export')}
            icon={<IoMdDownload />}
            items={[
              { key: 'csv', label: 'CSV' },
              { key: 'xlsx', label: tr('Excel (.xlsx)') },
            ]}
          />
          <SplitButton
            rounded
            color="green"
            label={tr('Merge')}
            items={[
              { key: 'squash', label: tr('Squash and merge') },
              { key: 'rebase', label: tr('Rebase and merge') },
            ]}
          />
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Button props',
      rows: [
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'label',
          type: 'ReactNode',
          description: 'Button text (children work too).',
        },
        {
          name: 'color',
          type: "'tint' | 'blue' | 'red' | 'orange' | 'yellow' | 'green' | 'purple' | 'pink'",
          default: "'tint'",
          description: 'Colour from the theme.',
        },
        {
          name: 'outline',
          type: 'boolean',
          default: 'false',
          description: 'Transparent background, coloured border and text.',
        },
        {
          name: 'icon',
          type: 'ReactNode',
          description: 'Shown before the label.',
        },
        {
          name: 'type',
          type: "'button' | 'submit' | 'reset'",
          default: "'button'",
          description:
            'Native button type; button by default so it never submits a form by accident.',
        },
        {
          name: 'disabled',
          type: 'boolean',
          default: 'false',
          description: 'Disables the button.',
        },
        {
          name: 'onClick',
          type: '(event) => void | Promise',
          description:
            'Click handler. Return a Promise and the button stays busy until it settles (see autoLoading).',
        },
        {
          name: 'loading',
          type: 'boolean',
          default: 'false',
          description:
            'Busy state: spinner, loadingLabel, aria-busy; acts disabled but keeps focus.',
        },
        {
          name: 'loadingLabel',
          type: 'ReactNode | true',
          default: '—',
          description:
            'Text beside the spinner while busy; true shows the localized "Processing…". Without it the spinner alone replaces the label.',
        },
        {
          name: 'autoLoading',
          type: 'boolean',
          default: 'true',
          description:
            'Busy while the Promise returned by onClick is pending. false turns it off.',
        },
        {
          name: '…rest',
          type: 'ButtonHTMLAttributes',
          description: 'Any other native button attribute.',
        },
      ],
    },
    {
      title: 'ButtonGroup props',
      rows: [
        {
          name: 'children',
          type: 'ReactNode',
          required: true,
          description: 'Buttons (or a Menu whose trigger is a Button).',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'aria-label',
          type: 'string',
          description: 'Accessible name of the group.',
        },
      ],
    },
    {
      title: 'SplitButton props',
      rows: [
        {
          name: 'label',
          type: 'ReactNode',
          required: true,
          description: 'The main action.',
        },
        {
          name: 'onClick',
          type: '(event) => void',
          description: 'Main action handler.',
        },
        {
          name: 'items',
          type: 'MenuItem[]',
          required: true,
          description: 'Actions in the menu (see Menu).',
        },
        {
          name: 'onSelect',
          type: '(key: string) => void',
          description: 'Called with the chosen menu item key.',
        },
        {
          name: 'color / outline / rounded / disabled / icon',
          type: 'as Button',
          description: 'Applied to both parts.',
        },
        {
          name: 'menuLabel',
          type: 'string',
          default: "'More actions'",
          description: 'Accessible name of the arrow button.',
        },
      ],
    },
  ],
};

export const layoutPage: DocPageData = {
  id: 'layout',
  title: 'Layout',
  group: 'General',
  description:
    'Container pads the page, Segment is a flat card, Title and Hr head a section, and Row lines fields and buttons up on one line.',
  importCode: "import { Container, Hr, Row, Segment, Title } from 'basis104';",
  examples: [
    {
      title: 'Segment with a title',
      description:
        'A card with a hairline border and no shadow. Hr runs from edge to edge.',
      code: `<Segment>
  <Title label="Request" />
  <Hr />
  Content
</Segment>`,
      Demo: () => (
        <Segment>
          <Title label={tr('Request')} />
          <Hr />
          {tr('Content of the segment.')}
        </Segment>
      ),
    },
    {
      title: 'Row',
      description:
        'Children sit on one line, bottom-aligned, with an even gap. sm/md/lg on fields give their share of the row (out of 12).',
      code: `<Row>
  <Input sm={8} label="Address" />
  <Input sm={4} label="Zip" />
  <Button label="Query" />
</Row>`,
      Demo: () => (
        <Row>
          <Input
            sm={8}
            label={tr('Address')}
            placeholder={tr('Street, city')}
          />
          <Input sm={4} label={tr('Zip')} placeholder="000" />
          <Button label={tr('Query')} />
        </Row>
      ),
    },
    {
      title: 'Container',
      description: 'Page padding that follows the size setting.',
      code: `<Container>
  <Segment>…</Segment>
</Container>`,
      Demo: () => (
        <div className="docsNested">
          <Container>
            <Segment>{tr('Inside a container')}</Segment>
          </Container>
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Segment / Container props',
      rows: [
        { name: 'children', type: 'ReactNode', description: 'Content.' },
        {
          name: 'className',
          type: 'string',
          description: 'Extra class names.',
        },
      ],
    },
    {
      title: 'Title props',
      rows: [
        {
          name: 'label',
          type: 'string',
          default: "''",
          description: 'Heading text.',
        },
      ],
    },
    {
      title: 'Hr props',
      rows: [
        {
          name: 'className',
          type: 'string',
          description: 'Extra class names.',
        },
      ],
    },
    {
      title: 'Row props',
      rows: [
        {
          name: 'children',
          type: 'ReactNode',
          description: 'Fields and buttons on one line.',
        },
      ],
    },
  ],
};

// ---- Divider ------------------------------------------------------------------

export const dividerPage: DocPageData = {
  id: 'divider',
  title: 'Divider',
  group: 'General',
  description:
    'A line between sections, with or without a short text in it. The text can sit on the left, in the centre or on the right.',
  importCode: "import { Divider } from 'basis104';",
  examples: [
    {
      title: 'Plain',
      code: `<Divider />
<Divider dashed />`,
      Demo: () => (
        <div className="docsDividerDemo">
          <p className="docsText">
            {tr('Lot TMNK01.1 is waiting at step 0002.000.')}
          </p>
          <Divider />
          <p className="docsText">{tr('Next step: 0003.000 (Etch).')}</p>
          <Divider dashed />
          <p className="docsText">{tr('Owner: JHERK.')}</p>
        </div>
      ),
    },
    {
      title: 'With text',
      code: `<Divider align="left">Left</Divider>
<Divider>Center</Divider>
<Divider align="right">Right</Divider>`,
      Demo: () => (
        <div>
          <Divider align="left">{tr('Left')}</Divider>
          <Divider>{tr('Center')}</Divider>
          <Divider align="right">{tr('Right')}</Divider>
          <Divider dashed>or</Divider>
        </div>
      ),
    },
  ],
  api: [
    {
      title: 'Divider props',
      rows: [
        {
          name: 'children',
          type: 'ReactNode',
          description:
            'Text in the line; without it the divider is a plain <hr>.',
        },
        {
          name: 'align',
          type: "'left' | 'center' | 'right'",
          default: "'center'",
          description: 'Where the text sits.',
        },
        {
          name: 'dashed',
          type: 'boolean',
          default: 'false',
          description: 'Dashed line.',
        },
      ],
    },
  ],
};
