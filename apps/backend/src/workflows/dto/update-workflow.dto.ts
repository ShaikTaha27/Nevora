import { IsString } from "class-validator";

export class UpdateWorkflowDto {
    @IsString()
    name?: string

    @IsString()
    description?: string
}