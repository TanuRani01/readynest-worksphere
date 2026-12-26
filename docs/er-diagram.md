```mermaid
erDiagram

    ROLES ||--o{ USERS : has
    TEAMS ||--o{ USERS : includes
    TEAMS ||--o{ PROJECTS : works_on
    PROJECTS ||--o{ TASKS : contains
    USERS ||--o{ TASKS : assigned

    ROLES {
        int id PK
        string name
    }
    USERS {
        int id PK
        string name
        string email
        int role_id FK
        int team_id FK
    }
    TEAMS {
        int id PK
        string name
    }
    PROJECTS {
        int id PK
        string name
        int team_id FK
    }
    TASKS {
        int id PK
        string title
        string status
        int project_id FK
        int user_id FK
    }
```
