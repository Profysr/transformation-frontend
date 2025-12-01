// src/pages/HomePage.jsx
import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';

const HomePage = ({ onAddNew, onEdit }) => {
  // Sample data - replace with actual API data
  const [configurations, setConfigurations] = useState([
    {
      id: 1,
      institution: 'Bolton Medical Centre',
      letterTypeFrom: 'Discharge Letter',
      letterTypeTo: 'Discharge Summary/Report',
      docmanFolder: 'Discharge Summary',
      department: '-',
      addCodes: false,
      enableForwarding: true,
      forwardingTo: 'Coding',
      finalisationMethod: 'Save'
    },
    {
      id: 2,
      institution: 'Bolton Medical Centre',
      letterTypeFrom: 'CAMHS',
      letterTypeTo: 'CAMHS',
      docmanFolder: '4. Mental Health',
      department: 'Mental Health',
      addCodes: false,
      enableForwarding: true,
      forwardingTo: 'Coding',
      finalisationMethod: 'Save'
    },
    {
      id: 3,
      institution: 'Bolton Medical Centre',
      letterTypeFrom: 'Cancer Screening',
      letterTypeTo: 'Result',
      docmanFolder: 'Screening',
      department: '-',
      addCodes: false,
      enableForwarding: true,
      forwardingTo: 'Coding',
      finalisationMethod: 'Save'
    },
    {
      id: 4,
      institution: 'Bolton Medical Centre',
      letterTypeFrom: 'Clinic Letter',
      letterTypeTo: 'Clinical Letter',
      docmanFolder: 'Clinical Report',
      department: '-',
      addCodes: false,
      enableForwarding: true,
      forwardingTo: 'Coding',
      finalisationMethod: 'Save'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState('All');
  const [selectedLetterType, setSelectedLetterType] = useState('All');
  const [selectedRows, setSelectedRows] = useState([]);

  // Get unique institutions and letter types for filters
  const institutions = ['All', ...new Set(configurations.map(c => c.institution))];
  const letterTypes = ['All', ...new Set(configurations.map(c => c.letterTypeFrom))];

  // Filter configurations
  const filteredConfigurations = configurations.filter(config => {
    const matchesSearch = config.letterTypeFrom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         config.institution.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInstitution = selectedInstitution === 'All' || config.institution === selectedInstitution;
    const matchesLetterType = selectedLetterType === 'All' || config.letterTypeFrom === selectedLetterType;
    
    return matchesSearch && matchesInstitution && matchesLetterType;
  });

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(filteredConfigurations.map(c => c.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this configuration?')) {
      setConfigurations(prev => prev.filter(c => c.id !== id));
      console.log('Deleted configuration:', id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Select Custom Letter Mapping to change</h1>
            <p className="text-gray-600 mt-1">Manage your letter processing configurations</p>
          </div>
          <button
            onClick={onAddNew}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all flex items-center gap-2 shadow-sm"
          >
            <Plus size={20} />
            ADD CUSTOM LETTER MAPPING
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by institution or letter type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg transition-all">
              Search
            </button>
          </div>

          {/* Action and Filters Row */}
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <select className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>---------</option>
                <option>Delete selected</option>
                <option>Export selected</option>
              </select>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition-all">
                Go
              </button>
              <span className="text-sm text-gray-600">
                {selectedRows.length} of {filteredConfigurations.length} selected
              </span>
            </div>
          </div>
        </div>

        {/* Filters Sidebar */}
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <div className="w-64 bg-blue-600 rounded-lg p-6 space-y-4">
            <h3 className="text-white font-semibold text-lg">FILTER</h3>
            
            <div className="space-y-3">
              <label className="flex items-center text-white text-sm cursor-pointer">
                <input type="checkbox" className="mr-2 rounded" defaultChecked />
                Show counts
              </label>
            </div>

            <div className="space-y-2">
              <p className="text-white font-medium text-sm">By Institution</p>
              <select
                value={selectedInstitution}
                onChange={(e) => setSelectedInstitution(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {institutions.map(inst => (
                  <option key={inst} value={inst}>{inst}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <p className="text-white font-medium text-sm">By Letter Type From</p>
              <select
                value={selectedLetterType}
                onChange={(e) => setSelectedLetterType(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {letterTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Main Table */}
          <div className="flex-1 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input
                        type="checkbox"
                        onChange={handleSelectAll}
                        checked={selectedRows.length === filteredConfigurations.length && filteredConfigurations.length > 0}
                        className="rounded"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">INST</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Letter Type From</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Letter Type To</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Docman Folder</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Add Codes</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Enable Forwarding</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Forwarding To</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Finalisation Method</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredConfigurations.map((config) => (
                    <tr 
                      key={config.id} 
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(config.id)}
                          onChange={() => handleSelectRow(config.id)}
                          className="rounded"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <button 
                          onClick={() => onEdit(config)}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          {config.institution}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.letterTypeFrom}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.letterTypeTo}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.docmanFolder}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.department}</td>
                      <td className="px-4 py-3 text-center">
                        {config.addCodes ? (
                          <CheckCircle size={18} className="text-green-600 inline" />
                        ) : (
                          <XCircle size={18} className="text-red-600 inline" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {config.enableForwarding ? (
                          <CheckCircle size={18} className="text-green-600 inline" />
                        ) : (
                          <XCircle size={18} className="text-red-600 inline" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.forwardingTo || '-'}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{config.finalisationMethod}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => onEdit(config)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} className="text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleDelete(config.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} className="text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredConfigurations.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No configurations found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;