import express from "express";
import * as controller from "../controllers/accountsController.js";
import { validateCreate, validateUpdate, validateDelete, validateList } from "../validators/accountValidators.js";

const router = express.Router();

// GET /accounts?email=...
router.get("/accounts", validateList, controller.listAccounts);

// POST /accounts
router.post("/accounts", validateCreate, controller.createAccount);

// PUT /accounts/:id
router.put("/accounts/:id", validateUpdate, controller.updateAccount);

// DELETE /accounts (accepts { id } in body or ?id=)
router.delete("/accounts", validateDelete, controller.deleteAccount);

export default router;
