# Server APIs (for now...)

## onboarding
> **POST** `/user/register` &rarr; sign up a new user
> <br />
> <br />
> **POST** `/user/login` &rarr; login a user into `gyoji`

## project
>  **GET** `/user/project/all` &rarr; fetch all projects
> <br />
> <br />
> **POST** `/user/project/new` &rarr; create a new project
> <br />
> <br />
> **PATCH** `/user/project/update` &rarr; update project configurations (visibility)
> <br />
> <br />
> **DELETE** `/user/project/delete` &rarr; delete an existing project

## category
>  **GET** `/user/category/all` &rarr; fetch all categories for a partiuclar project
> <br />
> <br />
> **POST** `/user/category/new` &rarr; create a new category for the mapped project
> <br />
> <br />
> **DELETE** `/user/category/delete` &rarr; delete an existing category for the mapped project

## task
>  **GET** `/user/task/all` &rarr; fetches all tasks for a particular project
> <br />
> <br />
> **POST** `/user/task/new` &rarr; creates a new task for the mapped category and project
> <br />
> <br />
> **PATCH** `/user/task/update` &rarr; update an existing task for the mapped category and project
> <br />
> <br />
> **DELETE** `/user/task/delete` &rarr; delete an existing task for the mapped category and project

<br /><br />

## Kindly Note 🗒️
&rarr; All APIs are currently non-functional
<br />
&rarr; This document serves purely as a schema which will be implemented 