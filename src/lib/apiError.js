export function getApiErrorMessage(error, fallback = 'Something went wrong') {
  const data = error?.response?.data;
  if (data?.message) return data.message;
  if (Array.isArray(data?.details) && data.details[0]) {
    const d = data.details[0];
    return d.msg || d.message || fallback;
  }
  return fallback;
}
