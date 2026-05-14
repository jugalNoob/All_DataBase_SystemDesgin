Request 1 → DB → Cache set → Response

Request 2 → Cache → Response

Request 3 → Cache (old) → Response ⚡
            → Background DB call
            → Cache updated

Request 4 → Cache (new) → Response
