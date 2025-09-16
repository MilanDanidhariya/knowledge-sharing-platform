import mongoose from 'mongoose';

const revisionSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    tags: [String],
    updatedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    tags: { type: [String], default: [] },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    summary: { type: String },
    revisions: { type: [revisionSchema], default: [] }
  },
  { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

export default mongoose.model('Article', articleSchema);


