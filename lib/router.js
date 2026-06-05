const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

const json = fs.readFileSync(path.join(__dirname, "json", "pagelist.json"), "utf-8")
const page_list = JSON.parse(json)

router.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

router.get(page_list.home.path, (req, res) => {
  res.render(page_list.home.file, {
    pagetitle: page_list.home.title,
    pages: page_list,
  });
});

router.get(page_list.contact.path, (req, res) => {
  res.render(page_list.contact.file, {
    pagetitle: page_list.contact.title,
    pages: page_list,
  });
});

router.get(page_list.portfolio.path, (req, res) => {
  res.render(page_list.portfolio.file, {
    pagetitle: page_list.portfolio.title,
    pages: page_list,
  });
});

router.use((req, res) => {
  switch (req.method) {
    case "GET":
      console.log(`${new Date().toISOString()} - ${req.method} ${req.ip} 存在しないページへのアクセス`)
      res.status(404).render("error.pug", {
        pagetitle: "notfound",
        pages: page_list,
        text: "お探しのページは存在しません",
      });
      return
    default:
      console.log(`${new Date().toISOString()} - ${req.method} ${req.ip} 存在しないメソッドへのリクエスト`)
      res.status(400).render("error.pug", {
        pagetitle: "badrequest",
        pages: page_list,
        text: "不正なリクエストです",
      });
      return
  }
});

module.exports = router;