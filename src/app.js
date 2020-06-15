import {config} from "dotenv";
config({path : process.env.NODE_ENV === 'test' ? '.env.test' : '.env'})

import express from "express"
import cors from "cors"
import swaggerUi from "swagger-ui-express"
import swaggerDocument from './config/swagger.json'
import routes from "./routes"
import "./database"

class App {
  constructor() {
    this.server = express()
    this.middlewares()
    this.routes()
    
  }

  middlewares() {
    this.server.use(express.json())
    this.server.use(cors())
    this.server.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerDocument))
  }
  routes() {
    this.server.use(routes)
  }
}


module.exports =  new App().server
