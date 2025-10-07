require('dotenv').config();
const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const passport = require('passport');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');


const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
require('./config/passport'); 


const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'keyboard cat';
const isProduction = process.env.NODE_ENV === 'production';


app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



app.set('trust proxy', process.env.TRUST_PROXY === 'true');
app.use(
session({
store: new SQLiteStore({ db: 'sessions.sqlite', dir: './data', concurrentDB: true }),
secret: SESSION_SECRET,
resave: false,
saveUninitialized: false,
cookie: {
httpOnly: true,
secure: isProduction, 
maxAge: 1000 * 60 * 60 * 24 * 7 
}
})
);


app.use(passport.initialize());
app.use(passport.session());



app.use('/', authRoutes);
app.use('/', protectedRoutes);


app.get('/', (req, res) => {
res.json({ message: 'Express + Passport auth server is running' });
});


app.listen(PORT, () => {
console.log(`Server started on http://localhost:${PORT}`);
});