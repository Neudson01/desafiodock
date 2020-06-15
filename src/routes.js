import { Router } from "express";

import PersonController from "./app/controllers/PersonController";
import AccountController from "./app/controllers/AccountController";
import TransactionController from "./app/controllers/TransactionController";

import PersonValidators from "./app/validators/PersonValidators"
import AccountValidators from "./app/validators/AccountValidators"
import TransactionValidators from "./app/validators/TransactionValidators"

const baseUrl = "/api/v1"
const routes = new Router();


routes.post(`${baseUrl}/persons`, PersonValidators.storeValidator, PersonController.store);
routes.get(`${baseUrl}/persons`,  PersonController.index);
routes.get(`${baseUrl}/persons/:idPerson`, PersonValidators.idValidator, PersonController.indexOne);
routes.put(`${baseUrl}/persons/:idPerson`,  PersonValidators.updateValidator, PersonController.update);


routes.post(`${baseUrl}/accounts`, AccountValidators.storeValidator, AccountController.store);
routes.get(`${baseUrl}/accounts/:idAccount`, AccountValidators.idValidator, AccountController.indexOne);
routes.delete(`${baseUrl}/accounts/:idAccount`, AccountValidators.idValidator, AccountController.delete);
routes.get(`${baseUrl}/accounts/balance/:idAccount`, AccountValidators.idValidator, AccountController.balance);
routes.post(`${baseUrl}/accounts/whitdraw/:idAccount`, AccountValidators.whitdrawValidator, AccountController.withdraw);
routes.post(`${baseUrl}/accounts/deposity/:idAccount`,  AccountValidators.deposityValidator, AccountController.deposity);
// routes.delete(`${baseUrl}/accounts/:idAccount`,  AccountValidators.idValidator, PersonController.delete);

routes.get(`${baseUrl}/transactions/account/:idAccount`, TransactionValidators.idValidator, TransactionController.index);







export default routes;
