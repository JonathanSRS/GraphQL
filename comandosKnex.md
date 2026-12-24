npx knex --cwd ./src/knex init
npx knex --cwd ./src/knex migrate:make create-comments-table
npx knex --cwd ./src/knex migrate:latest
node -r dotenv/config src/knex/utils/CopyComments.js
