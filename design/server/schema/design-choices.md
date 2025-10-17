# Extra Foreign Key in Tasks Table

- so the tasks table would have been just fine with category_id as a foreign key

- however, the design choice to add a project_id as another foreign key is strategic

- Post authentication, the api call to server goes to fetch all the projects and "all the tasks" <br />
  of that user for that project

- To fetch all the tasks for a project which just a category_id would have resulted in <br />
a `JOIN` operation as the tasks do not directly have the associated project's id

- Without project_id:
 <br />`JOIN categories c ON t.category_id = c.id WHERE c.project_id = $1`

- With project_id:
 <br /> ` WHERE t.project_id = $1`

## How did I come to the conclusion ? (Honest Answer)

- While designing the schema, I had the question do I really need the 'project_id' in the table
  as well ?

- I described the two scenarios to GPT 5 (Thinking), and it pointed out that I would indeed benefit <br />
  from having an additional project_id foreign key

- So, even though GPT has not itself designed the schema, it has helped take some design choices <br />
  that I would have otherwise asked a mentor

- As this is a solo project, I do not have any guidance, and I do not want to be delusional and mislead <br />
  anyone