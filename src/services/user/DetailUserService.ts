import prismaClient from "../../prisma/index.js";

class DetailUserService {   
  async execute(user_id: string) {
    try {   

        if (!user_id) {
            throw new Error("User ID is required");
        }

        const user = await prismaClient.user.findUnique({
            where: {
                id: user_id,
            },
            select: {
                id: true,
                name: true,
                email: true,
            },
        });

        if (!user) {
            throw new Error("User not found");
        }

        return user;

    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Error fetching user details");
    }

}
}
export { DetailUserService }