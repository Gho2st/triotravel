import * as migration_20261129_184103_initial from './20261129_184103_initial';
import * as migration_20261129_185044_blob_storage from './20261129_185044_blob_storage';
import * as migration_20261130_095305_strony from './20261130_095305_strony';
import * as migration_20261130_100903_strony_2 from './20261130_100903_strony_2';
import * as migration_20261130_102020_strony_3 from './20261130_102020_strony_3';
import * as migration_20261207_093609_kosz from './20261207_093609_kosz';
import * as migration_20261217_090445_seo_i_mniejsze_zdjecia from './20261217_090445_seo_i_mniejsze_zdjecia';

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
    name: '20261130_095305_strony',
  },
  {
    up: migration_20261130_100903_strony_2.up,
    down: migration_20261130_100903_strony_2.down,
    name: '20261130_100903_strony_2',
  },
  {
    up: migration_20261130_102020_strony_3.up,
    down: migration_20261130_102020_strony_3.down,
    name: '20261130_102020_strony_3',
  },
  {
    up: migration_20261207_093609_kosz.up,
    down: migration_20261207_093609_kosz.down,
    name: '20261207_093609_kosz',
  },
  {
    up: migration_20261217_090445_seo_i_mniejsze_zdjecia.up,
    down: migration_20261217_090445_seo_i_mniejsze_zdjecia.down,
    name: '20261217_090445_seo_i_mniejsze_zdjecia'
  },
];
