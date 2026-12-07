// Run with `npm run seed`. Safe to run more than once.
import { getPayload } from 'payload'

import config from '../payload.config'
import { seed } from './seed'

const payload = await getPayload({ config })
try {
  payload.logger.info({ seeded: await seed(payload) }, 'Seed complete')
  process.exit(0)
} catch (error) {
  payload.logger.error(error)
  process.exit(1)
}
