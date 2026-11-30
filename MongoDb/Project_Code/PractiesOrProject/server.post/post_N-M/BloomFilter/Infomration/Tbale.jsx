| Bloom result | Actual MongoDB | Meaning                                        |
| ------------ | -------------- | ---------------------------------------------- |
| `false`      | Does NOT exist | ✅ Definitely absent                            |
| `false`      | Exists         | ❌ False negative → implementation/data problem |
| `true`       | Exists         | ✅ Correct positive                             |
| `true`       | Does NOT exist | ⚠️ False positive                              |
