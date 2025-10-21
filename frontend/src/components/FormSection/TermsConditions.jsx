import React from 'react';

export function TermsConditions({ register, errors }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Terms & Conditions</h2>
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Warranty Terms</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-1">PV Module Warranty</label>
            <input
              type="text"
              {...register('pvModuleWarranty')}
              defaultValue="12 Years (Product), 25 years (Performance)"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Inverter Warranty</label>
            <input
              type="text"
              {...register('inverterWarranty')}
              defaultValue="10 Years"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-1">Service</label>
            <input
              type="text"
              {...register('serviceWarranty')}
              defaultValue="1 Service Free"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Insurance</label>
            <input
              type="text"
              {...register('insuranceWarranty')}
              defaultValue="1 Years Free Insurance"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-1">
              Aluminum Components
            </label>
            <input
              type="text"
              {...register('aluminumWarranty')}
              defaultValue="5 Years"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Switchgears</label>
            <input
              type="text"
              {...register('switchgearsWarranty')}
              defaultValue="1 years against manufacturing defects"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-1">Wiring</label>
            <input
              type="text"
              {...register('wiringWarranty')}
              defaultValue="5 Years"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        </div>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Disclaimer</h3>
        <textarea
          {...register('disclaimer')}
          defaultValue="This warranty includes all defect of design, Components and manufacturing. Excluded from warranty are damages due to:
• Breaking the product Seal (Opening the casing) without proper approval.
• Unauthorized Modifications, changes or attempted repairs.
• Incorrect use or inappropriate operation.
• Force majeure (e.g., lightening, Thunder, overvoltage, storm, Fire)"
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        ></textarea>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">
          Delivery & Installation Period
        </h3>
        <input
          type="text"
          {...register('deliveryPeriod')}
          defaultValue="1 Week require to complete the installation"
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>
    </div>
  );
}