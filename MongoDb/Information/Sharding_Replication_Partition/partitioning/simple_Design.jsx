                Application
                     │
                     │
      SELECT * FROM users WHERE id = 1500
                     │
                     ▼
          Logical Table: users
     (Looks like one table to the application)
                     │
         ┌───────────┼───────────┐
         │           │           │
         ▼           ▼           ▼
   users_p1     users_p2     users_p3
 (ID 1-1000) (ID 1001-2000) (ID 2001-3000)
         │           │           │
         └───────────┼───────────┘
                     │
             Same Database Server///this same like kafka pratition 