const clone = (payload) => JSON.parse(JSON.stringify(payload))

export const simulateRequest = (data, delay = 250) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(clone(data)), delay)
  })
}
