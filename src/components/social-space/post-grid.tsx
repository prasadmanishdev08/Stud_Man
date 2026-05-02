import { GlassCard } from '@/components/ui/glass-card'

export function PostGrid({ posts }: { posts: any[] }) {
    if (posts.length === 0) return (
        <div className="py-12 text-center text-muted-foreground border border-dashed border-white/10 rounded-2xl">
            <p className="font-bold uppercase tracking-widest text-xs">No posts uploaded yet</p>
            <p className="text-sm mt-2">Start building your visual portfolio above.</p>
        </div>
    )

    return (
        <div className="grid grid-cols-3 gap-1 md:gap-2">
            {posts.map((post) => (
                <div key={post.id} className="relative aspect-square group overflow-hidden bg-black/40 rounded-sm">
                    <img 
                        src={post.image_url} 
                        alt="Post" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    {post.caption && (
                        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                            <p className="text-white text-xs md:text-sm font-bold text-center line-clamp-4">{post.caption}</p>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}
