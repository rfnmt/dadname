import * as migration_20261207_101115_initial from './20261207_101115_initial';

export const migrations = [
  {
    up: migration_20261207_101115_initial.up,
    down: migration_20261207_101115_initial.down,
    name: '20261207_101115_initial'
  },
];
