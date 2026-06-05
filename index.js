'use strict';
const http = require('node:http');
const express = require('express');
const favicon = require('serve-favicon');
const path = require('path');

const app = express();
const server = http.createServer(app);
const router = require('./lib/router.js');

const port = process.env.PORT || 8000;

app.use(express.static(path.join(__dirname, '/public')));
app.use(favicon(path.join(__dirname, 'public', 'img', 'favicon.png'))); 
app.set('view engine', 'pug');
app.use('/', router);

server.listen(port, () => {
  console.log(`ポート${port}で起動しました`)
});