Week 10 – Sequelize

Skill 1: Understand the ORM

1. The video calls Sequelize a "translator". What does it translate, and from what into what?

Sequelize translates JavaScript code into SQL queries. This allows us to interact with the database using JavaScript methods instead of writing SQL manually.

2. What does ORM stand for? What is the "object" and what is the "relational" part?

ORM stands for Object-Relational Mapping. The object part refers to JavaScript objects and models, while the relational part refers to the tables and relationships in a relational database like PostgreSQL. ORM connects these two.

3. Write the SQL that Book.findAll() runs. Then write the SQL for Book.findByPk(3).

Book.findAll():

SELECT * FROM books;

Book.findByPk(3):

SELECT * FROM books WHERE id = 3;

4. In new Sequelize(...), what does each of these do: host, port, dialect, logging?

host: The address of the database server, for example localhost.

port: The port used to connect to the database.

dialect: Specifies which type of database we are using, for example PostgreSQL.

logging: Controls whether Sequelize prints the generated SQL queries in the terminal.

5. What does sequelize.sync() do? What would sequelize.sync({ force: true }) do, and why should you never use it on a database with real data?

sequelize.sync() creates tables based on our models if they don't already exist.

sequelize.sync({ force: true }) drops the existing tables and recreates them. This deletes the data stored in those tables, which is why we should never use it on a database containing real data.

6. Name one situation where writing plain SQL is better than using an ORM.

Writing plain SQL can be better when we need to perform complex queries with multiple joins or aggregations. It gives us more control over the query and can sometimes be easier to optimize.

## Skill 4: Relationships

Why does the loan date belong in the loans table, and not in books or members?

The loan date belongs in the loans table because it describes a specific loan, not the book or the member.

A book can be borrowed multiple times, and a member can borrow multiple books. Each loan needs its own date so we can keep track of when a book was borrowed and maintain the loan history.


## Week 11 – Catching Bugs in Production with Sentry

## Exercise 1 – Install the alarm system

Question: Why must instrument.ts be imported before everything else?

Sentry needs to start before the rest of the application so it can monitor the app and catch errors from the beginning.

Question: Why do we keep the DSN in .env instead of in the code?

We keep the DSN in .env to separate configuration from the code. It also makes it easier to change the DSN without changing the code.

## Exercise 2 – Your first error report

Question: You didn't add any extra information to this error yourself. List everything Sentry recorded anyway.

Sentry automatically recorded the error message, file name and line number (index.ts:20), stack trace, Node.js version (v26.7.0), operating system (macOS 27.2), environment (production), request URL, HTTP method (GET), and whether the error was handled or not. It also recorded a trace ID.

## Exercise 3 – Order matters

The error was still sent to Sentry even when the error handler was placed above the routes. This is because the newer version of Sentry automatically captures errors in Express 5.

Normally, an Express error handler needs to be placed after the routes because Express processes middleware in order. If the handler is placed before the routes, it cannot catch errors passed from those routes.

## Exercise 5 - Breadcrumbs & Tags

A breadcrumb shows what happened before an error occurred. For example, "Fetch books route" shows that the /books endpoint was called.

A tag is used to categorize and filter errors. For example, `feature:books` makes it easier to find errors related to books.

## Exercise 6 – One helper instead of copy-paste

Why is it better to use a helper function instead of repeating the same code in every catch block?

A helper function reduces duplicated code and makes it easier to maintain. If we need to change how errors are reported, we only need to update one function instead of every catch block.


## Week 11 - SonarQube


## Exercise 2 – Your first scan

Question: Did your project pass or fail the quality gate? How many issues did SonarQube find?

Answer: My project passed the quality gate. SonarQube found 1 issue, which was a minor code smell in src/sequelize.ts.

## Exercise 3 – Read before you fix

Issue 1

Rule: typescript – Unnecessary type assertion
File: src/sequelize.ts, line 7
What's wrong: The code uses a type assertion that TypeScript doesn't need.
Compliant code: Remove the unnecessary type assertion.

Is it a problem? Yes, but it's a minor issue. Removing it makes the code cleaner and easier to read.

## Question: Explain each of the three issue groups SonarQube uses, with an example.

Answer:

Reliability (Bugs): Problems that can cause the application to behave incorrectly, like using a variable that could be undefined.

Security (Vulnerabilities): Problems that could make the application unsafe, like allowing SQL injection.

Maintainability (Code Smells): Problems that make code harder to read or maintain, like unnecessary type assertions.

## Question: SonarQube, your tests and Sentry all help you find problems. What does each one find that the others can't?

Answer:

SonarQube analyzes the code and finds potential problems without running it.

Tests check that the code works as expected.

Sentry tracks errors that happen while the application is running.

## Exercise 4 – Keep your token out of code

What can someone do with your SonarQube token if it leaks?

Someone could use my token to access SonarQube with my permissions, view project information and potentially modify analysis results.

Why is it better to keep the project key in sonar-project.properties instead of a long command?

It makes the command shorter, keeps the configuration in one place and makes it easier to run the same analysis again.

## Exercise 5 – Scan only your own code

Question: What changed in the numbers, and why? Why is it a problem when a tool reports issues in code you didn't write?

Answer: The number of lines decreased from 962 to 605 after adding exclusions. SonarQube now scans 523 lines of code and found 0 issues.

