# Хранение данных

## Определение технологий

| Шаг | Проект | Схема проекта | Задача | Сотрудник | Статистика проекта |
|---|---|---|---|---|---|
| Объём данных | 1 ГБ - 1 ТБ | 1 ТБ - 1 ПБ | 1 ГБ - 1 ТБ | 1 ГБ - 1 ТБ | 1 ГБ - 1 ТБ |
| Паттерны записи и чтения | OLTP | OLTP | OLTP | OLTP | OLAP |
| Требования к консистентности | Strong Consistency | Eventual Consistency | Strong Consistency | Strong Consistency | Eventual Consistency |
| Требования к доступности (отказоустойчивость) | 99.9% | 99.9% | 99.9% | 99.9% | 99.9% |
| Требования к мутабельности схемы | Гибкая/динамическая схема | Гибкая/динамическая схема | Гибкая/динамическая схема | Жёсткая схема | Гибкая/динамическая схема |
| Требования к транзакциям (Нужны ли транзакции между несколькими объектами?) | Да, но не критично | Да, но не критично | Да, критично (Блокирующие задачи) | Да, но не критично | Нет, можно жить без |
| Требования к поиску и запросам | Фильтрация и поиск | Простой поиск по ключу | Агрегация и группировка | Агрегация и группировка | Сложные связи |
| Итоговое решение | Реляционная СУБД | Object Storage | Реляционная СУБД (в случае большого роста количества хранимых задач — Wide-Column Store) | Реляционная СУБД | Data Lake |

## База данных

```mermaid
erDiagram
    %% ENUMS 
    %% project_role: meneger, member
    %% project_status: active, archived, on_hold
    %% user_status: online, retire, on_vacation
    %% task_status: todo, in_progress, done
    %% task_priority: low, medium, high, critical

    Открытый_проект ||--o{ Открытая_задача : содержит
    Открытый_проект ||--o{ Сотрудник_проекта : имеет_сотрудника
    Открытый_проект ||--o{ Графическая_схема_проекта : имеет_схему
    Открытый_проект ||--o{ Статистика_проекта : имеет_статистику
    Открытый_проект ||--o{ Закрытая_задача : может_перейти_в_закрытую

    Закрытый_проект ||--o{ Закрытая_задача : содержит
    Закрытый_проект ||--o{ Сотрудник_проекта : имеет_сотрудника
    Закрытый_проект ||--o{ Графическая_схема_проекта : имеет_схему
    Закрытый_проект ||--o{ Статистика_проекта : имеет_статистику

    Сотрудник ||--o{ Сотрудник_проекта : участвует_в
    Сотрудник ||--o{ Токен_сотрудника : имеет
    Сотрудник ||--o{ Распределение_по_исполнителям : назначен_на
    Сотрудник ||--o{ Закрытая_задача : исполнитель
    Сотрудник ||--o{ Открытая_задача : исполнитель
    Сотрудник ||--o{ История_задачи : изменил

    Должность ||--o{ Сотрудник_проекта : имеет_должность

    Статистика_проекта ||--o{ Распределение_по_исполнителям : содержит_распределение

    Открытая_задача ||--o{ Направление_задачи : имеет_направление
    Открытая_задача ||--o{ Метка_задачи : имеет_метку
    Открытая_задача ||--o{ История_задачи : имеет_историю
    Открытая_задача ||--o{ Блокирующая_задача : блокируется_задачей
    Открытая_задача ||--o{ Блокирующая_задача : блокирует_задачу

    Закрытая_задача ||--o{ Направление_задачи : имеет_направление
    Закрытая_задача ||--o{ Метка_задачи : имеет_метку
    Закрытая_задача ||--o{ История_задачи : имеет_историю
    Закрытая_задача ||--o{ Блокирующая_задача : блокируется_задачей
    Закрытая_задача ||--o{ Блокирующая_задача : блокирует_задачу

    Направление ||--o{ Направление_задачи : содержит_направление
    Метка ||--o{ Метка_задачи : содержит_метку


    Открытый_проект {
        SERIAL project_id PK
        VARCHAR title
        TEXT description
        TIMESTAMP created_date
        TIMESTAMP updated_at
        project_status status
    }

    Закрытый_проект {
        INTEGER project_id PK
        VARCHAR title
        TEXT description
        TIMESTAMP created_date
        TIMESTAMP archived_date
        project_status status
    }
    Статистика_проекта {
        SERIAL stat_id PK
        INTEGER project_id FK
        INTEGER number_of_tasks
        INTEGER number_of_overdue_tasks
        INTEGER number_of_closed_tasks
        TIMESTAMP created_date
        INTEGER todo_task_percent
        INTEGER in_progress_task_percent
        INTEGER done_task_percent
        project_status status
    }

    Распределение_по_исполнителям {
        SERIAL id PK
        INTEGER stat_id FK
        INTEGER user_id FK
        INTEGER percent
    }

    Сотрудник_проекта {
        SERIAL id PK
        INTEGER user_id FK
        INTEGER project_id FK
        project_role role
        INTEGER position_id FK
    }

    Сотрудник {
        SERIAL user_id PK
        VARCHAR name
        VARCHAR surname
        VARCHAR email UK
        VARCHAR phone UK
        user_status status
        VARCHAR avatar_url
        BOOLEAN is_active
        TIMESTAMP created_at
    }

    Токен_сотрудника {
        SERIAL id PK
        INTEGER user_id FK
        VARCHAR token
        TIMESTAMP expired_at
    }

    Должность {
        SERIAL position_id PK
        VARCHAR position_title UK
    }

    Открытая_задача {
        SERIAL task_id PK
        VARCHAR title
        INTEGER project_id FK
        TEXT description
        task_priority priority
        task_status status
        INTEGER sp
        INTEGER user_id FK
        TIMESTAMP created_date
        TIMESTAMP deadline
        TIMESTAMP change_date
    }

    Закрытая_задача {
        INTEGER task_id PK
        VARCHAR title
        INTEGER project_id FK
        TEXT description
        task_priority priority
        task_status status
        INTEGER sp
        INTEGER user_id FK
        TIMESTAMP created_date
        TIMESTAMP deadline
        TIMESTAMP change_date
        TIMESTAMP closed_at
    }

    Блокирующая_задача {
        SERIAL id PK
        INTEGER task_id FK "задача, которую блокируют"
        INTEGER block_task_id FK "задача-блокировщик"
        task_status block_task_status
    }

    Направление_задачи {
        SERIAL id PK
        INTEGER direction_id FK
        INTEGER task_id FK
    }

    Направление {
        SERIAL direction_id PK
        TEXT direction_title UK
    }

    Метка_задачи {
        SERIAL id PK
        INTEGER task_id FK
        INTEGER label_id FK
    }

    Метка {
        SERIAL label_id PK
        TEXT label_title UK
    }

    Графическая_схема_проекта {
        SERIAL scheme_id PK
        INTEGER project_id FK
        INTEGER version
        VARCHAR file_path
        TIMESTAMP updated_at
    }

    История_задачи {
        SERIAL id PK
        INTEGER task_id FK
        TEXT change_log
        TEXT description
        task_status status
        INTEGER user_id FK
        TIMESTAMP deadline
        TIMESTAMP changed_at
    }
