export const formatUserName = (user) => {
  if (!user) return 'Invitado'
  return `${user.name} (${user.role})`
}
