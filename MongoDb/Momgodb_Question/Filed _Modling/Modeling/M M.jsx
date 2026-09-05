M:M

Usually two main collections plus a relationship collection:

students          enrollments          courses
---------         -----------          --------
studentId  ──── M enrollment M ────    courseId

Example:

Student A ──┬── Course 1
            └── Course 2

Student B ──┬── Course 1
            └── Course 3

But even here, you're normally talking about collections, not separate databases.