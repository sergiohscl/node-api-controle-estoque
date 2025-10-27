import prismaClient from "../../prisma";

interface ListProductByCategoryIdRequest {
    category_id: string;
}

class ListProductByCategoryService {

    async execute({ category_id }: ListProductByCategoryIdRequest) {
        const findProdutByCategoryId = await prismaClient.product.findMany({
            where: {
                category_id: category_id
            }
        });
        return findProdutByCategoryId;
    }
}
export { ListProductByCategoryService }