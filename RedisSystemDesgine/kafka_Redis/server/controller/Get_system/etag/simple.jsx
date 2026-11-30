
app.get('/etag', async (req, res) => {
  try {
    const obj = {
      name: 'jugal',
      age: 45,
      status: true
    };

    // Generate a stable ETag from the response data
    const token = crypto
      .createHash('sha256')
      .update(JSON.stringify(obj))
      .digest('hex');

    const etag = `"${token}"`;

    // Check the client's cached ETag
    const clientEtag = req.get('If-None-Match');

    if (clientEtag === etag) {

        console.log('etag Important ')
      return res.status(304).end();
    }

    // Send ETag with the response
    res.set('ETag', etag);

    return res.status(200).json(obj);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});
