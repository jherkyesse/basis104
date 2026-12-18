import { useState } from 'react';
import { IoAlertCircleOutline, IoPricetagOutline } from 'react-icons/io5';
import { Button, Tag, notice } from 'components';
import type { TagColor, TagSize } from 'components';
import type { DocPageData } from '../types';
import { tr } from '../localize';

const colors: TagColor[] = [
  'neutral',
  'tint',
  'blue',
  'red',
  'orange',
  'yellow',
  'green',
  'purple',
  'pink',
];
const sizes: TagSize[] = ['sm', 'md', 'lg'];

function ColorTags() {
  return (
    <div className="docsInline">
      {colors.map((color) => (
        <Tag key={color} color={color}>
          {color}
        </Tag>
      ))}
    </div>
  );
}

function SizeTags() {
  return (
    <div className="docsStack">
      <div className="docsInline">
        {sizes.map((size) => (
          <Tag key={size} size={size} color="blue">
            {size}
          </Tag>
        ))}
      </div>
      <div className="docsInline">
        {sizes.map((size) => (
          <Tag key={size} size={size} color="blue" rounded>
            {size}
          </Tag>
        ))}
      </div>
    </div>
  );
}

function CountTags() {
  return (
    <div className="docsInline">
      <Tag color="red" icon={<IoAlertCircleOutline />} count={3}>
        {tr('Urgent')}
      </Tag>
      <Tag color="yellow" count={12}>
        {tr('Queued')}
      </Tag>
      <Tag color="green" count={128}>
        {tr('Done')}
      </Tag>
      <Tag icon={<IoPricetagOutline />}>N05</Tag>
    </div>
  );
}

const initialFilters = ['N05', 'N16', 'WCFANGC', 'urgent'];

function ClosableTags() {
  const [filters, setFilters] = useState(initialFilters);
  return (
    <div className="docsStack">
      <div className="docsInline">
        {filters.map((filter) => (
          <Tag
            key={filter}
            color="tint"
            onClose={() =>
              setFilters((current) => current.filter((f) => f !== filter))
            }
          >
            {filter}
          </Tag>
        ))}
        {filters.length === 0 && (
          <span className="docsHint">{tr('No filters.')}</span>
        )}
      </div>
      <div className="docsInline">
        <Button
          outline
          label={tr('Reset')}
          disabled={filters.length === initialFilters.length}
          onClick={() => setFilters(initialFilters)}
        />
      </div>
    </div>
  );
}

function GuardedTags() {
  const [tags, setTags] = useState(['FAB12', 'N28']);
  return (
    <div className="docsInline">
      <Tag
        color="purple"
        onClose={() => notice.warning(tr('The site filter cannot be removed.'))}
      >
        {tr('Site: Hsinchu')}
      </Tag>
      {tags.map((tag) => (
        <Tag
          key={tag}
          onClose={() => {
            setTags((current) => current.filter((t) => t !== tag));
            notice.info(tr('Removed {name}.').replace('{name}', tag));
          }}
        >
          {tag}
        </Tag>
      ))}
    </div>
  );
}

export const tagPage: DocPageData = {
  id: 'tag',
  title: 'Tag',
  group: 'General',
  description:
    'A short label with a border: a status, a category, a filter in use. Colour, size and corners are pure CSS. A tag can show a number at its end, or a close button whose click does only what you decide.',
  importCode: "import { Tag } from 'basis104';",
  examples: [
    {
      title: 'Colours',
      description:
        'The same colours as Button. One colour drives the border, the pale fill and the text; the text is mixed toward the normal text colour, so even yellow stays readable in light and dark. neutral, the default, follows the text colour.',
      code: `<Tag>neutral</Tag>
<Tag color="tint">tint</Tag>
<Tag color="red">red</Tag>
<Tag color="green">green</Tag>`,
      Demo: ColorTags,
    },
    {
      title: 'Sizes and corners',
      description:
        'sm, md and lg are relative to the text around the tag, so data-size scales them too. rounded gives pill ends. By design, corners follow the density: Dense caps them at 1.5× the field padding, and Tight makes every corner square, so a corner never cuts into the text.',
      code: `<Tag size="sm" color="blue">sm</Tag>
<Tag size="md" color="blue">md</Tag>
<Tag size="lg" color="blue">lg</Tag>
<Tag size="lg" color="blue" rounded>lg</Tag>`,
      Demo: SizeTags,
    },
    {
      title: 'Icon and count',
      description:
        'icon goes before the text; count shows a number at the end, such as how many rows a status has.',
      code: `<Tag color="red" icon={<IoAlertCircleOutline />} count={3}>Urgent</Tag>
<Tag color="yellow" count={12}>Queued</Tag>
<Tag icon={<IoPricetagOutline />}>N05</Tag>`,
      Demo: CountTags,
    },
    {
      title: 'Closable',
      description:
        'onClose adds a close button at the end. The tag never hides itself: here the click removes the filter from the list. The button is named "Remove N05" for screen readers.',
      code: `const [filters, setFilters] = useState(['N05', 'N16', 'WCFANGC', 'urgent']);

{filters.map((filter) => (
  <Tag
    key={filter}
    color="tint"
    onClose={() => setFilters((current) => current.filter((f) => f !== filter))}
  >
    {filter}
  </Tag>
))}`,
      Demo: ClosableTags,
    },
    {
      title: 'You decide what closing does',
      description:
        'The click can do anything: the site filter refuses and explains why, the others are removed and a notice confirms it.',
      code: `<Tag
  color="purple"
  onClose={() => notice.warning('The site filter cannot be removed.')}
>
  Site: Hsinchu
</Tag>
<Tag onClose={() => { remove('FAB12'); notice.info('Removed FAB12.'); }}>
  FAB12
</Tag>`,
      Demo: GuardedTags,
    },
  ],
  api: [
    {
      title: 'Tag props',
      rows: [
        { name: 'children', type: 'ReactNode', description: 'The text.' },
        {
          name: 'color',
          type: "'neutral' | 'tint' | 'blue' | 'red' | 'orange' | 'yellow' | 'green' | 'purple' | 'pink'",
          default: "'neutral'",
          description: 'Border, fill and text colour.',
        },
        {
          name: 'size',
          type: "'sm' | 'md' | 'lg'",
          default: "'md'",
          description: 'Relative to the surrounding text.',
        },
        {
          name: 'icon',
          type: 'ReactNode',
          description: 'An icon before the text.',
        },
        {
          name: 'count',
          type: 'number',
          description: 'A number after the text.',
        },
        {
          name: 'onClose',
          type: '(e: MouseEvent<HTMLButtonElement>) => void',
          description:
            'Shows a close button at the end and is called on its click. The tag does nothing else on its own.',
        },
        {
          name: 'rounded',
          type: 'boolean',
          default: 'false',
          description:
            'Fully rounded (pill) ends. By design, Dense caps the corners and Tight makes them square.',
        },
        {
          name: 'closeLabel',
          type: 'string',
          description:
            'Text for the close button\'s name when children is not plain text ("Remove …").',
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
