const app = require("./app");
const config = require("./app/config/config");

const PORT = config.app.port;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
