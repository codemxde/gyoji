# Client APIs (for now...)

## global

> ` / ` &rarr; landing page
> <br />
> <br />
> ` /auth ` &rarr; authentication page where users can either login or register

## user dashboard
> `/@:username/dashboard/:project/:category/tasks/all ` &rarr; user dashboard with customized display
> <br />
> <br />
> `/@:username/dashboard/:project/:category/tasks/new` &rarr; create a new task window / tab / modal
> <br />
> <br />
> `/@:username/dashboard/:project/:category/tasks/edit` &rarr; edit a task 
> <br />
> <br />
> `/@:username/dashboard/:project/categories/new` &rarr; add a new category for current project
> <br />
> <br />
> `/@:username/dashboard/projects/new` &rarr; configure a new project

## user settings
> `/:@username/settings` &rarr; settings page where user can customize details
> <br />
> <br />
> `/:@username/settings/account` &rarr; view or edit current account configurations
> <br />
> <br />
> `/:@username/settings/account/change-password` &rarr; change to a new password
> <br />
> <br />
> `/:@username/settings/projects` &rarr; view all projects to configure
> <br />
> <br />
> `/:@username/settings/projects/:project` &rarr; configure selected project

## view-only publicly shared
> `/@:username/view` -> a shareable view only public URL, providing real time access to users dashboard

<br /><br />

## Kindly Note 🗒️
&rarr; All APIs are currently non-functional
<br />
&rarr; This document serves purely as a schema which will be implemented