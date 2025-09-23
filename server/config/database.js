const pg = require('pg')
const { Pool } = pg;
const path = require('path')
require('dotenv').config({path: path.resolve(__dirname, '../.env')})

console.log('process.env.PGUSER: ', process.env.USERNAME, process.env.DATABASE,process.env.HOST)
const poolConnection = new Pool({
  user: process.env.PGUSER,
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: process.env.PORT,
  max: 10,        // max clients in pool
  idleTimeoutMillis: 30000, // close idle clients after 30s
});

poolConnection.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection error:', err.stack);
  } else {
    console.log('✅ Connected to Postgres at:', res.rows[0].now);
  }
});

module.exports = {
    poolConnection
  }