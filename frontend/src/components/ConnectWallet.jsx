import React from 'react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { InjectedConnector } from 'wagmi/connectors/injected'

function ConnectWallet() {
    const { address, isConnected } = useAccount()
    const { connect } = useConnect({
        connector: new InjectedConnector(),
    })
    const { disconnect } = useDisconnect()

    if (isConnected) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                    onClick={() => disconnect()}
                    className="px-3 py-1 bg-red-500/10 text-red-400 rounded hover:bg-red-500/20 text-sm"
                >
                    Disconnect
                </button>
            </div>
        )
    }

    return (
        <button
            onClick={() => connect()}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 font-medium"
        >
            Connect Wallet
        </button>
    )
}

export default ConnectWallet