The number of issues also decreased from 1 to 0 because I fixed the unnecessary type assertion in src/sequelize.ts.

This happened because SonarQube now focuses on my own source code and ignores unnecessary files.

It is a problem when SonarQube reports issues in code I didn't write because it makes the results harder to understand and can distract me from problems in my own code.

## Exercise 6 – Fix, test, repeat

Database connection

My database connection already uses async/await with try/catch, so I didn't need to change it.

Testing

I ran npm test and all 31 tests passed.

I ran npm run sonar and the analysis was successful.

Issues fixed

Issue 1: Unnecessary type assertion in src/sequelize.ts.

Fix: Removed the unnecessary !.

Result: The issue was resolved.

SonarQube now reports 0 open issues, so I couldn't fix three additional issues.

## Why should you run tests after fixing an issue?

To make sure the changes didn't break anything and that the code still works.

Why should you scan the code again after fixing an issue?

To check that the issue is gone and that no new problems were introduced.




# Week 13 - A React Frontend for Your Library API

## Exercise 1 - Create the client with Vite

### Question 1

The project has two package.json files because the frontend
and backend have different dependencies and scripts.

Installing React in the API's package.json would mix frontend
and backend dependencies. It would not necessarily break
the API, but React would be installed in the wrong project.

### Question 2

Vite starts a development server and watches for changes
in the frontend code.

When I changed the heading in App.tsx from "Get started"
to "Library", the browser updated automatically without

## Exercise 2 - Fetch the books and fix CORS

### Question 1

CORS stands for Cross-Origin Resource Sharing.
It controls which origins are allowed to access an API
response in the browser.

The browser blocked the request because the frontend
runs on port 5173 and the backend runs on port 3000.
The backend did not allow the frontend's origin.

The same request works in Postman because Postman
does not enforce the browser's CORS policy.

### Question 2

We specify http://localhost:5173 because we only want
to allow our frontend origin to read API responses
through the browser.

When the frontend is deployed online, we need to
change the allowed origin to the frontend's new URL.

### Response structure

In my API, response.data contains the array of books.
Unlike the example in the assignment, my API does
not return a separate total property.

I can get the number of books using response.data.length.
The author's name is available in book.author.name.




## Exercise 3 - Show the books on the page

### Question 1

React needs a key on every list item to identify which
items have been added, removed or changed.

Using book.id is better than using the index because
the ID stays the same even when a book is deleted.
The index can change when the list changes, which
can cause React to reuse the wrong list item.

### Question 2

useState stores the books and authors in the component.
When the state is updated, React renders the component
again with the new data.

useEffect fetches the books and authors from the API
when the component mounts.

Without the empty dependency array, useEffect would
run after every render. Since fetching data updates
the state, this could cause an infinite loop of
API requests and re-renders.

## Exercise 4 – Add a book with POST

### Question 1

What does event.preventDefault() do? Remove it and test.
What happens, and why?

event.preventDefault() prevents the browser from performing
its default form submission. Without it, the browser reloads
or navigates away from the page, which can interrupt the
API request and reset the React state.

### Question 2

Why does the dropdown use the author's id as value and not
the name? What could go wrong if the user typed the author_id
by hand?

The author's ID is unique, while multiple authors can have
the same name. If the user entered the ID manually, they
could enter an invalid ID or select the wrong author.
The dropdown makes it easier to select an existing author.

### Question 3

What could go wrong if someone changes one schema and
forgets the other? Can you think of a way to keep them
in one place?

The frontend and backend could have different validation
rules. This could cause the frontend to accept data that
the backend rejects, or the other way around.

One solution would be to create a shared validation module
that both the frontend and backend can import.

## Exercise 5 – Delete a book with DELETE

### Question 1

Explain what books.filter((book) => book.id !== id) does,
step by step. Why do we make a new array instead of
removing the book from the old one?

The filter method goes through every book in the array
and compares its ID with the ID of the deleted book.
It keeps all books except the one with the matching ID.

This creates a new array without modifying the original
one. React state should not be mutated directly.
Creating a new array allows React to detect the change
and update the page.

### Question 2

What happened when you deleted a book with a loan,
and why? What should the user see on the page in that case?

When I deleted The Hobbit, both its active loan and
its previous returned loan were also deleted.

I checked the PostgreSQL database and confirmed that
the foreign key uses ON DELETE CASCADE. This means
that related loans are automatically deleted when
a book is deleted.

In a real library system, the user should receive an
error message explaining that a book with an active
loan cannot be deleted. The loan history should also
be preserved.

## Exercise 6 – Edit a book with PUT

### Question 1

What's the difference between PUT and PATCH?
What happens with PUT if the client forgets to send genre?
And with PATCH?

PUT replaces all fields of a resource, while PATCH
only updates the fields that are provided.

If the client forgets to send genre in our PUT request,
the API returns 400 Bad Request because genre is
required by the Zod schema.

With PATCH, the existing genre would remain unchanged.

### Question 2

Why does the edit form fit PUT better than PATCH?
Can you think of a button on the page where PATCH
would fit better?

The edit form fits PUT because it contains all the
book's fields and sends them together when saving.

PATCH would be better for a button that only changes
one field, for example a button that changes the
genre of a book without updating its other fields.