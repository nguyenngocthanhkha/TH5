const express = require('express');
const router = express.Router();
const c = require('../controllers/postController');

router.get('/posts', c.list);
router.get('/posts/:id', c.detail);

router.get('/create', c.showCreate);
router.post('/create', c.create);

router.get('/edit/:id', c.showEdit);
router.post('/edit/:id', c.update);

router.get('/delete/:id', c.delete);

module.exports = router;