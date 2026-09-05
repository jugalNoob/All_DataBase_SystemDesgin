SELECT
    id,
    name,
    price,
    LEAD(price, 1, 0) OVER (ORDER BY id) AS next_price
FROM public.users;


