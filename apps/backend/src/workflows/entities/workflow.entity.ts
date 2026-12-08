import { IsString } from "class-validator";

export class CreateWorkflowDto {
    @IsString()
    name!: string

    @IsString()
    description!: string
}