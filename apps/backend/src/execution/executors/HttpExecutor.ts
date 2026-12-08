import axios from 'axios';

import { ExecutionContext } from '../engine/ExecutionContext';
import { NodeExecutor } from '../engine/NodeExecutor';
import { WorkflowGraphNode } from '../types/workflow-graph';
import { InputResolver } from '../expressions/InputResolver';

interface HttpNodeData {
  method?: string;
  url?: string;
  query?: Record<string, string>;
  headers?: Record<string, string>;
  body?: unknown;
}

interface HttpNodeOutput {
  data: unknown;
  status: number;
  headers: Record<string, unknown>;
  url: string;
}

export class HttpExecutor
  implements NodeExecutor
{
  async execute(
    node: WorkflowGraphNode,
    context: ExecutionContext,
  ): Promise<void> {
    const data =
      node.data as HttpNodeData;

    const inputResolver =
      new InputResolver(context);

    const url = data.url
      ? inputResolver.resolveString(data.url)
      : undefined;

    if (!url) {
      throw new Error(
        `HTTP node ${node.id} is missing a URL`,
      );
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error(
        `HTTP node ${node.id} has an invalid URL: ${url}`,
      );
    }

    if (
      parsedUrl.protocol !== 'http:' &&
      parsedUrl.protocol !== 'https:'
    ) {
      throw new Error(
        `HTTP node ${node.id} has an unsupported URL protocol: ${parsedUrl.protocol}`,
      );
    }

    if (
      parsedUrl.username ||
      parsedUrl.password
    ) {
      throw new Error(
        `HTTP node ${node.id} must not contain credentials in the URL`,
      );
    }

    const method =
      data.method?.toUpperCase() ?? 'GET';

    const allowedMethods = [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE',
    ];

    if (!allowedMethods.includes(method)) {
      throw new Error(
        `Unsupported HTTP method: ${method}`,
      );
    }

    const query = data.query
      ? Object.fromEntries(
          Object.entries(data.query).map(
            ([key, value]) => {
              if (!key.trim()) {
                throw new Error(
                  `HTTP node ${node.id} has an empty query parameter key`,
                );
              }

              const resolvedValue =
                inputResolver.resolveString(value);

              if (!resolvedValue) {
                throw new Error(
                  `HTTP node ${node.id} has an empty query parameter value for key: ${key}`,
                );
              }

              return [
                key,
                resolvedValue,
              ];
            },
          ),
        )
      : undefined;

    const headers = data.headers
      ? Object.fromEntries(
          Object.entries(data.headers).map(
            ([key, value]) => {
              if (!key.trim()) {
                throw new Error(
                  `HTTP node ${node.id} has an empty header key`,
                );
              }

               if (!/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(key)) {
                  throw new Error(
                    `HTTP node ${node.id} has an invalid header name: ${key}`,
                  );
                }

              const resolvedValue =
                inputResolver.resolveString(value);

              if (!resolvedValue) {
                throw new Error(
                  `HTTP node ${node.id} has an empty header value for key: ${key}`,
                );
              }

              return [
                key,
                resolvedValue,
              ];
            },
          ),
        )
      : undefined;

    console.log(
      `HTTP request starting: ${url}`,
    );

    let response;

    try {
      response = await axios({
        method,
        url: parsedUrl.toString(),
        params: query,
        headers,
        data: this.resolveBody(
          data.body,
          inputResolver,
        ),
        timeout: 10000,
        validateStatus: () => true,
        transformRequest: [
          (data, headers) => {
            if (
              data !== undefined &&
              data !== null &&
              typeof data === 'object'
            ) {
              headers['Content-Type'] =
                'application/json';
            }

            return data;
          },
        ],
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(
          `HTTP request failed: ${error.message}`,
        );
      }

      throw error;
    }

    const output: HttpNodeOutput = {
      data: response.data,
      status: response.status,
      headers: Object.fromEntries(
        Object.entries(response.headers),
      ),
      url: response.config.url ?? url,
    };

    context.setNodeOutput(
      node.id,
      output,
    );

    console.log(
      `HTTP request completed: ${node.id}`,
    );
  }

  private resolveBody(
    value: unknown,
    inputResolver: InputResolver,
  ): unknown {
    if (typeof value === 'string') {
      return inputResolver.resolveString(value);
    }

    if (Array.isArray(value)) {
      return value.map((item) =>
        this.resolveBody(
          item,
          inputResolver,
        ),
      );
    }

    if (
      value !== null &&
      typeof value === 'object'
    ) {
      return Object.fromEntries(
        Object.entries(
          value as Record<string, unknown>,
        ).map(([key, item]) => [
          key,
          this.resolveBody(
            item,
            inputResolver,
          ),
        ]),
      );
    }

    return value;
  }
}