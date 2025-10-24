import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateUserDTO } from "./dto/create-user.dto";
import { PrismaService } from "src/prisma/prisma.service";
import { UpdatePutUserDTO } from "./dto/update-put-user.dto";
import { UpdatePatchUserDTO } from "./dto/update-patch-user.dto";

@Injectable()
export class UserService {

    constructor(private readonly prisma: PrismaService) { }

    async create(data: CreateUserDTO) {
        return this.prisma.users.create({
            data
        })
    }

    async findAll() {
        return this.prisma.users.findMany()
    }

    async findOne(id: number) {
        await this.exists(id);

        return this.prisma.users.findUnique({
            where: {
                id
            }
        })
    }

    async update(id: number, { name, email, birthAt, password }: UpdatePutUserDTO) {

        await this.exists(id);

        return this.prisma.users.update({
            data: {
                name,
                email,
                birthAt: birthAt ? new Date(birthAt) : null,
                password
            },

            where: {
                id
            }
        })
    }

    async updatePartial(id: number, { name, email, birthAt, password }: UpdatePatchUserDTO) {

        await this.exists(id);

        const data: any = {};

        if (birthAt) {
            data.birthAt = new Date(birthAt);
        }

        if (name) {
            data.name = name;
        }

        if (email) {
            data.email = email;
        }

        if (password) {
            data.password = password;
        }

        return this.prisma.users.update({
            data,
            where: {
                id
            }
        })
    }

    async delete(id: number) {

        await this.exists(id);

        return this.prisma.users.delete({
            where: {
                id
            }
        })
    }

    async exists(id: number) {
        if (!await this.prisma.users.count({
            where: {
                id
            }

        })) {
            throw new NotFoundException(`O usuário com id ${id} não existe!`)
        }
    }

}