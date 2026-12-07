import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
import {Desktop} from './Desktop';

export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={660} fps={30} width={1080} height={1920} defaultProps={{voice: false}} />
    <Composition id="Desktop" component={Desktop} durationInFrames={660} fps={30} width={1920} height={1080} defaultProps={{voice: false}} />
  </>
);
