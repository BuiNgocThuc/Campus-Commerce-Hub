import { defineRouteConfig } from "@medusajs/admin-sdk"
import { TagSolid } from "@medusajs/icons"
import {
    Container,
    DataTable,
    Heading,
    Text,
    createDataTableColumnHelper,
    useDataTable,
} from "@medusajs/ui"
import { useQuery } from "@tanstack/react-query"
import { useMemo, useState } from "react"
import {sdk} from "../../lib/sdk.ts";

type Brand = {
    id: string
    name: string
    products?: {
        id: string
        title: string
    }[]
}

type BrandsResponse = {
    brands: Brand[]
    count: number
    limit: number
    offset: number
}

const columnHelper = createDataTableColumnHelper<Brand>()

const columns = [
    columnHelper.accessor("name", {
        header: "Name",
        cell: ({ getValue }) => (
            <Text size="small" leading="compact" weight="plus">
                {getValue()}
            </Text>
        ),
    }),
    columnHelper.accessor("id", {
        header: "ID",
        cell: ({ getValue }) => (
            <Text size="small" leading="compact" className="text-ui-fg-subtle">
                {getValue()}
            </Text>
        ),
    }),
    columnHelper.accessor("products", {
        header: "Products",
        cell: ({ getValue }) => {
            const products = getValue()

            return (
                <Text size="small" leading="compact">
                    {products?.length || 0}
                </Text>
            )
        },
    }),
]

const BrandsPage = () => {
    const limit = 15

    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: limit,
    })

    const offset = useMemo(() => {
        return pagination.pageIndex * pagination.pageSize
    }, [pagination.pageIndex, pagination.pageSize])

    const { data, isLoading } = useQuery<BrandsResponse>({
        queryKey: ["brands", pagination.pageSize, offset],
        queryFn: () =>
            sdk.client.fetch("/admin/brands", {
                query: {
                    limit: pagination.pageSize,
                    offset,
                },
            }),
    })

    const table = useDataTable({
        columns,
        data: data?.brands || [],
        getRowId: (row) => row.id,
        rowCount: data?.count || 0,
        isLoading,
        pagination: {
            state: pagination,
            onPaginationChange: setPagination,
        },
    })

    return (
        <Container className="divide-y p-0">
            <div className="px-6 py-4">
                <Heading>Brands</Heading>
            </div>
            <DataTable instance={table}>
                <DataTable.Table />
                <DataTable.Pagination />
            </DataTable>
        </Container>
    )
}

export const config = defineRouteConfig({
    label: "Brands",
    icon: TagSolid,
})

export default BrandsPage