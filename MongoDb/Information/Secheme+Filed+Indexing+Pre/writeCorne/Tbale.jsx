| Scenario                         | Write Concern                        |
| -------------------------------- | ------------------------------------ |
| Development / local machine      | `w:1`                                |
| Normal applications              | `w:1` or `w:"majority"`              |
| Banking, payments, critical data | `w:"majority", j:true`               |
| Replica Set environments         | Write Concern becomes very important |
