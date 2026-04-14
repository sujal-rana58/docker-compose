const Content = require('../models/Content');

const getContent = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const content = await Content.find({ user: req.user.id }).skip(skip).limit(limit);
    const total = await Content.countDocuments({ user: req.user.id });

    res.json({ data: content, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createContent = async (req, res) => {
  try {
    const { title, body } = req.body;
    const content = new Content({ title, body, user: req.user.id });
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateContent = async (req, res) => {
  try {
    const content = await Content.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!content) return res.status(404).json({ message: 'Content not found' });
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteContent = async (req, res) => {
  try {
    const content = await Content.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!content) return res.status(404).json({ message: 'Content not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getContentById = async (req, res) => {
  try {
    const content = await Content.findOne({ _id: req.params.id, user: req.user.id });
    if (!content) return res.status(404).json({ message: 'Content not found' });
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getContent, getContentById, createContent, updateContent, deleteContent };
