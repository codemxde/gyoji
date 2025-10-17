# Database Schema

## users 🧑🏻

- **id** (primary key, unique)
<br /> <br />
- **email** (unique)
<br /> <br />
- **username** (unique)
<br /> <br />
- **password** 
<br /> <br />
- **firstname** 
<br /> <br />
- **lastname** 
<br /> <br />
- **created_at** 


## projects 💼

- **id** (primary key, unique)
<br /> <br />
- **user_id** (foreign key to **users.id**)
<br /> <br />
- **private** (boolean)
<br /> <br />
- **name** (unique per user)
<br /> <br />
- **created_at**


## categories 🔖

- **id** (primary key, unique)
<br /> <br />
- **project_id** (foreign key to **projects.id**)
<br /> <br />
- **name** (unique per project)


## tasks 📝

- **id** (primary key, unique)
<br /> <br />
- **project_id** (foreign key to **projects.id**)
<br /> <br />
- **category_id** (foreign key to categories.id)
<br /> <br />
- **description**
<br /> <br />
- **status** ("todo" | "inProgress" | "completed")


<br /><br />

## Kindly Note 🗒️
&rarr; An actual database has not yet been setup
<br />
&rarr; This document serves purely as a schema which will be implemented 