 const posts = require('../config/db');

exports.getAll = () => posts;

exports.getById = (id) => posts.find(p => p.id == id);

exports.create = (post) => {
    post.id = posts.length + 1;
    posts.push(post);
};

exports.update = (id, newPost) => {
    let post = posts.find(p => p.id == id);
    if (post) {
        post.title = newPost.title;
        post.content = newPost.content;
    }
};

exports.delete = (id) => {
    const index = posts.findIndex(p => p.id == id);
    if (index !== -1) posts.splice(index, 1);
};