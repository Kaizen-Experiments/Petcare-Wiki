module.exports = function errorHandler(err, req, res, next) {
  console.error('API Error:', err.message);

  if (err.message?.includes('API_KEY')) {
    return res.status(500).json({ error: 'AI service configuration error' });
  }

  res.status(500).json({ error: 'Internal server error' });
};
