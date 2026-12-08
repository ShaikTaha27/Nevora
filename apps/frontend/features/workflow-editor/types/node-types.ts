import { TriggerNode } from '../components/TriggerNode';
import { HttpNode } from '../components/HttpNode';
import { DebugNode } from '../components/DebugNode';
import { IfNode } from '../components/IfNode';

export const nodeTypes = {
  trigger: TriggerNode,
  http: HttpNode,
  debug: DebugNode,
  if: IfNode
};