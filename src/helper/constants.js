const dotenv = require('dotenv');
const env = process.env.NODE_ENV == 'production' ? process.env : dotenv.config().parsed;

module.exports = {
  BASE_URL: env.API_END
}
