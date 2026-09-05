| TCL  | Transactions | BEGIN, COMMIT, ROLLBACK |

| Command             | Easy meaning            |
| ------------------- | ----------------------- |
| `BEGIN`             | Start work              |
| `COMMIT`            | Save work permanently   |
| `ROLLBACK`          | Cancel all work         |
| `SAVEPOINT`         | Create a checkpoint     |
| `ROLLBACK TO`       | Go back to a checkpoint |
| `RELEASE SAVEPOINT` | Delete the checkpoint   |



| Command                          | Meaning                  | Purpose                                                   |
| -------------------------------- | ------------------------ | --------------------------------------------------------- |
| `BEGIN` (or `START TRANSACTION`) | Start a transaction      | Begins a new transaction                                  |
| `COMMIT`                         | Save changes permanently | Makes all changes permanent                               |
| `ROLLBACK`                       | Undo changes             | Restores the database to its state before the transaction |
| `SAVEPOINT`                      | Create a checkpoint      | Lets you roll back to a specific point                    |
| `RELEASE SAVEPOINT`              | Remove a savepoint       | Deletes a savepoint                                       |
| `ROLLBACK TO SAVEPOINT`          | Undo to a savepoint      | Rolls back only part of the transaction                   |
