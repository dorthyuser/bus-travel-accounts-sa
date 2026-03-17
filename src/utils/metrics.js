const metrics = {
 send(point, details = {}) {
 // Lightweight stub for custom metrics. In production integrate with metrics provider.
 // eslint-disable-next-line no-console
 console.debug(`METRIC ${point}:`, JSON.stringify(details));
 }
};

export default metrics;
