import React, { useState } from 'react'
import { useContractWrite, usePrepareContractWrite } from 'wagmi'
import SocialPlatformABI from '../abis/SocialPlatform.json'

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3" // Localhost default

function CreatePost({ onPostCreated }) {
    const [content, setContent] = useState('')
    const [contentHash, setContentHash] = useState('')
    const [isUploading, setIsUploading] = useState(false)

    // Prepare contract write
    const { config } = usePrepareContractWrite({
        address: CONTRACT_ADDRESS,
        abi: SocialPlatformABI,
        functionName: 'createPost',
        args: [contentHash],
        enabled: !!contentHash,
    })

    const { write, isLoading: isTxLoading, isSuccess } = useContractWrite({
        ...config,
        onSuccess: () => {
            setContent('')
            setContentHash('')
            if (onPostCreated) onPostCreated()
        }
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!content) return

        setIsUploading(true)
        try {
            // 1. Upload to Backend/IPFS
            const response = await fetch('http://localhost:8000/posts/prepare', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content_text: content })
            })
            const data = await response.json()
            setContentHash(data.content_hash)

            // 2. Trigger Wallet Signature (useEffect or manual trigger if write is ready)
            // Note: In this simple flow, we might need to wait for state update or use a ref.
            // For simplicity, we'll let the user click "Confirm" after hash is ready, or auto-trigger if possible.
        } catch (error) {
            console.error("Upload failed", error)
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-xl font-bold mb-4">Create Post</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    className="w-full bg-gray-900 text-white p-4 rounded-lg border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                    rows="4"
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={isUploading || isTxLoading}
                />

                <div className="mt-4 flex justify-between items-center">
                    <div className="text-sm text-gray-400">
                        {isUploading && "Uploading to IPFS..."}
                        {isTxLoading && "Confirming transaction..."}
                        {isSuccess && <span className="text-green-400">Post created!</span>}
                    </div>

                    {!contentHash ? (
                        <button
                            type="submit"
                            disabled={!content || isUploading}
                            className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                        >
                            {isUploading ? 'Uploading...' : 'Next'}
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => write?.()}
                            disabled={!write || isTxLoading}
                            className="px-6 py-2 bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium transition-colors"
                        >
                            Confirm on Chain
                        </button>
                    )}
                </div>
            </form>
        </div>
    )
}

export default CreatePost
