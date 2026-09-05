| Concept             | Question it answers                                            |
| ------------------- | -------------------------------------------------------------- |
| **Embedding**       | Should related data be inside this document?                   |
| **Referencing**     | Should related data be in another document?                    |
| **Normalization**   | How can I reduce unnecessary duplicate data?                   |
| **Denormalization** | Should I intentionally duplicate data for faster/easier reads? |


Embedding ↔ Referencing
        = Storage design

Normalization ↔ Denormalization
        = Data organization/design

        But ⚠️ not always

You can have:

Embedding + Denormalization

Very common.

And:

Referencing + Normalization

Very common.

But embedding ≠ denormalization and referencing ≠ normalization.