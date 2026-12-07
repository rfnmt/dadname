import * as migration_20261207_101115_initial from './20261207_101115_initial';
import * as migration_20261207_110730_t004_page_sections from './20261207_110730_t004_page_sections';
import * as migration_20261207_121152_t006_checklist from './20261207_121152_t006_checklist';

export const migrations = [
  {
    up: migration_20261207_101115_initial.up,
    down: migration_20261207_101115_initial.down,
    name: '20261207_101115_initial',
  },
  {
    up: migration_20261207_110730_t004_page_sections.up,
    down: migration_20261207_110730_t004_page_sections.down,
    name: '20261207_110730_t004_page_sections',
  },
  {
    up: migration_20261207_121152_t006_checklist.up,
    down: migration_20261207_121152_t006_checklist.down,
    name: '20261207_121152_t006_checklist'
  },
];
