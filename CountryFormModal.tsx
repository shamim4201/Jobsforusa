import React, { useState, useEffect } from 'react';
import type { Country } from '../../types';

interface CountryFormModalProps {
    country: Country | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (country: Country) => void;
}

const CountryFormModal: React.FC<CountryFormModalProps> = ({ country, isOpen, onClose, onSave }) => {
    const isEditing = country !== null;
    // FIX: Add the 'flag' property to `initialFormData` to match the `Country` type.
    const initialFormData: Country = { id: 0, name: '', flag: '🌍' };
    const [formData, setFormData] = useState<Country>(country || initialFormData);

    useEffect(() => {
        setFormData(country || initialFormData);
    }, [country, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value } as Country));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800">{isEditing ? 'Edit Country' : 'Add New Country'}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <i className="mdi mdi-close text-2xl"></i>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Country Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CountryFormModal;