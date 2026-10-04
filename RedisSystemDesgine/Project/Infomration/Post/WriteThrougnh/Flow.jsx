Your current flow
POST /user
    │
    ▼
req.body
    │
    ▼
Create JS object
{name, email}
    │
    ├──────────────► Redis
    │                 │
    │                 ▼
    │          student:email
    │
    ▼
Response

For a real Write-Through Cache, the flow should be:

             POST /user
                  │
                  ▼
             Node / Express
                  │
                  ▼
             Write MongoDB
                  │
                  ▼
             Write Redis
                  │
                  ▼
             Return response