export function getErrorMessage(error, fallback = 'Ocurrió un error inesperado') {
  return error?.message || fallback;
}

export function getFieldError(error, field) {
  return error?.fieldErrors?.[field] || '';
}
