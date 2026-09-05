db.SetwindowFields.insertMany([
  {
    name: "Jugal",
    department: "IT",
    salary: 50000,
    timers: [
      { task: "Coding", hours: 5, status: "Completed" },
      { task: "Meeting", hours: 2, status: "Pending" }
    ]
  },
  {
    name: "Ankit",
    department: "IT",
    salary: 25000,
    timers: [
      { task: "Testing", hours: 4, status: "Completed" },
      { task: "Deployment", hours: 3, status: "Pending" }
    ]
  },
  {
    name: "Ravi",
    department: "HR",
    salary: 45000,
    timers: [
      { task: "Interview", hours: 3, status: "Completed" },
      { task: "Training", hours: 5, status: "Pending" }
    ]
  },
  {
    name: "Anku",
    department: "HR",
    salary: 50000,
    timers: [
      { task: "Recruitment", hours: 6, status: "Completed" },
      { task: "Documentation", hours: 2, status: "Completed" }
    ]
  },
  {
    name: "Ram",
    department: "IT",
    salary: 60000,
    timers: [
      { task: "Redis Setup", hours: 2, status: "Pending" },
      { task: "Kafka Integration", hours: 8, status: "Completed" }
    ]
  },
  {
    name: "Shyam",
    department: "HR",
    salary: 40000,
    timers: [
      { task: "Payroll", hours: 4, status: "Completed" },
      { task: "Employee Support", hours: 3, status: "Pending" }
    ]
  },
  {
    name: "Mohan",
    department: "IT",
    salary: 70000,
    timers: [
      { task: "Cloud Deployment", hours: 7, status: "Completed" },
      { task: "Monitoring", hours: 2, status: "Completed" }
    ]
  },
  {
    name: "Rahul",
    department: "Sales",
    salary: 38000,
    timers: [
      { task: "Client Meeting", hours: 4, status: "Completed" },
      { task: "Sales Report", hours: 2, status: "Pending" }
    ]
  },
  {
    name: "Priya",
    department: "Finance",
    salary: 55000,
    timers: [
      { task: "Budget Planning", hours: 5, status: "Completed" },
      { task: "Audit", hours: 6, status: "Pending" }
    ]
  },
  {
    name: "Neha",
    department: "Marketing",
    salary: 48000,
    timers: [
      { task: "Campaign", hours: 7, status: "Completed" },
      { task: "SEO", hours: 3, status: "Completed" }
    ]
  }
])