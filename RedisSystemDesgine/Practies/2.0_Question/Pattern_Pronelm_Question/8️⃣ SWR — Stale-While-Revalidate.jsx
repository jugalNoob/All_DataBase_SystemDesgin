| Question                            | Answer                                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **What is SWR?**                    | SWR returns cached data immediately, even if it is stale, while refreshing the data in the background.   |
| **Main advantage?**                 | Low user-facing latency.                                                                                 |
| **What happens in the background?** | Application fetches fresh data and updates Redis.                                                        |
| **When is it useful?**              | Data that can tolerate being slightly stale, such as feeds, product lists, analytics, and configuration. |


Client
  │
  ▼
Stale Redis Data
  │
  ├────────► Return immediately
  │
  └────────► Background refresh
                    │
                    ▼
                   DB
                    │
                    ▼
                  Redis


                  