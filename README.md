# Projeto Controle de Estoque

## Comandos e bibliotecas do projeto
    npm init -y
    npm install typescript -D
    npm install express@^4.18.2
    npm install @types/express -D
    npm install ts-node-dev -D
    npx -p typescript tsc --init
    npm install express-async-errors
    npm install cors
    npm install @types/cors -D

## ORM
    npm install prisma
    npm install @prisma/client
    npx prisma init

## Migrations
    npx prisma migrate dev contole-de-estoque
        create all models from the inventory control project(nome da migration)

##  Biblioteca de criptografia e tokens
    npm install bcrytjs
    npm install --save-dev @types/bcryptjs
    npm install jsonwebtoken

## Site para criar hash md5 e decodificar token
    https://www.md5hashgenerator.com/

    https://jwt.io/

## upload de imagens
    npm i multer
    npm i @types/multer -D


## swagger
    npm i swagger-ui-express
    npm i @types/swagger-ui-express -D
