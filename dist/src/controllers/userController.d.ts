import { Request, Response } from "express";
export declare const getUser: (req: Request, res: Response) => Promise<void>;
export declare const saveUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const showUserById: (req: Request<{
    id: string;
}>, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateUserById: (req: Request<{
    id: string;
}>, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteUserById: (req: Request<{
    id: string;
}>, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=userController.d.ts.map