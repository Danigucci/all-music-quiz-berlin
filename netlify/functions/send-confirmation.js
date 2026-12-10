// Retired: the confirmation email is now sent by submission-created.js, which Netlify triggers
// only for real form submissions. Calling this URL directly no longer sends anything.
exports.handler = async () => ({ statusCode: 410, body: 'Gone' });
