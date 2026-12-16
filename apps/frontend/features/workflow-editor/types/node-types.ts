import { TriggerNode } from '../components/TriggerNode/TriggerNode';
import { HttpNode } from '../components/HttpNode/HttpNode';
import { DebugNode } from '../components/DebugNode/DebugNode';
import { IfNode } from '../components/IfNode/IfNode';
import { AiNode } from '../components/AiNode/AiNode';
import { LoopNode } from '../components/LoopNode/LoopNode';
import { LoopEndNode } from '../components/LoopEndNode/LoopEndNode';
import { MergeNode } from '../components/MergeNode/MergeNode';
import { SwitchNode } from '../components/SwitchNode/SwitchNode';

export const nodeTypes = {
  trigger: TriggerNode,
  http: HttpNode,
  debug: DebugNode,
  if: IfNode,
  ai: AiNode,
  loop: LoopNode,
  loopEnd: LoopEndNode,
  merge: MergeNode,
  switch: SwitchNode

};