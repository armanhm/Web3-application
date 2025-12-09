import React, { useEffect, useState } from 'react'

function Feed() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:8000/posts')
            const data = await response.json()
            setPosts(data)
        } catch (error) {
            console.error("Failed to fetch posts", error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="text-center py-10">Loading feed...</div>

    return (
        <div className="space-y-6">
            {posts.map((post) => (
                <div key={post.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500"></div>
                            <div>
                                <p className="text-sm font-medium text-gray-200">{post.author.slice(0, 6)}...{post.author.slice(-4)}</p>
                                <p className="text-xs text-gray-500">{new Date(post.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                        {post.chain_id && (
                            <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded">
                                Chain ID: {post.chain_id}
                            </span>
                        )}
                    </div>

                    <p className="text-gray-100 mb-4 whitespace-pre-wrap">{post.content_text}</p>

                    {(post.summary || post.sentiment) && (
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800 text-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-purple-400 font-medium">✨ AI Analysis</span>
                            </div>
                            {post.summary && (
                                <p className="text-gray-400 mb-1"><span className="text-gray-500">Summary:</span> {post.summary}</p>
                            )}
                            {post.sentiment && (
                                <p className="text-gray-400"><span className="text-gray-500">Sentiment:</span> {post.sentiment}</p>
                            )}
                        </div>
                    )}
                </div>
            ))}

            {posts.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    No posts yet. Be the first to create one!
                </div>
            )}
        </div>
    )
}

export default Feed
