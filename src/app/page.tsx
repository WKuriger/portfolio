import { Suspense }        from 'react';
import { Header }          from '@/components/Header';
import { Hero }            from '@/components/Hero';
import { About }           from '@/components/About';
import { Skills }          from '@/components/Skills';
import { Education }       from '@/components/Education';
import { Accomplishments } from '@/components/Accomplishments';
import { WorkingOn }       from '@/components/WorkingOn';
import { Bookshelf, BookshelfSkeleton } from '@/components/Bookshelf';
import { Contact }         from '@/components/Contact';
import { Footer }          from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Accomplishments />
        <WorkingOn />
        <Suspense fallback={<BookshelfSkeleton />}>
          <Bookshelf />
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
