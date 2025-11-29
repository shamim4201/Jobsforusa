


import React, { useState } from 'react';
import type { UserAdRequest } from '../types';
import { useData } from '../context/DataContext';
import AdRequestDetailsModal from '../components/admin/AdRequestDetailsModal';
import DeleteConfirmationModal from '../components/admin/DeleteConfirmationModal';

interface AdRequestsPageProps {
}

const AdRequestsPage: React.FC<AdRequestsPageProps> = () => {
    const { adRequests, updateAdRequestStatus, deleteAdRequest } = useData();
    const [viewingRequest, setViewingRequest] = useState<UserAdRequest | null>(null);
    const [requestToDelete, setRequestToDelete] = useState<UserAdRequest | null>(null);
    const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

    // Filter based on active tab
    const filteredRequests = activeTab === 'all' 
        ? adRequests 
        : adRequests.filter(req => req.status === activeTab);

    // Sort requests by date descending
    const sortedRequests = [...filteredRequests].sort((a, b) => new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime());

    const handleConfirmDelete = async () => {
        if (requestToDelete) {
            await deleteAdRequest(requestToDelete.id);
            setRequestToDelete(null);
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'approved':
                return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold uppercase">Approved</span>;
            case 'rejected':
                return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold uppercase">Rejected</span>;
            default:
                return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-bold uppercase">Pending</span>;
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <i className="mdi mdi-bullhorn-outline mr-2 text-purple-600"></i>
                Ad Requests (বিজ্ঞাপন অনুরোধ)
            </h1>

            {/* Filter Tabs */}
            <div className="flex border-b border-gray-200 mb-6 space-x-2 overflow-x-auto">
                {['all', 'pending', 'approved', 'rejected'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`py-2 px-4 text-sm font-bold capitalize whitespace-nowrap transition-colors ${
                            activeTab === tab 
                            ? 'text-purple-600 border-b-2 border-purple-600' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        {tab} <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5 ml-1 font-normal">
                             {tab === 'all' ? adRequests.length : adRequests.filter(r => r.status === tab).length}
                        </span>
                    </button>
                ))}
            </div>

            <div className="overflow-x-auto min-h-[400px]">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-100 border-b">
                            <th className="p-4 font-semibold text-sm">Date</th>
                            <th className="p-4 font-semibold text-sm">User</th>
                            <th className="p-4 font-semibold text-sm">Ad Details</th>
                            <th className="p-4 font-semibold text-sm">Banner</th>
                            <th className="p-4 font-semibold text-sm">Status</th>
                            <th className="p-4 font-semibold text-sm text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedRequests.length === 0 ? (
                             <tr>
                                <td colSpan={6} className="p-8 text-center text-gray-400">
                                    No {activeTab !== 'all' ? activeTab : ''} requests found.
                                </td>
                            </tr>
                        ) : (
                            sortedRequests.map(request => (
                                <tr key={request.id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="p-4 text-xs text-gray-600 whitespace-nowrap">{request.submittedDate}</td>
                                    <td className="p-4">
                                        <div className="font-bold text-sm text-gray-800">{request.userName}</div>
                                        <div className="text-xs text-gray-500">ID: {request.userId}</div>
                                    </td>
                                    <td className="p-4 max-w-xs">
                                        <div className="font-bold text-sm text-purple-700 truncate">{request.title}</div>
                                        <div className="text-xs text-blue-600 truncate mb-1">
                                            <a href={request.targetUrl} target="_blank" rel="noreferrer" className="hover:underline">
                                                {request.targetUrl}
                                            </a>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="relative group w-20 h-12 bg-gray-100 rounded border flex items-center justify-center overflow-hidden">
                                            <img 
                                                src={request.bannerImageDataUrl} 
                                                alt="Ad Banner" 
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        {getStatusBadge(request.status)}
                                    </td>
                                    <td className="p-4 text-center">
                                        <div className="flex justify-center space-x-2">
                                            {/* View Details */}
                                            <button 
                                                onClick={() => setViewingRequest(request)}
                                                className="bg-blue-100 text-blue-600 p-1.5 rounded hover:bg-blue-200 transition-colors"
                                                title="View Details"
                                            >
                                                <i className="mdi mdi-eye text-lg"></i>
                                            </button>

                                            {/* Quick Actions for Pending */}
                                            {request.status === 'pending' && (
                                                <>
                                                    <button 
                                                        onClick={() => updateAdRequestStatus(request.id, 'approved')}
                                                        className="bg-green-100 text-green-600 p-1.5 rounded hover:bg-green-200 transition-colors"
                                                        title="Approve"
                                                    >
                                                        <i className="mdi mdi-check text-lg"></i>
                                                    </button>
                                                    <button 
                                                        onClick={() => updateAdRequestStatus(request.id, 'rejected')}
                                                        className="bg-red-100 text-red-600 p-1.5 rounded hover:bg-red-200 transition-colors"
                                                        title="Reject"
                                                    >
                                                        <i className="mdi mdi-close text-lg"></i>
                                                    </button>
                                                </>
                                            )}

                                            {/* Delete Button */}
                                            <button 
                                                onClick={() => setRequestToDelete(request)}
                                                className="bg-gray-100 text-gray-500 p-1.5 rounded hover:bg-red-100 hover:text-red-600 transition-colors"
                                                title="Delete Request"
                                            >
                                                <i className="mdi mdi-delete text-lg"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <AdRequestDetailsModal 
                request={viewingRequest}
                isOpen={!!viewingRequest}
                onClose={() => setViewingRequest(null)}
                onUpdateStatus={updateAdRequestStatus}
                onDelete={(id) => {
                    setViewingRequest(null);
                    setRequestToDelete(adRequests.find(r => r.id === id) || null);
                }}
            />

            <DeleteConfirmationModal 
                isOpen={!!requestToDelete}
                onClose={() => setRequestToDelete(null)}
                onConfirm={handleConfirmDelete}
                title="Delete Ad Request"
                message="Are you sure you want to delete this ad request? This action cannot be undone."
            />
        </div>
    );
};

export default AdRequestsPage;