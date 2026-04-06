export interface UserModel {
  id: number
  name: string
  role: 'guest' | 'admin'
}

export function parseUnknownUser(input: unknown): UserModel | null {
  if (typeof input !== 'object' || input === null) {
    return null
  }

  const candidate = input as Partial<UserModel>
  if (
    typeof candidate.id === 'number' &&
    typeof candidate.name === 'string' &&
    (candidate.role === 'guest' || candidate.role === 'admin')
  ) {
    return candidate as UserModel
  }

  return null
}

export function exhaustiveCheck(value: never): never {
  throw new Error(`No manejado: ${String(value)}`)
}
