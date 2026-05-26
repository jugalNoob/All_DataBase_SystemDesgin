// 1. Create / Update Hash (HSET)
await client.hSet('user:1001', {
    name: 'Jugal',
    age: '25',
    city: 'Srinagar',
    active: 'true'
});

// You can also set one field at a time
await client.hSet('user:1001', 'views', '150');

// 2. Get one field (HGET)
const name = await client.hGet('user:1001', 'name');
console.log(name);                    // → Jugal

// 3. Get all fields (HGETALL) → returns object
const user = await client.hGetAll('user:1001');
console.log(user);
// Output:
// {
//   name: 'Jugal',
//   age: '25',
//   city: 'Srinagar',
//   active: 'true',
//   views: '150'
// }

// 4. Delete a field
await client.hDel('user:1001', 'active');

// 5. Increment a number field (very useful!)
await client.hIncrBy('user:1001', 'views', 1);   // views becomes 151
await client.hIncrBy('user:1001', 'views', 10);  // views becomes 161