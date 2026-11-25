import {eventBlocks} from './events';
import {signalBlocks} from "./signals";
import {sequenceBlocks} from "./sequence";
import {flowBlocks} from "./flow";
import {specialBlocks} from "./special";
import {controlsBlocks} from "./controls";
import {textBlocks} from "./text";

export {overwriteBuildins} from './builtin_overwrites';

export const blocks = {
    ...eventBlocks,
    ...signalBlocks,
    ...sequenceBlocks,
    ...flowBlocks,
    ...controlsBlocks,
    ...specialBlocks,
    ...textBlocks,
}