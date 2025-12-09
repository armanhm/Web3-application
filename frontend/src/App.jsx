import React, { useState } from 'react'
import { useAccount } from 'wagmi'
import ConnectWallet from './components/ConnectWallet'
import CreatePost from './components/CreatePost'
import Feed from './components/Feed'

function App() {
    const { isConnected } = useAccount()
    const [view, setView] = useState('feed') // feed, create, profile

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans">
            <header className="p-4 border-b border-gray-800 flex justify-between items-center">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                    Web3 AI Social
                </h1>
                <div className="flex gap-4 items-center">
                    {isConnected && (
                        <>
                            <button
                                onClick={() => setView('feed')}
                                className={`px-4 py-2 rounded ${view === 'feed' ? 'bg-gray-800' : 'hover:bg-gray-800'}`}
                            >
                                Feed
                            </button>
                            <button
                                onClick={() => setView('create')}
                                className={`px-4 py-2 rounded ${view === 'create' ? 'bg-gray-800' : 'hover:bg-gray-800'}`}
                            >
                                Create Post
                            </button>
                        </>
                    )}
                    <ConnectWallet />
                </div>
            </header>

            <main className="container mx-auto p-4 max-w-2xl">
                {!isConnected ? (
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-bold mb-4">Welcome to the Future of Social Media</h2>
                        <p className="text-gray-400 mb-8">Connect your wallet to start posting and exploring AI-powered content.</p>
                    </div>
                ) : (
                    <>
                        {view === 'feed' && <Feed />}
                        {view === 'create' && <CreatePost onPostCreated={() => setView('feed')} />}
                    </>
                )}
            </main>
        </div>
    )
}

export default App
