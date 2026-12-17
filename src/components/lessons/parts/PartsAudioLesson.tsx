import React from 'react';
import {
  PARTS_OF_WHOLE_AUDIO_SEGMENTS,
  PARTS_OF_WHOLE_SPOKEN_CHECK,
} from '../../../data/audioScripts/partsOfWholeAudio';
import { AudioSegmentLesson } from '../AudioSegmentLesson';

export const PartsAudioLesson: React.FC = () => (
  <AudioSegmentLesson
    title="Listen & Reason Through Parts of a Whole"
    subtitle="Follow the four tutor segments, pause at the reflection prompts, and test your understanding."
    segments={PARTS_OF_WHOLE_AUDIO_SEGMENTS}
    check={PARTS_OF_WHOLE_SPOKEN_CHECK}
    radioGroupName="audio-parts-check"
  />
);
