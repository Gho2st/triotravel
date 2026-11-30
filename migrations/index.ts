import * as migration_20261129_184103_initial from './20261129_184103_initial';
import * as migration_20261129_185044_blob_storage from './20261129_185044_blob_storage';
import * as migration_20261130_095305_strony from './20261130_095305_strony';

export const migrations = [
  {
    up: migration_20261129_184103_initial.up,
    down: migration_20261129_184103_initial.down,
    name: '20261129_184103_initial',
  },
  {
    up: migration_20261129_185044_blob_storage.up,
    down: migration_20261129_185044_blob_storage.down,
    name: '20261129_185044_blob_storage',
  },
  {
    up: migration_20261130_095305_strony.up,
    down: migration_20261130_095305_strony.down,
    name: '20261130_095305_strony'
  },
];
