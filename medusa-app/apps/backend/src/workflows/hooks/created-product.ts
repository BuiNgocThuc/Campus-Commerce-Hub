import {createProductsWorkflow} from "@medusajs/medusa/core-flows";
import {StepResponse} from "@medusajs/framework/workflows-sdk";
import BrandModuleService from "../../modules/brand/service";
import {BRAND_MODULE} from "../../modules/brand";
import { LinkDefinition } from "@medusajs/framework/types";
import {Modules} from "@medusajs/framework/utils";

createProductsWorkflow.hooks.productsCreated(
    async ({products, additional_data}, {container}) => {
        const brandId = additional_data?.brand_id as string | undefined

        if (!brandId) {
            return new StepResponse([], [])
        }

        const brandModuleService: BrandModuleService = container.resolve(BRAND_MODULE)

        await brandModuleService.retrieveBrand(brandId)

        const link = container.resolve("link")

        const links: LinkDefinition[] = products.map((product) => ({
            [Modules.PRODUCT]: {
                product_id: product.id,
            },
            [BRAND_MODULE]: {
                brand_id: brandId,
            }
        }))

        await link.create(links)

        return new StepResponse(links, links)
    },
    async (links, { container}) => {
        if (!links?.length) {
            return
        }

        const link = container.resolve("link")

        await link.dismiss(links)
    }
)