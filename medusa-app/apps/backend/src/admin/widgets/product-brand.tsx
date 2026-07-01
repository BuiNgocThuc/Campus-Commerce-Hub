import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { AdminProduct, DetailWidgetProps } from "@medusajs/framework/types"
import { Container, Text } from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { sdk } from "../lib/sdk"

type AdminProductWithBrand = AdminProduct & {
    brand?: {
        id: string
        name: string
    }
}

const ProductBrandWidget = ({
                                data: product,
                            }: DetailWidgetProps<AdminProduct>) => {
    const { data, isLoading } = useQuery({
        queryKey: ["product", product.id, "brand"],
        queryFn: () =>
            sdk.admin.product.retrieve(product.id, {
                fields: "+brand.*",
            }),
    })

    const brand = (data?.product as AdminProductWithBrand | undefined)?.brand

    return (
        <Container className="divide-y p-0">
            <div className="px-6 py-4">
                <Text size="small" leading="compact" weight="plus">
                    Brand
                </Text>
            </div>
            <div className="grid grid-cols-2 items-center px-6 py-4">
                <Text size="small" leading="compact" className="text-ui-fg-subtle">
                    Name
                </Text>
                <Text size="small" leading="compact">
                    {isLoading ? "Loading..." : brand?.name || "-"}
                </Text>
            </div>
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product.details.before",
})

export default ProductBrandWidget