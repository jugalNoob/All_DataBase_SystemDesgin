let obj = [
  { score: 100, value: "Jugal" },
  { score: 200, value: "Amit" },
  { score: 150, value: "Rahul" }
];

// Add
obj.push({ score: 250, value: "Rohit" });

// Increase Score
obj.find(x => x.value === "Jugal").score += 50;

// Remove
obj = obj.filter(x => x.value !== "Rahul");

// Sort
let leaderboard = [...obj].sort((a, b) => b.score - a.score);

console.log(leaderboard);