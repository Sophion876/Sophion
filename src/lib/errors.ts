/**
 * Los errores de Supabase (PostgrestError, AuthError) son objetos planos con
 * `.message`, no instancias de `Error` — `String(err)` sobre ellos produce
 * "[object Object]" en vez del mensaje real. Esto normaliza cualquier error
 * capturado a un mensaje legible.
 */
export function toErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (
    typeof err === 'object' &&
    err !== null &&
    'message' in err &&
    typeof (err as { message: unknown }).message === 'string'
  ) {
    return (err as { message: string }).message;
  }
  if (typeof err === 'string') return err;
  return 'Ocurrió un error inesperado.';
}

export function toError(err: unknown): Error {
  return err instanceof Error ? err : new Error(toErrorMessage(err));
}
