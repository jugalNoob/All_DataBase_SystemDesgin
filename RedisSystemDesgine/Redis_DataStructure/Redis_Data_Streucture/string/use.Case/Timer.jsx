| Use case              | Command        |
| --------------------- | -------------- |
| Login session         | SETEX          |
| OTP system            | SETEX / EXPIRE |
| Password reset link   | EXPIRE         |
| API rate limit window | EXPIRE         |
