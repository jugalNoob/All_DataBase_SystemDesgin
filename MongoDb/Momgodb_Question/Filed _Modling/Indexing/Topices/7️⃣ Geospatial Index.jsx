7️⃣ Geospatial Index

Types:

2d → for flat geometry

2dsphere → for Earth-like spherical geometry

Syntax:

db.places.createIndex({ location: "2dsphere" })


Use case: Queries like near, within, geoWithin.