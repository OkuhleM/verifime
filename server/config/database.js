import pg from 'pg';
const { Pool } = pg;
const path = require('path')
// require('dotenv').config({ path: path.resolve(__dirname, '../.env') })
require('dotenv').config({path: path.resolve(__dirname, '../.env')})
console.log('process.env.USER', process.env.USER)
const poolConnection = new Pool({
  user: 'your_username',
  host: 'localhost',
  database: 'your_database',
  password: 'your_password',
  port: 5432,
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

export default poolConnection;