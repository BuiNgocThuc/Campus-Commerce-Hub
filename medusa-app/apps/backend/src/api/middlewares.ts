import {defineMiddlewares, validateAndTransformBody, validateAndTransformQuery} from "@medusajs/framework/http";
import {GetAdminBrands, PostAdminCreateBrand} from "./admin/brands/validators";
import {z} from "zod";

export default defineMiddlewares({
    routes: [
        {
            matcher: "/admin/brands",
            method: "GET",
            middlewares: [
                validateAndTransformQuery(GetAdminBrands, {
                    defaults: ["id", "name", "products.*"],
                    isList: true,
                }),
            ],
        },
        {
            matcher: "/admin/brands",
            method: "POST",
            middlewares: [
                validateAndTransformBody(PostAdminCreateBrand),
            ],
        },
        {
            matcher: "/admin/products",
            method: ["POST"],
            additionalDataValidator: {
                brand_id: z.string().optional(),
            }
        }
    ],
})
