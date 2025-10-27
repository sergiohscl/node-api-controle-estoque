import prisma from "../../prisma";

class ListProductService {

    async execute() {
        const products = await prisma.product.findMany({
            select: {
                id: true,
                name: true,
                amount: true,
            },
            orderBy: {
                created_at: 'desc'
            },
        });
        return products;
    }
}
export { ListProductService };