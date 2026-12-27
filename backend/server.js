import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Only two collections: users and posts
const User = mongoose.model('User', new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
}, { timestamps: true }));

const Post = mongoose.model('Post', new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  username: String,
  text: { type: String, default: '', maxlength: 1000 },
  image: { type: String, default: '' }, // base64 data URL
  likes: [String], // usernames are unique per account (checked at signup)
  comments: [{ username: String, text: String, createdAt: { type: Date, default: Date.now } }],
}, { timestamps: true }));

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: '4mb' }));

// Sends async errors back as JSON instead of crashing
const wrap = fn => (req, res) => fn(req, res).catch(e => {
  console.error(e);
  res.status(500).json({ message: 'Something went wrong' });
});
const fail = (res, message, code = 400) => res.status(code).json({ message });
const session = u => ({
  username: u.username,
  token: jwt.sign({ id: u._id, username: u.username }, process.env.JWT_SECRET, { expiresIn: '7d' }),
});
const auth = (req, res, next) => {
  try {
    req.user = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET);
    next();
  } catch { fail(res, 'Please log in again', 401); }
};

app.post('/api/signup', wrap(async (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!username || !email.includes('@') || password.length < 6)
    return fail(res, 'Enter a username, valid email and 6+ character password');
  if (await User.findOne({ $or: [{ email }, { username }] }))
    return fail(res, 'Email or username already taken');
  const user = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}));

app.post('/api/login', wrap(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password)))
    return fail(res, 'Wrong email or password');
  res.json(session(user));
}));

// Cursor pagination: new posts never cause duplicates between pages
app.get('/api/posts', wrap(async (req, res) => {
  const { before } = req.query;
  const filter = mongoose.isValidObjectId(before) ? { _id: { $lt: before } } : {};
  const posts = await Post.find(filter).sort({ _id: -1 }).limit(6);
  res.json({ posts: posts.slice(0, 5), hasMore: posts.length > 5 });
}));

app.post('/api/posts', auth, wrap(async (req, res) => {
  const text = String(req.body.text || '').trim();
  const image = String(req.body.image || '');
  if (!text && !image) return fail(res, 'Add some text or an image');
  if (image && !image.startsWith('data:image/')) return fail(res, 'Invalid image');
  res.status(201).json(await Post.create({ userId: req.user.id, username: req.user.username, text, image }));
}));

app.post('/api/posts/:id/like', auth, wrap(async (req, res) => {
  const { username } = req.user;
  const post = await Post.findById(req.params.id);
  if (!post) return fail(res, 'Post not found', 404);
  const op = post.likes.includes(username) ? '$pull' : '$addToSet';
  res.json(await Post.findByIdAndUpdate(post._id, { [op]: { likes: username } }, { new: true }));
}));

app.post('/api/posts/:id/comment', auth, wrap(async (req, res) => {
  const text = String(req.body.text || '').trim();
  if (!text) return fail(res, 'Comment is empty');
  const post = await Post.findByIdAndUpdate(req.params.id,
    { $push: { comments: { username: req.user.username, text } } }, { new: true });
  post ? res.json(post) : fail(res, 'Post not found', 404);
}));

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
