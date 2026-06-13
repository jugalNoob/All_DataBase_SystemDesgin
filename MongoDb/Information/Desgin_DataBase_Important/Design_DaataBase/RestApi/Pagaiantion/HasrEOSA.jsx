   // 🔹 Base URL for HATEOAS

    const baseUrl = `${req.protocol}

    ://${req.get("host")}${req.path}`;

    // 🔹 HATEOAS Links (without totalPages)

    const links = {


      self: `${baseUrl}?page=${page}&limit=${limit}`,

      first: `${baseUrl}?page=1&limit=${limit}`,

      next: hasMore ? `${baseUrl}?page=${page + 1}
      &limit=${limit}` : null,

      prev: page > 1 ? `${baseUrl}?page=${page - 1}
      
      &limit=${limit}` : null

    };

    res.json({

      page,
      limit,
      count: users.length,
      hasMore,
      links,
      data: users

    });
