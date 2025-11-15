import React from 'react';
import Header from './components/Header';
import Slider from './components/Slider';
import Section from './components/Section';
import BackToTop from './components/BackToTop';

import Work from './components/Work';
import Skills from './components/Skills';
import Trainings from './components/Trainings';
import Education from './components/Education';
import References from './components/References';
import Contact from './components/Contact';
// You can create Training and Contact components similarly

function App() {
  return (
    <>
      <Header />
      <Slider />

      <Section id="work" title="Work Experience">
        <Work />
      </Section>

      <Section id="skill" title="Skills">
        <Skills />
      </Section>

      <Section id="training" title="Trainings and Workshops">
        <Trainings />
      </Section>

      <Section id="education" title="Education">
        <Education />
      </Section>

      <Section id="reference" title="References">
        <References />
      </Section>

      <Section id="contact" title="Connect With Me">
        <Contact />
      </Section>

      <BackToTop />
    </>
  );
}

export default App;