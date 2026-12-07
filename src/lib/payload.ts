import config from '@payload-config'
import { getPayload } from 'payload'

/** Payload's Local API for server components. Pass `overrideAccess: false` on public reads. */
export const getCms = () => getPayload({ config })
