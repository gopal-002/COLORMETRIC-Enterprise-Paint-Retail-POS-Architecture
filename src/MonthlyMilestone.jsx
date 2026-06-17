import React, { useState, useEffect } from 'react';

const MonthlyMilestone = () => {
  // --- FIX: Lazy Initializer ---
  // This reads the data IMMEDIATELY when the state is created, 
  // preventing the "empty array overwrite" bug.
  const [months, setMonths] = useState(() => {
    const saved = localStorage.getItem('shop_milestones_2026');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedMonth, setSelectedMonth] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newMonthName, setNewMonthName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");

  // --- 1. SYNC SELECTED MONTH ---
  // If the 'months' array changes (like adding a bill in the calculator),
  // we update the selectedMonth view so the new data shows up.
  useEffect(() => {
    if (selectedMonth) {
      const updated = months.find(m => m.id === selectedMonth.id);
      if (updated) setSelectedMonth(updated);
    }
  }, [months]);

  // --- 2. PERSISTENCE GUARD ---
  const updateAndPersist = (updatedList) => {
    localStorage.setItem('shop_milestones_2026', JSON.stringify(updatedList));
    setMonths(updatedList);
  };

  const handleCreateMonth = () => {
    if (!newMonthName) return;
    const newMonth = {
      id: Date.now(),
      name: newMonthName.toUpperCase(),
      year: 2026,
      entries: []
    };
    const newList = [...months, newMonth];
    updateAndPersist(newList); 
    setNewMonthName("");
    setShowCreateModal(false);
  };

  const handleUpdateName = () => {
    if (!editName) return;
    const newList = months.map(m => 
      m.id === selectedMonth.id ? { ...m, name: editName.toUpperCase() } : m
    );
    updateAndPersist(newList);
    setIsEditing(false);
  };

  const handleDeleteMonth = (id, name) => {
    const confirmDelete = window.confirm(`⚠️ DELETE "${name}"?\n\nThis will permanently delete all records for this month.`);
    if (confirmDelete) {
      const secondConfirm = window.confirm(`Final Check: Are you sure you want to delete ${name}?`);
      if (secondConfirm) {
        const newList = months.filter(m => m.id !== id);
        updateAndPersist(newList);
        setSelectedMonth(null);
      }
    }
  };

  const calculateMonthlyTotal = (entries) => {
    return entries.reduce((acc, entry) => acc + (Number(entry.qty) * Number(entry.price)), 0);
  };

  const calculateYearlyTotal = () => {
    return months.reduce((acc, m) => acc + calculateMonthlyTotal(m.entries), 0);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-10 font-sans">
      <div className="print:hidden">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">2026 Sales Milestones</h1>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg"
          >
            + Add Month
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-10">
          {months.map((m) => (
            <button
              key={m.id}
              onClick={() => { setSelectedMonth(m); setIsEditing(false); }}
              className={`px-6 py-3 rounded-lg font-bold border-2 transition-all ${
                selectedMonth?.id === m.id 
                ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                : 'border-gray-200 text-gray-600 hover:border-blue-400'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      {selectedMonth ? (
        <div id="printable-area" className="bg-white">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b-2 pb-4">
            <div className="text-center md:text-left">
              {isEditing ? (
                <div className="flex gap-2 print:hidden">
                  <input 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)}
                    className="border-2 border-blue-500 p-2 rounded uppercase font-bold outline-none"
                  />
                  <button onClick={handleUpdateName} className="bg-green-500 text-white px-4 rounded font-bold">SAVE</button>
                  <button onClick={() => setIsEditing(false)} className="bg-gray-200 px-4 rounded font-bold">✕</button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-blue-900 print:text-black">
                    Statement of Accounts - {selectedMonth.name} 2026
                  </h2>
                  <button 
                    onClick={() => { setIsEditing(true); setEditName(selectedMonth.name); }}
                    className="print:hidden text-gray-400 hover:text-blue-600 text-sm font-bold underline"
                  >
                    Edit Name
                  </button>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleDeleteMonth(selectedMonth.id, selectedMonth.name)}
              className="print:hidden bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-600 hover:text-white transition-all"
            >
              Delete Month
            </button>
          </div>
          
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100 print:bg-white">
                <th className="border border-gray-300 p-3 text-left">S.NO</th>
                <th className="border border-gray-300 p-3 text-left">BILL NO</th>
                <th className="border border-gray-300 p-3 text-left">DATE</th>
                <th className="border border-gray-300 p-3 text-left">PRODUCT</th>
                <th className="border border-gray-300 p-3 text-right">QTY</th>
                <th className="border border-gray-300 p-3 text-right">PRICE</th>
                <th className="border border-gray-300 p-3 text-right">SUBTOTAL</th>
              </tr>
            </thead>
            <tbody>
              {selectedMonth.entries.map((entry, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-3">{index + 1}</td>
                  <td className="border border-gray-300 p-3 font-mono">{entry.billNo}</td>
                  <td className="border border-gray-300 p-3">{entry.date}</td>
                  <td className="border border-gray-300 p-3 font-medium">{entry.productName}</td>
                  <td className="border border-gray-300 p-3 text-right">{entry.qty}</td>
                  <td className="border border-gray-300 p-3 text-right">₹{entry.price}</td>
                  <td className="border border-gray-300 p-3 text-right font-bold text-blue-700 print:text-black">
                    ₹{(entry.qty * entry.price).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-between items-center p-6 bg-gray-900 text-white rounded-lg print:bg-white print:text-black print:border-t-2 print:border-black">
            <span className="text-xl font-bold">TOTAL MONTHLY REVENUE:</span>
            <span className="text-3xl font-black text-yellow-400 print:text-black">
              ₹{calculateMonthlyTotal(selectedMonth.entries).toFixed(2)}
            </span>
          </div>

          <button 
            onClick={handlePrint}
            className="mt-8 w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 print:hidden"
          >
            🖨️ PRINT {selectedMonth.name} SALES REPORT
          </button>
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400 print:hidden">
          Select a month to view entries
        </div>
      )}

      {/* Yearly Summary Footer */}
      <div className="mt-20 border-t-4 border-double border-gray-800 pt-10 print:hidden">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row justify-between items-center">
          <div>
            <h3 className="text-2xl font-light opacity-80 uppercase tracking-widest">Yearly Performance</h3>
            <p className="text-5xl font-black mt-2">FISCAL YEAR 2026</p>
          </div>
          <div className="text-right mt-6 md:mt-0">
            <p className="text-xl opacity-70">Total Revenue Generated</p>
            <p className="text-6xl font-black text-green-400">₹{calculateYearlyTotal().toFixed(2)}</p>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm print:hidden">
          <div className="bg-white p-8 rounded-2xl w-96">
            <h4 className="text-2xl font-bold mb-6">Create New Month</h4>
            <input 
              type="text" 
              className="w-full border-2 border-gray-200 p-4 rounded-xl mb-6 focus:border-blue-500 outline-none transition-all uppercase"
              placeholder="e.g. JANUARY"
              value={newMonthName}
              onChange={(e) => setNewMonthName(e.target.value)}
            />
            <div className="flex gap-4">
              <button onClick={handleCreateMonth} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">SAVE</button>
              <button onClick={() => setShowCreateModal(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">CANCEL</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-area, #printable-area * { visibility: visible; }
          #printable-area { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default MonthlyMilestone;