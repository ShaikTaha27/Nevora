import { IsOptional, IsString, IsNumber, IsArray} from 'class-validator';

export class UpdateNodeDataDto {
  @IsOptional()
  @IsString()
  label?: string;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  key?: string;

  @IsOptional()
  @IsString()
  expression?: string;

  @IsOptional()
  @IsString()
  method?: string;

    @IsOptional()
  @IsString()
  prompt?: string;

  @IsOptional()
  @IsString()
  systemPrompt?: string;

  @IsOptional()
  @IsNumber()
  temperature?: number;

  @IsOptional()
  @IsNumber()
  maxTokens?: number;

    @IsOptional()
  @IsArray()
  cases?: { value: unknown; handle: string }[];

  @IsOptional()
  @IsString()
  defaultHandle?: string;

 
}