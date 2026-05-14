export const Form = (req, res) => {
  try {

    // READ request header
    const clientName = req.header('Name'); 

    console.log('Client sent Name header:', clientName);



    // SET response header
    res.setHeader('Custom-Header', 'Jugal');
    console.log(req.headers);
    res.json({
      message: 'Header example',
      clientHeader: clientName
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};
