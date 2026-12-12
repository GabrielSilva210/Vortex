export class AppError extends Error {}

export function errorMessage(error, fallback = 'Algo deu errado. Tente novamente.') {
  if (error instanceof AppError) return error.message
  console.error(error)
  return fallback
}
