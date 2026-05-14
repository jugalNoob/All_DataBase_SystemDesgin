// import { RegisterGet } from "../../model/student.js";
import { buildStudentQuery } from "./BuilderQuary/quaray.js";
import {mongoBreaker } from '../../CircuitBreake/MongoDb_Rety/Hard_Breaker.js'

import { RegisterGet  } from "../../model/student.js";

// ============================
export const getOffset = async (req, res) => {
  try {
    const query = buildStudentQuery(req.query);   // your filter query

    let limit = Math.max(1, parseInt(req.query.limit) || 10);
    let page  = Math.max(1, parseInt(req.query.page)  || 1);

    const skip = (page - 1) * limit;

    console.log("🔍 Request:", { page, limit, skip, query }); // ← very useful for debugging

    // 🔥 MUST pass object matching mongoQuery signature
    const result = await mongoBreaker.fire({ query, skip, limit });

    // Fallback from circuit breaker
    if (!Array.isArray(result)) {
      return res.status(503).json(result);
    }


    console.log("IDS:", result.map(u => u._id));

const total = await RegisterGet.countDocuments({});
console.log("TOTAL:", total);

    let users = [...result];           // clone to avoid mutation issues
    let hasMore = false;

    if (users.length > limit) {
      hasMore = true;
      users.pop();                     // remove the extra +1 record
    }

    res.status(200).json({
      success: true,
      page,
      limit,
      hasMore,
      count: users.length,
      data: users,
    });

  } catch (error) {
    console.error("❌ getOffset error:", error);
    res.status(500).json({ 
      success: false, 
      error: "Internal server error" 
    });
  }
};