export function info(msg, meta = {}) {
 // eslint-disable-next-line no-console
 console.info(msg, JSON.stringify(meta));
}

export function error(msg, meta = {}) {
 // eslint-disable-next-line no-console
 console.error(msg, JSON.stringify(meta));
}
