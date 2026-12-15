import { Router } from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

//* .api/v1/users
router.post("/", userController.createUser);

//* get all users

router.get("/", auth(USER_ROLE.admin, USER_ROLE.agent), userController.getAllUsers);

//* get a single user
router.get("/:id", auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user), userController.getSingleUser);

//* update a user data
router.put("/:id", auth(USER_ROLE.admin, USER_ROLE.user), userController.updateAUser);

//* Delete a user
router.delete("/:id", userController.deleteAUser);

export const userRoute = router;