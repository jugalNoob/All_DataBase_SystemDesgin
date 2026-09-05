# 30. Total Salary

```sql
SELECT SUM(salary)
FROM users;
```

---

# 31. Highest Salary

```sql
SELECT *
FROM users
ORDER BY salary DESC
LIMIT 1;
```

---

# 32. Lowest Salary

```sql
SELECT *
FROM users
ORDER BY salary ASC
LIMIT 1;
```

---

# 33. Multiple Conditions

```sql
SELECT *
FROM users
WHERE country = 'India'
  AND status = 'Active'
  AND age > 20;
```

---

# 34. GROUP BY

```sql
SELECT country, COUNT(*)
FROM users
GROUP BY country;
```

---

# 35. HAVING

```sql
SELECT country, COUNT(*)
FROM users
GROUP BY country
HAVING COUNT(*) > 2;
```

---

# 36. Find Duplicate Names

```sql
SELECT name, COUNT(*)
FROM users
GROUP BY name
HAVING COUNT(*) > 1;
```

---

# 37. EXISTS

```sql
SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);
```

---

# 38. ANY

```sql
SELECT *
FROM users
WHERE age > ANY (
    SELECT age
    FROM users
    WHERE country = 'India'
);
```

---

# 39. ALL

```sql
SELECT *
FROM users
WHERE age > ALL (
    SELECT age
    FROM users
    WHERE country = 'India'
);
```

---

# 40. CASE

```sql
SELECT
    name,
    age,
    CASE
        WHEN age >= 18 THEN 'Adult'
        ELSE 'Minor'
    END AS category
FROM users;
```
