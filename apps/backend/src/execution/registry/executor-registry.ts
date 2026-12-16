import { TriggerExecutor } from "../executors/TriggerExecutor";
import { HttpExecutor } from "../executors/HttpExecutor";
import { DebugExecutor } from "../executors/DebugExecutors";
import { IfExecutor } from "../executors/Ifexecutors";
import { SwitchExecutor } from "../executors/SwitchExecutor";
import { LoopExecutor } from '../executors/LoopExecutor';
import { LoopEndExecutor } from '../executors/LoopEndExecutor';
import { MergeExecutor } from "../executors/MeregeExecutor";
import { AiExecutor } from "../executors/AiExecutor";
import { AiService } from "src/ai/ai.service";

export const executorRegistry = (aiService: AiService) => ({
    trigger: new TriggerExecutor(),
    http: new HttpExecutor(),
    debug: new DebugExecutor(),
    if: new IfExecutor(),
    switch: new SwitchExecutor(),
    loop: new LoopExecutor(),
    loopEnd: new LoopEndExecutor(),
    merge: new MergeExecutor(),
    ai: new AiExecutor(aiService)
});