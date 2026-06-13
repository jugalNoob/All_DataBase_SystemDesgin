const jobs = await redis.lRange('emailQueue', 0, -1);

console.log(jobs);



Node.js Example
const jobs = await redis.lRange('jobs', 0, -1);

console.log(jobs);

Output:

['A', 'B', 'C']


///use for console queue or check queue  not process

