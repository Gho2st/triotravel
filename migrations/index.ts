import * as migration_20261129_184103_initial from './20261129_184103_initial';

export const migrations = [
  {
    up: migration_20261129_184103_initial.up,
    down: migration_20261129_184103_initial.down,
    name: '20261129_184103_initial'
  },
];
