
    console.timeEnd("users_query");

    // 🔹 Detect if more pages exist
    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop(); // remove extra
    }

    // 🔹 Base URL for HATEOAS
    const baseUrl = `${req.protocol}://${req.get("host")}${req.path}`;


    
HATEOAS// 🔹 HATEOAS Links (without totalPages)
    const links = {
      self: `${baseUrl}?page=${page}&limit=${limit}`,
      first: `${baseUrl}?page=1&limit=${limit}`,
      next: hasMore ? `${baseUrl}?page=${page + 1}&limit=${limit}` : null,
      prev: page > 1 ? `${baseUrl}?page=${page - 1}&limit=${limit}` : null
    };
