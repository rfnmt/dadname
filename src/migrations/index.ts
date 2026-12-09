import * as migration_20261207_101115_initial from './20261207_101115_initial';
import * as migration_20261207_110730_t004_page_sections from './20261207_110730_t004_page_sections';
import * as migration_20261207_121152_t006_checklist from './20261207_121152_t006_checklist';
import * as migration_20261207_125245_t007_lead_alerts from './20261207_125245_t007_lead_alerts';
import * as migration_20261207_130145_t008_redirects from './20261207_130145_t008_redirects';
import * as migration_20261209_183513_guide_cover_image from './20261209_183513_guide_cover_image';
import * as migration_20261209_184628_media_s3_prefix from './20261209_184628_media_s3_prefix';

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
    name: '20261207_121152_t006_checklist',
  },
  {
    up: migration_20261207_125245_t007_lead_alerts.up,
    down: migration_20261207_125245_t007_lead_alerts.down,
    name: '20261207_125245_t007_lead_alerts',
  },
  {
    up: migration_20261207_130145_t008_redirects.up,
    down: migration_20261207_130145_t008_redirects.down,
    name: '20261207_130145_t008_redirects',
  },
  {
    up: migration_20261209_183513_guide_cover_image.up,
    down: migration_20261209_183513_guide_cover_image.down,
    name: '20261209_183513_guide_cover_image',
  },
  {
    up: migration_20261209_184628_media_s3_prefix.up,
    down: migration_20261209_184628_media_s3_prefix.down,
    name: '20261209_184628_media_s3_prefix'
  },
];
