import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'admin' | 'editor' | 'lawyer'

export const hasRole = (req: PayloadRequest, ...roles: Role[]) =>
  Boolean(req.user && roles.includes((req.user as { role?: Role }).role as Role))

export const anyone: Access = () => true
export const admins: Access = ({ req }) => hasRole(req, 'admin')
export const adminsOrEditors: Access = ({ req }) => hasRole(req, 'admin', 'editor')
export const staff: Access = ({ req }) => hasRole(req, 'admin', 'editor', 'lawyer')
export const adminsField: FieldAccess = ({ req }) => hasRole(req, 'admin')

// Logged-in staff see drafts; everyone else sees published documents only.
export const publishedOrStaff: Access = ({ req }) =>
  hasRole(req, 'admin', 'editor', 'lawyer') || { _status: { equals: 'published' } }
