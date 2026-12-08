import {Body, Controller, Get, Param, Post, UseGuards, Patch, Delete} from '@nestjs/common'
import { WorkflowNodesService } from './workflow-nodes.service'
import { CreateWorkflowNodeDto } from './dto/create-workflow-node.dto'
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard'
import { UpdateWorkflowNodeDto } from './dto/update-workflow-node.dto'
import { UpdateNodeDataDto } from './dto/update-node-data.dto'

@Controller('workflow-nodes')
@UseGuards(JwtAuthGuard)
export class WorkflowNodesController {
  constructor (private workflowNodesService: WorkflowNodesService) {}
  @Post()
  create(@Body() dto:CreateWorkflowNodeDto){
    return this.workflowNodesService.create(dto)
  }

  @Get('workflow/:workflowId')
  findByWorkflow(@Param('workflowId') workflowId: string){
    return this.workflowNodesService.findWorkflow(workflowId)

  }

  @Patch(':id/position')
updatePosition(
  @Param('id') id: string,
  @Body() dto: UpdateWorkflowNodeDto,
) {
  return this.workflowNodesService.updatePosition(
    id,
    dto.positionX,
    dto.positionY,
  );
}

@Patch(':id/data')
updateData(
  @Param('id') id:string,
  @Body() dto: UpdateNodeDataDto
){
  return this.workflowNodesService.updateData(id,dto)
}
@Delete(':id')
deleteNode(@Param('id') id:string) {
  return this.workflowNodesService.deleteNode(id);
}
  
}