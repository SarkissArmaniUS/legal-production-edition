import Image from "next/image";

export function TeamPhoto({ name, photo }: { name: string; photo?: string }) {
    if (photo) {
        return (
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-ink-800">
                <Image src={photo} alt={name} fill sizes="(min-width:1024px) 320px, 50vw" className="object-cover grayscale" />
            </div>
        );
    }
    // Тимчасова заглушка: силует у рамці (замінити реальним фото через поле photo)
    return (
        <div aria-hidden="true" className="relative grid aspect-[4/5] place-items-center overflow-hidden border border-line bg-gradient-to-b from-ink-800 to-ink-950">
            <svg viewBox="0 0 100 125" className="h-3/4 w-auto text-gold-500/40" fill="currentColor">
                <circle cx="50" cy="42" r="20" />
                <path d="M10 125c0-28 18-44 40-44s40 16 40 44z" />
            </svg>
        </div>
    );
}