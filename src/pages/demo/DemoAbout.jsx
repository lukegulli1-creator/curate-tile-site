import { PageHero, ScrollWords, ParallaxImg, Reveal, Eyebrow, GOLD } from '@/components/demo/kit';

export default function DemoAbout() {
  return (
    <div className="bg-background">
      <PageHero
        image="/images/client/new/069-focal-walls-living-rooms-patrimoine-brown-flame.jpg"
        eyebrow="About Curate Tile"
        lines={['Where exceptional', <>materials meet <em className="italic">vision.</em></>]}
      />

      {/* Philosophy statement */}
      <section className="py-28 md:py-44">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3"><Eyebrow>Design Philosophy</Eyebrow></div>
          <ScrollWords
            className="md:col-span-9 font-heading font-light text-[2rem] md:text-[3.3rem] leading-[1.15]"
            text="The surfaces you choose do more than finish a room. They define how it feels to live, work, and move through it."
          />
        </div>
      </section>

      {/* Split: image + story */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-28 md:pb-40">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <ParallaxImg src="/images/client/new/073-focal-wall-patrimoine-aqua.jpg" alt="Heritage Aqua focal wall" className="md:col-span-7 aspect-[4/5] md:aspect-[5/6]" />
          <div className="md:col-span-5">
            <Reveal>
              <h2 className="font-heading font-light text-4xl md:text-5xl leading-[1.1]">
                Materials shape the <em className="italic">experience</em> of a space.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="w-12 h-px my-8" style={{ background: GOLD }} />
              <p className="font-body text-sm text-foreground/75 leading-[1.9] mb-5">
                A slab's veining catches morning light differently than afternoon light. A mosaic tells a story at the scale of a hand. A glass panel dissolves the boundary between interior and exterior.
              </p>
              <p className="font-body text-sm text-foreground/75 leading-[1.9]">
                We believe that great design begins with great materials. When the foundation is extraordinary, everything built upon it becomes enduring.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

    </div>
  );
}
