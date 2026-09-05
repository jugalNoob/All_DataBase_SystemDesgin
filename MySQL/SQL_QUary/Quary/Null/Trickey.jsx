Senior Interview Question

What does this return?

SELECT
CASE
    WHEN NULL = NULL THEN 'YES'
    ELSE 'NO'
END;

Evaluation:

NULL = NULL → UNKNOWN

Condition is not TRUE.

Result:

NO
Rule to Remember
= NULL          ❌ Wrong
!= NULL         ❌ Wrong
<> NULL         ❌ Wrong

IS NULL         ✅ Correct
IS NOT NULL     ✅ Correct

If you remember only one thing about SQL NULLs, remember: