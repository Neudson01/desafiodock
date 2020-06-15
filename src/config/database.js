require("dotenv").config({path : process.env.NODE_ENV === 'test' ? '.env.test' : '.env'});
const Sequelize = require('sequelize'); 

module.exports = {
  dialect: process.env.DB_DIALECT || "postgres",
  host: process.env.DB_HOST,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  storage: './__tests__/database.sqlite',
  define: {
    underscored: true,
    underscoredAll: true,
    timestamps: false,
    freezeTableName: true,
  },
  hooks: {
    beforeConnect: [
        function setParsers() {
            const cloneType = function(t, parseFn) {
                const clone = {};
                for (const name of Object.getOwnPropertyNames(t)) {
                    clone[name] = t[name];
                }
                (clone.key = t.key), (clone.types = t.types), (clone.parse = parseFn);
                return clone;
            };
            const dTypes = {
                DECIMAL: cloneType(Sequelize.DataTypes.postgres.DECIMAL, parseFloat),
            };
            this.connectionManager.refreshTypeParser(dTypes);
        },
    ],
},
};