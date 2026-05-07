# Генерация списка задач

* License: [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)

Асинхронная генерация задач на основе схемы

## Table of Contents

* [Servers](#servers)
  * [production](#production-server)
* [Operations](#operations)
  * [SEND taskgeneration](#send-taskgeneration-operation)

## Servers

### `production` Server

* URL: `amqp://rabbitmq-server:5672/`
* Protocol: `amqp`

Сервер RabbitMQ


## Operations

### SEND `taskgeneration` Operation

* Operation ID: `sendtaskgeneration`

#### Message `generatetasks`

##### Payload

| Name | Type | Description | Value | Constraints | Notes |
|---|---|---|---|---|---|
| (root) | object | Данные, необходимые для запуска генерации | - | - | **additional properties are allowed** |
| userid | integer | Айди сотрудника, запустившего генерацию | - | - | **required** |
| email | string | Email сотрудника, запустившего генерацию | - | format (`email`) | - |
| projectid | integer | Айди проекта, к которому генерируются задачи | - | - | **required** |
| schemeid | integer | Aйди схемы, по которой генерируются задачи | - | - | **required** |

> Example of payload

```json
{
  "userid": 0,
  "email": "user@example.com",
  "projectid": 0,
  "schemeid": 0
}
```


