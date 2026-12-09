export function TeamPhoto({ name, photo }: { name: string; photo?: string }) {
    // Temporary placeholder: silhouette in a frame (replace with a real photo via the photo field)
    return (
        <div className="aspect-[4/5] w-full overflow-hidden border border-line bg-ink-800">
            {photo ? (
                <img
                    src={photo}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
            ) : (
                <div className="flex h-full w-full flex-col items-center justify-end bg-gradient-to-t from-ink-900 to-transparent">
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4/5 w-4/5 translate-y-4 text-ink-700"
                    >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                </div>
            )}
        </div>
    );
}
