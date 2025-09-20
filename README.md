# FTS-NoteKeeper

## Note Keeper Task for Foothill Technology Solution Internship

## Note Keeper API Documentation

### Base URL: http://localhost:3000

| Method | path | body | query | Description
|--------|------|-------|-------|--------|
|GET|/api/notes| no body| ?page=1&limit=5&query=searchText| Fetch notes
|POST|/api/notes| {"title":"value","content":"value"}| no query| Create new Note
|PUT| /api/notes/:id| {"title":"value","content":"value"}| no query| Update Note By ID
|DELETE|/api/notes/:id| no body | no query | Delete note by ID