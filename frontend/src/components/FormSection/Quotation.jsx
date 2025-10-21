import React from 'react';

export function Quotation({ register, control, errors }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <div>
          <img
            src="/image1.jpg"
            alt="Vista Solar Energy Logo"
            className="h-16 object-contain"
          />
        </div>
        <div>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-1">
              Quotation No
            </label>
            <input
              type="text"
              {...register('quotationNo')}
              defaultValue="196/08-2025"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm mb-1">Date</label>
            <input
              type="text"
              {...register('quotationDate')}
              defaultValue="05/08/2025"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="border border-gray-300 p-3 rounded">
          <h3 className="font-semibold mb-2">Customer Details</h3>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-1">Name</label>
            <input
              type="text"
              {...register('customerName')}
              defaultValue="Mr. Manoj Sumudu"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-1">
              Address Line 1
            </label>
            <input
              type="text"
              {...register('customerAddressLine1')}
              defaultValue="No D 132 5 Magammana"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm mb-1">
              Address Line 2
            </label>
            <input
              type="text"
              {...register('customerAddressLine2')}
              defaultValue="Dehioowita"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
        </div>
        <div className="border border-gray-300 p-3 rounded">
          <h3 className="font-semibold mb-2">System Type</h3>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-1">AC NO</label>
            <input
              type="text"
              {...register('acNo')}
              defaultValue="CEB/L"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-1">Type</label>
            <input
              type="text"
              {...register('systemType')}
              defaultValue="ECO"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm mb-1">Category</label>
            <input
              type="text"
              {...register('systemCategory')}
              defaultValue="DOMESTIC/COMMERCIAL"
              className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
        </div>
      </div>
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold">QUOTATION</h3>
        <p className="font-semibold">
          DESIGN, SUPPLY & INSTALL OF GRID-TIE SOLAR PV SYSTEM
        </p>
      </div>
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Solar PV System Description</h4>
        <div className="border border-gray-300 p-3 rounded mb-4">
          <h5 className="font-semibold mb-2">Package includes</h5>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Solar PV Plant Capacity
              </label>
              <input
                type="text"
                {...register('solarPVCapacity')}
                defaultValue="40kW"
                className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Solar Module Capacity/Quantity
              </label>
              <input
                type="text"
                {...register('solarModuleDetails')}
                defaultValue="615Wp/66No's"
                className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Solar Inverter Capacity/Quantity
              </label>
              <input
                type="text"
                {...register('solarInverterDetails')}
                defaultValue="40kW/1No's"
                className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1">
                Monthly Generation (Average)
              </label>
              <input
                type="text"
                {...register('monthlyGeneration')}
                defaultValue="6000-5200kWh"
                className="w-full px-3 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
        </div>
        <h4 className="font-semibold mb-2">Solar On-grid System 40kw</h4>
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">
                DESCRIPTION
              </th>
              <th className="border border-gray-300 px-4 py-2 text-center w-24">
                QTY
              </th>
              <th className="border border-gray-300 px-4 py-2 text-right w-48">
                AMOUNT (LKR)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                Inverter Goodwe 40kw
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">1</td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Included
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                Solar panels Jinko Solar
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">66</td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Included
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                Balance of system
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">1</td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Included
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                Installation and testing
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Included
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">CEB Charges</td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Clearance Only
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Web Monitoring</td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                Included
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">
                The Price for the 40KW Solar System
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                <input
                  type="text"
                  {...register('solarSystemPrice')}
                  defaultValue="5,250,000.00"
                  className="w-full px-2 py-1 border border-gray-300 rounded text-right text-sm"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                The Price for the structure
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right">
                <input
                  type="text"
                  {...register('structurePrice')}
                  defaultValue="700,000.00"
                  className="w-full px-2 py-1 border border-gray-300 rounded text-right text-sm"
                />
              </td>
            </tr>
            <tr className="bg-gray-100">
              <td className="border border-gray-300 px-4 py-2 font-semibold">
                Total Price
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center"></td>
              <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                <input
                  type="text"
                  {...register('totalPrice')}
                  defaultValue="5,950,000.00"
                  className="w-full px-2 py-1 border border-gray-300 rounded text-right text-sm font-semibold"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="text-sm italic">
        <label className="block text-gray-700 text-sm mb-1">
          Validity Note
        </label>
        <textarea
          {...register('validityNote')}
          defaultValue="Validity: Due to current exchange rate fluctuations, This Commercial Offer shall be valid for a period of 14 days from the date of this document and thereafter the same shall be subject to reconfirmation by Vista Solar Energy (Pvt) Ltd."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
        ></textarea>
      </div>
    </div>
  );
}