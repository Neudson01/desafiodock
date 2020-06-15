# Desafio dock

## Pré-requisitos:

- node na versão LTS
- banco de dados postgres (para facilitar docker)
- yarn

### Para executar o projeto é necessário a criação de dois arquivos :

1. .env
2. .env.test

Ambos devem serguir o template do .env.sample ou copiar o template a seguir: 

```jsx
DB_HOST=ip do banco de dados
DB_USER=usuario do banco de dados
DB_PASS=senha do banco de dados
DB_NAME=nome da base
DB_PORT=porta para conexão com o banco de dados
```

O arquivo .env deve conter as configurações de banco de dados para a aplicação rodar, enquanto que o .env.test as configurações do banco para rodar os testes, o .env.test ja esta corretamente preenchido.

Para aplicar as migrations, antes de inciar a aplicação basta executar o comando:

```jsx
yarn migrate
```

Caso informe que o comando acima não existe executar o comando à seguir:

```jsx
npx sequelize db:migrate
```

Esse comando acima irá executar a migration e criar a pessoa default com o seguinte id: 0ea4ea08-9d94-4fd0-9648-9ea5c737786a

Esse id é necessário para a criação das contas, mas também foram disponibilizados três endpoints para cadastro de pessoas.

Para iniciar a aplicação é necessário executar os seguinte comando: 

```jsx
yarn 
###(instala as dependências da aplicação)
yarn dev
###(executa a aplicação sem gerar o build)
```

Para executar os testes basta executar o seguinte comando:
```jsx
yarn test
```

Esse comando não gera o build da aplicação, para isso é necessário executar o comando:

```jsx
yarn build
```

Após gerar o build da aplicação se quiser executar é necessário utilizar o seguinte comando:

```jsx
yarn start
```

A collection do postman esta junto com o projeto (dock-collection) para validar os endpoints criados, para acessar a documentação da API, basta acessar o endpoint http://ip-aplicação:3333/swagger

Além disso você também pode executar o docker compose (nesse caso não será possível realizar os testes) que vai iniciar todo o ambiente e iniciar a aplicação, com o seguinte comando:

```jsx
docker-compose up
```

OBS: Se utilizar o docker composer, lembrar de no arquivo .env adicionar o DB_HOST com o nome do container do banco de dados, ex:

```jsx
DB_HOST=postgres-desafio-dock
```
