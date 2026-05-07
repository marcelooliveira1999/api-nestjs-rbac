## RBAC Authorization API

API simples desenvolvida com NestJS para demonstração de um sistema de autorização baseado em RBAC (_Role-Based Access Control_).

O projeto implementa:

- Autenticação com JWT
- Controle de acesso baseado em permissões
- Controle de navegação por telas
- Guards globais para autenticação e autorização
- Estrutura modular utilizando NestJS + TypeORM

---

### Tecnologias

- NodeJS
- TypeScript
- NestJS
- TypeORM
- JWT
- SQLite

---

### Estrutura de autorização

O sistema é baseado nas entidades:

#### User

Representa o usuário autenticado no sistema.

Um usuário pode possuir múltiplos perfis (_roles_).

---

### Role

Representa um perfil de acesso.

Exemplos:

- Admin
- Suporte
- Operador

Uma role possui múltiplas permissões.

---

### Permission

Representa uma ação permitida dentro do sistema.

Exemplos:

```txt
user.create
user.read
user.update
user.delete
```

---

### Screen

Representa as telas e menus do sistema.

As telas podem possuir estrutura hierárquica:

```txt
Cadastro
 ├── Usuários
 ├── Tarefas
 └── Reuniões
```

Cada tela pode exigir permissões específicas para ser exibida no frontend.

---

## Arquitetura de autorização

### Autenticação

A autenticação é realizada via JWT.

O token é validado globalmente através do `AuthGuard`.

---

### Autorização

As permissões são verificadas utilizando o decorator:

```ts
@Permissions('user.create')
```

e o `PermissionsGuard`.

---

### Guards Globais

```ts
providers: [
  {
    provide: APP_GUARD,
    useClass: AuthGuard
  },
  {
    provide: APP_GUARD,
    useClass: PermissionsGuard
  }
];
```

Fluxo:

```txt
Request
   ↓
AuthGuard
   ↓
PermissionsGuard
   ↓
Controller
```

---

### Estrutura de módulos

```txt
src/
 ├── auth/
 ├── user/
 ├── role/
 ├── permission/
 ├── screen/
 └── common/
```

---

### Exemplo de permissões

### Módulo de usuários

```txt
user.create
user.read
user.update
user.delete
```

### Módulo de tarefas

```txt
task.create
task.read
task.update
task.delete
```

---

### Exemplo de menu retornado para o frontend

```json
{
  "screenMenu": [
    {
      "label": "Home",
      "route": "/home",
      "icon": "HouseIcon",
      "children": []
    },
    {
      "label": "Cadastro",
      "route": "/cadastro",
      "icon": "FileIcon",
      "children": [
        {
          "label": "Usuários",
          "route": "/usuarios",
          "icon": null,
          "children": []
        }
      ]
    }
  ]
}
```

---

### Fluxo de autorização do frontend

O frontend recebe:

```json
{
  "permissions": ["user.read", "user.create"]
}
```

E utiliza essas permissões para:

- Renderizar botões
- Desabilitar inputs
- Controlar ações da interface
- Exibir menus e telas

---

### Instalação

#### Clonar projeto

```bash
git clone <repository>
```

---

#### Instalar dependências

```bash
npm install
```

---

#### Configurar variáveis de ambiente

Criar arquivo `.env`:

```env
NODE_ENV=dev
PORT=3000
TZ=America/Sao_Paulo

JWT_SECRET=secret
JWT_TTL=86400
```

---

#### Executar projeto

```bash
npm run start:dev
```

#### Executar seeder de permissões

```bash
npm run permissions:sync
```

---

### Objetivo do projeto

Este projeto possui finalidade educacional e demonstra uma implementação simples e escalável de RBAC utilizando NestJS.
