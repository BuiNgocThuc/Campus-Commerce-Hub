import {z} from "zod";
import { createFindParams } from "@medusajs/medusa/api/utils/validators"

export const PostAdminCreateBrand = z.object({
    name: z.string(),
})

export type PostAdminCreateBrandType = z.infer<typeof PostAdminCreateBrand>

export const GetAdminBrands = createFindParams()
