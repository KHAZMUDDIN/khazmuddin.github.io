export const asset = (path) =>
  !path || /^(https?:|data:)/.test(path) ? path : `${import.meta.env.BASE_URL}${path}`
