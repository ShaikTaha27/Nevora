import {Get, Post, Req, UseGuards, Controller, Body, Param, Patch, Delete} from '@nestjs/common'
import { WorkflowsService } from './workflows.service'
import { CreateWorkflowDto } from './dto/create-workflow.dto'
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard'
import { UpdateWorkflowDto } from './dto/update-workflow.dto'

@Controller('workflows')
@UseGuards(JwtAuthGuard)
export class WorkflowsController {
  constructor (private workflowsService: WorkflowsService) {}

  @Post()
  create(
    @Body() dto: CreateWorkflowDto,
    @Req() req: any
  ) {
    return this.workflowsService.create(
      req.user.userId,
      dto.name,
      dto.description
    )
  }

  @Get()
  findAll(@Req() req:any) {
    return this.workflowsService.findAll(req.user.userId)
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.workflowsService.findOne(id, req.user.userId)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateWorkflowDto, @Req() req: any) {
    return this.workflowsService.update(id, req.user.userId, dto.name, dto.description)
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Req() req: any) {
    return this.workflowsService.delete(id, req.user.userId)
  }

}
