'use strict';

const { createApp } = require('./app');

const port = process.env.PORT || 3000;
const app = createApp();

app.listen(port, () => {
  console.log(`devsecops-demo listening on port ${port}`);
});
