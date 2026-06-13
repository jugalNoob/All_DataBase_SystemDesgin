// import { asyncHandler } from '../../util/Try_catch.js'

import crypto from 'crypto';

export const Form = (req, res) => {
  try {

        // Generate a dynamic UID for this user/request
    const userId = uid(); // random string like 'V5FQ7Hk9jL1'

        // Get client's ETag header
    const clientETag = req.header('If-None-Match');

    const obj = {
      name: 'jugal sharma',
      roll: 69,
      student: 'KV',
      sex: 'male',
      girlFriend: 'mai',
      firend:'anku'
    };

    // Generate ETag (hash of object)
    const etag = crypto.createHash('md5')
    .update(JSON.stringify(obj)).digest('hex');


console.log(clientETag , 'this is cleint Header') ///this how genrated
    console.log(etag , 'crypto header') // this generatend with crypto

    if (clientETag === etag) {
        console.log('etag')
      // Object hasn't changed
      return res.status(304).send(); // Not Modified
    }

    // Set ETag in response
    res.setHeader('ETag', etag);

    res.json(obj);

  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};
