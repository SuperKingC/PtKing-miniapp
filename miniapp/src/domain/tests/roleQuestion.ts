export function roleQuestion<const Roles extends readonly string[]>(...roles: Roles) {
  return (text: string, ...choices: { [Index in keyof Roles]: string }) => ({
    text, options: roles.map((reportId, index) => ({ reportId, text: choices[index] })),
  })
}
