import React from 'react';
import { Hero } from '../components/home/Hero';
import { PositioningStatement } from '../components/home/PositioningStatement';
import { BusinessAreas } from '../components/home/BusinessAreas';
import { RecoveryStory } from '../components/home/RecoveryStory';
import { ApplicationsStrip } from '../components/sections/ApplicationsStrip';
import { ProcessSequence } from '../components/sections/ProcessSequence';
import { TechnicalSpecs } from '../components/sections/TechnicalSpecs';
import { CircularityFlow } from '../components/sections/CircularityFlow';
import { GlobalPresence } from '../components/sections/GlobalPresence';
import { NewsPreview } from '../components/sections/NewsPreview';
import { ContactCTA } from '../components/sections/ContactCTA';

export function Home() {
  return (
    <>
      <Hero />
      <PositioningStatement />
      <BusinessAreas />
      <RecoveryStory />
      <ApplicationsStrip />
      <ProcessSequence index="05" />
      <TechnicalSpecs index="06" />
      <CircularityFlow index="07" />
      <GlobalPresence />
      <NewsPreview />
      <ContactCTA />
    </>);

}