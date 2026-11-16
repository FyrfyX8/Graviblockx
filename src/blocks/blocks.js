import {eventBlocks} from './events';
import {signalBlocks} from "./signals";
import {sequenceBlocks} from "./sequence";
import {flowBlocks} from "./flow";
import {specialBlocks} from "./special";

export const blocks = {
    ...eventBlocks,
    ...signalBlocks,
    ...sequenceBlocks,
    ...flowBlocks,
    ...specialBlocks,
}