import { EditCategoryRequest } from "../../models/interfaces/category/EditCategoryResquest";
import prismaClient from "../../prisma";

class EditCategoryService {

    async execute({ name, category_id }: EditCategoryRequest) {
        if (category_id === "" || name === "" || !category_id || !name) {
            throw new Error("Invalid to edit category!");
        }

        const productEdited = await prismaClient.category.update({
            where: {
                id: category_id
            },
            data: {
                name: name
            },
        });
        return productEdited;
    }
}

export { EditCategoryService }