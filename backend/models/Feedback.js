import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  query: {
    type: String,
    required: true
  },
  response: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'failed'
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Feedback', feedbackSchema);
