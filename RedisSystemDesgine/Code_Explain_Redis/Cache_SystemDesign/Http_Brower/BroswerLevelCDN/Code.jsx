> Jugal:
Cache-Control: public, max-age=60, stale-while-revalidate=30

> Jugal:
public → CDN can cache

max-age=60 → cache for 60 seconds

stale-while-revalidate=30 → serve stale while fetching new

> Jugal:
app.get('/products', async (req, res) => {
  const products = await getProductsFromDB();

  res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=30');
  res.json(products);
});



