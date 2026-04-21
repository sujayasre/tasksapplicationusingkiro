const errorHandler = (err, req, res, next) => {
  console.error(`[${req.method}] ${req.path} - ${err.message}`);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, error: messages.join(', ') });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, error: 'Invalid ID format' });
  }

  res.status(500).json({ success: false, error: 'Internal server error' });
};

module.exports = errorHandler;
