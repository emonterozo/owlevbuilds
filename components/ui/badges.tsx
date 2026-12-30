import type { ProjectStatus } from '@/content/projects';

import { ArchivedIcon, CompletedIcon, InProgressIcon, PlannedIcon } from './icons';

const statuses = {
  Completed: { Icon: CompletedIcon, color: 'bg-green-50 text-green-700' },
  'In progress': { Icon: InProgressIcon, color: 'bg-blue-50 text-blue-700' },
  Planned: { Icon: PlannedIcon, color: 'bg-orange-50 text-orange-700' },
  Archived: { Icon: ArchivedIcon, color: 'bg-grey-100 text-grey-700' },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { Icon, color } = statuses[status];
  return (
    <span
      className={`inline-flex h-6 items-center gap-1 rounded px-1.75 text-xs font-semibold whitespace-nowrap ${color}`}
    >
      <Icon className="size-3.5" />
      {status}
    </span>
  );
}

export function TechnologyTags({ items, onTeal = false }: { items: string[]; onTeal?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className={`flex h-7 items-center rounded px-2 font-mono text-[13px] ${
            onTeal ? 'bg-primary-400 text-white' : 'bg-grey-50 text-grey-700'
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
