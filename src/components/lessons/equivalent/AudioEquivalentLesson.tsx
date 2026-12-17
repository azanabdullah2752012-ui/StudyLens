import React from 'react';
import {
  EQUIVALENT_FRACTIONS_AUDIO_SEGMENTS,
  EQUIVALENT_FRACTIONS_SPOKEN_CHECK,
} from '../../../data/audioScripts/equivalentFractionsAudio';
import { AudioSegmentLesson } from '../AudioSegmentLesson';

export const AudioEquivalentLesson: React.FC = () => (
  <AudioSegmentLesson
    title="Listen & Reason Through Equivalent Fractions"
    subtitle="Follow the four short tutor segments below, pause at the reflection prompts, and answer the spoken check."
    segments={EQUIVALENT_FRACTIONS_AUDIO_SEGMENTS}
    check={EQUIVALENT_FRACTIONS_SPOKEN_CHECK}
    radioGroupName="audio-eq-check"
  />
);
