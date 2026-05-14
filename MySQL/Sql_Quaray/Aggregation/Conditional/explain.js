🔥 (3) Conditional Aggregation

👉 Aggregation with conditions

SELECT 
  SUM(CASE WHEN status = 'success'
     THEN amount ELSE 0 END) AS success_total

FROM orders;


✔ Used in dashboards, analytics