const Post = require('../models/postModel');

exports.list = (req, res) => {
    res.render('list', { posts: Post.getAll() });
};

exports.detail = (req, res) => {
    res.render('detail', { post: Post.getById(req.params.id) });
};

exports.showCreate = (req, res) => {
    res.render('create');
};

exports.create = (req, res) => {
    Post.create(req.body);
    res.redirect('/posts');
};

exports.showEdit = (req, res) => {
    res.render('edit', { post: Post.getById(req.params.id) });
};

exports.update = (req, res) => {
    Post.update(req.params.id, req.body);
    res.redirect('/posts');
};

exports.delete = (req, res) => {
    Post.delete(req.params.id);
    res.redirect('/posts');
};