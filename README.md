# Movie Project

This shows some basic functionality using Nestjs to create a RESTful API and reading from a SQLlite database

## Installation
This application was built on Node v20.19.5

Requires:
- [node]<https://nodejs.org/en>
- [nestjs]<https://docs.nestjs.com/>

## Setup
- Execute the following command
```
 npm i
```
- Create a .env file with the following:
```
RATINGS_DB=.db/ratings.db
MOVIES_DB=.db/movies.db
```

## Launching
- To run the API run the following command:
```
npm run start
```

## Routes

- List of Movies - GET /api/movies 
  - It has pagination query params page (index of collection), per_page(how many with a limit of 50)
  - It has a year query param to filter by year
  - It has a genre query param to filter by genre (i.e. Drama)
- Get a Single Movie - GET /api/movies/{id or title of the movie}
- If there are errors in the query params or path params, the system attempts to take an optimistic approach to dealing with these errors and in most cases they are ignored


## Author
Michael Rivera