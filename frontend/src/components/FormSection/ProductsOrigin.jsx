import React from 'react';

export function ProductsOrigin({ register, errors }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Products & Origin</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left">
                Product
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Brand
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">
                Solar PV Module
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register('solarPVModuleBrand')}
                    defaultValue="Jinko Solar"
                    className="px-2 py-1 border border-gray-300 rounded mb-1"
                  />
                </div>
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register('solarPVModuleOrigin')}
                    defaultValue="Country of Origin: China"
                    className="px-2 py-1 border border-gray-300 rounded mb-1"
                  />
                  <input
                    type="text"
                    {...register('solarPVModuleDesc')}
                    defaultValue="World No 1 Tier One Panel"
                    className="px-2 py-1 border border-gray-300 rounded"
                  />
                </div>
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">Inverter</td>
              <td className="border border-gray-300 px-4 py-2">
                <input
                  type="text"
                  {...register('inverterBrand')}
                  defaultValue="Goodwe"
                  className="px-2 py-1 border border-gray-300 rounded"
                />
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <input
                  type="text"
                  {...register('inverterOrigin')}
                  defaultValue="Country of Origin: China"
                  className="px-2 py-1 border border-gray-300 rounded"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">DC Cable</td>
              <td className="border border-gray-300 px-4 py-2">
                <input
                  type="text"
                  {...register('dcCableBrand')}
                  defaultValue="Lapp/KBE"
                  className="px-2 py-1 border border-gray-300 rounded"
                />
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register('dcCableOrigin')}
                    defaultValue="Country of Origin: Germany"
                    className="px-2 py-1 border border-gray-300 rounded mb-1"
                  />
                  <input
                    type="text"
                    {...register('dcCableDesc')}
                    defaultValue="The Worry-Free Cable Experience"
                    className="px-2 py-1 border border-gray-300 rounded"
                  />
                </div>
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">AC Cable</td>
              <td className="border border-gray-300 px-4 py-2">
                <input
                  type="text"
                  {...register('acCableBrand')}
                  defaultValue="ACL"
                  className="px-2 py-1 border border-gray-300 rounded"
                />
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <div className="flex flex-col">
                  <input
                    type="text"
                    {...register('acCableOrigin')}
                    defaultValue="Country of Origin: Sri Lanka"
                    className="px-2 py-1 border border-gray-300 rounded mb-1"
                  />
                  <input
                    type="text"
                    {...register('acCableDesc')}
                    defaultValue="Leading Cable Manufacturer in Sri Lanka"
                    className="px-2 py-1 border border-gray-300 rounded"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}