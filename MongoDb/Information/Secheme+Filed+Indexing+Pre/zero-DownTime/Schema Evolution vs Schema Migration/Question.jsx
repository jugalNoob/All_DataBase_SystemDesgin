Schema Evolution answers: "Can my application
 support old and new schemas at the same time?"


Schema Migration answers: "How do I convert
old data to the new schema?"


| Schema Evolution                      | Schema Migration                            |
| ------------------------------------- | ------------------------------------------- |
| Application capability                | Data update process                         |
| Supports multiple schema versions     | Converts old data to the new schema         |
| Happens in application design         | Happens through scripts or database changes |
| Allows old and new documents together | Makes all documents consistent              |
| Continuous capability                 | Usually a one-time or scheduled operation   |


emory Trick

Imagine a child buying larger clothes as they grow.

Evolution = The child grows and can wear new clothes over time. (The system adapts.)
Migration = Moving clothes from the old wardrobe to the new wardrobe. (The data is updated.)

So remember:

Schema Evolution = "My application can understand old and new data."
Schema Migration = "I update old data so everything follows the new schema."