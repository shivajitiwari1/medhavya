import path from 'node:path'

export function ensurePrivatePath(location: string) {
  const resolved = path.resolve(location)
  const relative = path.relative(path.resolve('public'), resolved)
  if (!relative || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative))) {
    throw new Error('Lead storage must be outside public assets')
  }
  return resolved
}
