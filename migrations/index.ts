import * as migration_20261129_184103_initial from './20261129_184103_initial';
import * as migration_20261129_185044_blob_storage from './20261129_185044_blob_storage';

export const migrations = [
  {
    up: migration_20261129_184103_initial.up,
    down: migration_20261129_184103_initial.down,
    name: '20261129_184103_initial',
  },
  {
    up: migration_20261129_185044_blob_storage.up,
    down: migration_20261129_185044_blob_storage.down,
    name: '20261129_185044_blob_storage'
  },
];
