// import { ZodSchema } from "zod";

// export async function validateRequest(req: Request, schema: ZodSchema) {
//     const body = req.body;

//     const result = schema.safeParse(body);
//     if(!result.success){
//         return {
//            success: false,
//            errors: result.error.flatten()
           
//         }
//     }
//     return {
//     success: true,
//     data: result.data
//   };

// }