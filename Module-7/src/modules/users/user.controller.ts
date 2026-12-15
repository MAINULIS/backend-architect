import { type Request, type Response } from "express";
import { userService } from "./user.service";
import sendResponse from "../../utils/sendResponse";

const createUser = async (req: Request, res: Response) => {
    try {

        const result = await userService.createUserIntoDB(req.body);
        sendResponse(res,{
            statusCode: 201,
            success: true,
            message: "User created successfully!",
            data: result.rows[0]
        })
    } catch (error: any) {
        sendResponse(res,{
            statusCode: 500,
            success: false,
            message: error?.message,
            data: error
        })
    }

}

// get all users
const getAllUsers = async (req: Request, res: Response) => {
    console.log("From Controller", req.user);
    try {
        const result = await userService.getAllUsersFromDB();

        if (result.rowCount === 0) {
            sendResponse(res,{
            statusCode: 404,
            success: false,
            message: "User Not Found !",
        })
        }

        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "Users data retrieved successfully !",
            data: result.rows
        })

    } catch (error: any) {
        sendResponse(res,{
            statusCode: 500,
            success: false,
            message: error?.message,
            data: error
        })
    }
};

// get a single user
const getSingleUser = async (req: Request, res: Response) => {
    try {
        // const id = req.params.id
        const { id } = req.params;

        const result = await userService.getSingleUserFromDB(id as string);

        //  console.log(result.rows[0].email);
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: " User Not Found !"
            });
        }

        res.status(200).json({
            success: true,
            message: "User data retrieved successfully !",
            data: result.rows[0]
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            data: error
        });
    };
};

// update a user
const updateAUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userService.updateAUserFromDB(req.body, id as string)

        if (result.rowCount === 0) {
            sendResponse(res,{
            statusCode: 404,
            success: false,
            message: "User Not Found !"
        })
        }
        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "User data updated successfully !",
            data: result.rows[0]
        })

    } catch (error: any) {
        sendResponse(res,{
            statusCode: 500,
            success: false,
            message: error?.message,
            data: error
        })
    }
};
//* Delete a user
const deleteAUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await userService.deleteAUserFromDB(id as string);

        if (result.rowCount === 0) {
            sendResponse(res,{
            statusCode: 404,
            success: false,
            message: "User Not Found !"
        })
        }

        sendResponse(res,{
            statusCode: 200,
            success: true,
            message: "The User Deleted successfully !"
        })

        // console.log(result);

    } catch (error: any) {
        sendResponse(res,{
            statusCode: 500,
            success: false,
            message: error?.message,
            data: error
        })
    }
};

export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateAUser,
    deleteAUser,
}
