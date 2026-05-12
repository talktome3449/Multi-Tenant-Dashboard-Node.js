const app = require('./src/app');

const { PORT } = require('./src/config/env');

require('./src/config/db');

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
})