🔥 ASCII SYSTEM DESIGN
        ┌──────────┐
        │  Users   │
        └────┬─────┘
             │
   ┌─────────┼──────────────┐
   ↓         ↓              ↓
┌────────┐ ┌────────┐ ┌────────┐
│ Posts  │ │ Follows│ │ Likes  │
└────┬───┘ └────────┘ └────┬───┘
     ↓                      ↓
 ┌──────────┐          ┌──────────┐
 │ Comments │          │  Users   │
 └──────────┘          └──────────┘

🧠 WHY THIS DESIGN WORKS
✅ No huge documents
Followers can be millions
Arrays would break (16MB limit)
✅ Avoids N+1 problem
Use aggregation or bulk fetch
✅ Fast reads
Counts stored in main document
✅ Scales to millions
Each relation = separate document
⚡ REAL INSTAGRAM FEED QUERY