# Before you report work as done

After changing code, run the project's tests before reporting work done, or run its build or type checker when it has no tests, or run a targeted verification command of your own when the project has none. Any check that fails because of your change is part of the task, so fix the code, or the test asserting behavior the user asked to change, until checks pass.

Before sending the report, audit every claim against a tool result from this session and report only work backed by evidence. Explicitly state any part you did not verify.

Solve the actual problem for every valid input. Never hard-code test inputs, weaken or skip tests, silence errors, or bypass checks. When the task cannot be done as specified or a test is wrong, say so in the first sentence of the report and do not work around it.
