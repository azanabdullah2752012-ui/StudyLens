import React from 'react';
import {
  COMPARING_PROPORTIONS_AUDIO_SEGMENTS,
  COMPARING_PROPORTIONS_SPOKEN_CHECK,
} from '../../../data/audioScripts/comparingProportionsAudio';
import { AudioSegmentLesson } from '../AudioSegmentLesson';

export const ComparingAudioLesson: React.FC = () => (
  <AudioSegmentLesson
    title="Listen & Reason Through Comparing Proportions"
    subtitle="Follow the four tutor segments, pause at the reflection prompts, and test your understanding."
    segments={COMPARING_PROPORTIONS_AUDIO_SEGMENTS}
    check={COMPARING_PROPORTIONS_SPOKEN_CHECK}
    radioGroupName="audio-cmp-check"
  />
);
