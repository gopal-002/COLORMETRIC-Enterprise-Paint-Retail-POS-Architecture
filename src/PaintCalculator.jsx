import { useState, useEffect } from 'react';

function PaintCalculator() {
  // --- FIX 1: Lazy Initializer for History ---
  // This ensures history is loaded instantly on page boot
  const [history, setHistory] = useState(() => {
    const savedData = JSON.parse(localStorage.getItem('shop_milestones_2026') || "[]");
    const allEntries = savedData.flatMap(month => month.entries).reverse();
    return allEntries.slice(0, 5);
  });

  const [items, setItems] = useState([{ productName: "", qty: 1, unit: "L", price: 0 }]);
  const [gstRate, setGstRate] = useState(18);
  const [billNo, setBillNo] = useState("");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    setBillNo("BILL-" + Math.floor(Math.random() * 1000000));
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  // Helper to refresh history from storage
  const refreshHistory = () => {
    const savedData = JSON.parse(localStorage.getItem('shop_milestones_2026') || "[]");
    const allEntries = savedData.flatMap(month => month.entries).reverse();
    setHistory(allEntries.slice(0, 5));
  };

  const addItem = () => {
    setItems([...items, { productName: "", qty: 1, unit: "L", price: 0 }]);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const removeItem = (index) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const subtotal = items.reduce((acc, item) => {
    const itemTotal = item.unit === "L" ? (item.qty * item.price) : item.price;
    return acc + itemTotal;
  }, 0);

  const gstAmount = (subtotal * gstRate) / 100;
  const grandTotal = subtotal + gstAmount;

  const handleSaveAndPrint = () => {
    const savedData = JSON.parse(localStorage.getItem('shop_milestones_2026') || "[]");
    
    if (savedData.length === 0) {
      alert("Please go to 'Monthly Milestones' and create a Month entry first!");
      return;
    }

    const latestMonthIndex = savedData.length - 1;
    const targetMonth = savedData[latestMonthIndex];

    if (targetMonth.entries.length >= 31) {
      alert(`The current month "${targetMonth.name}" is full (31/31 entries). Please create a new month in Milestones!`);
      return;
    }

    const newEntry = {
      billNo: billNo,
      date: currentDate,
      productName: items.length > 1 ? `${items[0].productName} (+${items.length - 1} more)` : items[0].productName,
      qty: items.reduce((sum, i) => sum + i.qty, 0),
      price: items.length > 0 ? (grandTotal / items.reduce((sum, i) => sum + i.qty, 0)) : 0, 
      total: grandTotal
    };

    savedData[latestMonthIndex].entries.push(newEntry);
    
    // --- FIX 2: Explicit Write to Storage ---
    localStorage.setItem('shop_milestones_2026', JSON.stringify(savedData));
    
    refreshHistory();
    
    alert(`Bill Saved to ${targetMonth.name} (${targetMonth.entries.length}/31 entries)`);

    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="p-4 md:p-8 bg-slate-100 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* INPUT SECTION */}
        <div className="w-full lg:w-2/5 bg-white p-6 rounded-xl shadow-md border print:hidden">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h2 className="font-bold text-xl text-slate-800 tracking-tight">Order Items</h2>
            <button onClick={addItem} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-sm">
              + Add Product
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {items.map((item, index) => (
              <div key={index} className="p-4 border rounded-lg bg-slate-50 relative border-slate-200">
                <button onClick={() => removeItem(index)} className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-xs shadow-md flex items-center justify-center hover:bg-red-600"> ✕ </button>
                
                <input 
                  type="text" placeholder="Product Name" value={item.productName}
                  onChange={(e) => updateItem(index, 'productName', e.target.value)}
                  className="w-full border p-2 rounded mb-3 outline-none focus:ring-2 focus:ring-blue-400"
                />
                
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col">
                    <input type="number" placeholder="Qty" value={item.qty}
                      onChange={(e) => updateItem(index, 'qty', Number(e.target.value))}
                      className="border p-2 rounded-t outline-none focus:border-blue-500" />
                    <select value={item.unit} onChange={(e) => updateItem(index, 'unit', e.target.value)}
                      className="border border-t-0 p-1 text-[10px] font-bold bg-slate-200 rounded-b cursor-pointer uppercase">
                      <option value="L">Litre (L)</option>
                      <option value="ml">Milli (ml)</option>
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <input type="number" placeholder={item.unit === "L" ? "Price/L" : "Flat Price"}
                      onChange={(e) => updateItem(index, 'price', Number(e.target.value))}
                      className="border p-2 rounded outline-none focus:border-blue-500" />
                    <span className="text-[9px] text-gray-500 mt-1 uppercase font-bold tracking-tighter">
                        {item.unit === "L" ? "Rate Per L" : "Fixed Pack Price"}
                    </span>
                  </div>

                  <div className="text-right p-2 font-bold text-slate-800 self-start text-sm">
                    ₹{item.unit === "L" ? (item.qty * item.price).toFixed(2) : item.price.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
            
            <div className="border-t pt-4">
              <label className="text-xs font-bold text-gray-400 uppercase">Tax Rate (GST %)</label>
              <input type="number" value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))} className="w-full border p-2 rounded mt-1 font-bold text-slate-700" />
            </div>
          </div>
        </div>

        {/* RECEIPT PREVIEW */}
        <div id="printable-receipt" className="w-full lg:w-3/5 bg-white p-6 md:p-10 shadow-2xl border border-gray-300 font-mono print:w-[80mm] print:p-2 print:shadow-none print:border-none mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black uppercase tracking-tighter">Royal Paints</h1>
            <p className="text-[11px] text-gray-500 uppercase tracking-widest mt-3">NO: 670/4, Opposite to Sri Mahalakshmi Lodge,</p>
            <p className="text-[11px] text-gray-500 uppercase tracking-widest">Thirunelvali Bypass, Kovilpatti HO - 628501, Tamil Nadu.</p>
          </div>

          <div className="flex justify-between text-[10px] mb-4 border-b border-dashed border-black pb-2">
            <span><strong>INV:</strong> {billNo}</span>
            <span><strong>DATE:</strong> {currentDate}</span>
          </div>

          <table className="w-full text-left text-[11px] mb-8">
            <thead className="border-b border-black">
              <tr>
                <th className="py-2">DESC</th>
                <th className="py-2">QTY</th>
                <th className="py-2 text-right">RATE</th>
                <th className="py-2 text-right">TOTAL</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="py-3 uppercase font-bold max-w-[100px] truncate">{item.productName || "Product"}</td>
                  <td className="py-3">{item.qty} {item.unit}</td>
                  <td className="py-3 text-right text-[10px]">
                    {item.unit === "L" ? `₹${item.price}` : `Flat`}
                  </td>
                  <td className="py-3 text-right font-bold">
                    ₹{item.unit === "L" ? (item.qty * item.price).toFixed(2) : item.price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex flex-col items-end gap-1 border-t border-black pt-4">
            <div className="flex justify-between w-48 text-[10px]"><span>SUBTOTAL:</span> <span>₹{subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between w-48 text-[10px]"><span>GST ({gstRate}%):</span> <span>₹{gstAmount.toFixed(2)}</span></div>
            <div className="flex justify-between w-48 text-lg font-black border-t-2 border-black mt-2 pt-2">
                <span>TOTAL:</span> <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={handleSaveAndPrint} 
            className="mt-10 w-full bg-slate-900 text-white py-4 font-bold print:hidden hover:bg-black transition-all rounded-lg"
          >
            CONFIRM & PRINT BILL
          </button>
        </div>
      </div>

      {/* HISTORY SECTION */}
      <div className="max-w-7xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border print:hidden">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          📊 Last 5 Transactions (LocalStorage)
        </h3>
        <div className="grid grid-cols-3 gap-4 text-[11px] font-bold bg-slate-100 p-3 rounded-t">
            <span>Bill Number</span><span>Date</span><span className="text-right">Total Amount</span>
        </div>
        {history.length > 0 ? history.map((h, idx) => (
            <div key={idx} className="grid grid-cols-3 gap-4 text-[11px] p-3 border-b hover:bg-slate-50 transition-colors">
                <span className="font-mono text-blue-600">{h.billNo}</span>
                <span className="text-gray-500">{h.date}</span>
                <span className="text-right font-bold text-green-700">₹{h.total?.toFixed(2)}</span>
            </div>
        )) : <p className="text-center p-4 text-gray-400">No recent transactions</p>}
      </div>
    </div>
  );
}

export default PaintCalculator;