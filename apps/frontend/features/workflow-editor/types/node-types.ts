import { TriggerNode } from '../components/TriggerNode/TriggerNode';
import { HttpNode } from '../components/HttpNode/HttpNode';
import { DebugNode } from '../components/DebugNode/DebugNode';
import { IfNode } from '../components/IfNode/IfNode';

export const nodeTypes = {
  trigger: TriggerNode,
  http: HttpNode,
  debug: DebugNode,
  if: IfNode
};