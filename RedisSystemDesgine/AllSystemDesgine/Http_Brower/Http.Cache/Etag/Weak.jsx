export const Form = (req, res) => {
  try {

    const obj = {
      name: 'jugal sharma',
      roll: 69,
      student: 'KV'
    };

    // Create hash
    const hash = crypto
      .createHash('md5')
      .update(JSON.stringify(obj))
      .digest('hex');


    // Create weak ETag
    const weakETag = `W/"${hash}"`;

    
    console.log(hash)
    const clientETag = req.header('If-None-Match');

    console.log("Client ETag:", clientETag);
    console.log("Server Weak ETag:", weakETag);

    if (clientETag === weakETag) {
      return res.status(304).send(); // Not Modified
    }

    res.setHeader('ETag', weakETag);
    res.json(obj);

  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

