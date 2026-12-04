// Local review candidate. Do not publish this build.
// Release status is an administrative gate, not a client-side access control.
import { projectRoutes } from './projectRoutes.js'
import case03 from './cases/case03.js'
import case04 from './cases/case04.js'
import case05 from './cases/case05.js'

const narratives = [case03, case04, case05]

export const projectCases = projectRoutes.map((route) => {
  const narrative = narratives.find(({ id }) => id === route.id)
  if (!narrative) throw new Error('Missing case study narrative.')
  return { ...route, ...narrative }
})
