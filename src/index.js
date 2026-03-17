import app from "./app.js";
import config from "./config/index.js";

const PORT = process.env.PORT || config.port || 8092;

app.listen(PORT, () => {
 // eslint-disable-next-line no-console
 console.log(`${config.appName} is running on http://0.0.0.0:${PORT}/api/${config.apiVersion}`);
});
