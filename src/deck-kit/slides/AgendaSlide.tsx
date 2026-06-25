import { Eyebrow, Item, SlideShell, Stagger } from "../components/primitives";

export interface AgendaSlideProps {
  eyebrow?: string;
  title?: string;
  items: string[];
}

/** Numbered agenda / table-of-contents list. */
export function AgendaSlide({ eyebrow = "Agenda", title = "What we'll cover", items }: AgendaSlideProps) {
  return (
    <SlideShell>
      <Stagger className="flex h-full flex-col">
        <Item className="mb-2">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Item>
        <Item>
          <h2 className="mb-6 font-display text-3xl font-bold tracking-tight text-ink md:mb-10 md:text-5xl">{title}</h2>
        </Item>
        <div className="flex flex-col gap-4">
          {items.map((item, i) => (
            <Item key={item}>
              <div className="flex items-center gap-4 border-b border-white/5 pb-4 md:gap-6">
                <span className="font-mono text-base font-medium text-cyan md:text-lg">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xl font-light text-muted md:text-2xl">{item}</span>
              </div>
            </Item>
          ))}
        </div>
      </Stagger>
    </SlideShell>
  );
}
