const Comment = require("../../Databases/Models/Comment");

exports.createComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({
      content: req.body.content,
      post: req.body.postId
    });

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};
