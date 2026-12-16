import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { InputResolver } from '../expressions/InputResolver';
import { AiService } from 'src/ai/ai.service';

interface AiNodeData {
  prompt?: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
}

interface AiResponse {
  content: string;
  model: string;
  provider: string;
  input_tokens: number;
  output_tokens: number;
}

export class AiExecutor implements NodeExecutor {
  constructor(private readonly aiService: AiService) {}

  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data = node.data as AiNodeData;
    const inputResolver = new InputResolver(context);

    const prompt = data.prompt
      ? inputResolver.resolveString(data.prompt)
      : '';

    if (!prompt.trim()) {
      throw new Error(`AI node ${node.id} is missing a prompt`);
    }

    const messages = [
      ...(data.systemPrompt
        ? [{
            role: 'system' as const,
            content: inputResolver.resolveString(data.systemPrompt),
          }]
        : []),
      {
        role: 'user' as const,
        content: prompt,
      },
    ];

    const response = await this.aiService.generate(
      messages,
      {
        temperature: data.temperature ?? 0.7,
        max_tokens: data.maxTokens ?? 1000,
      },
    ) as AiResponse;

    context.setNodeOutput(node.id, response);
  }
}