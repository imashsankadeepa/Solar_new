import React from 'react';

export function CoverPage({ register, errors }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Cover Page</h2>
      <div className="mb-6 flex justify-center">
        <img
          src="/image1.jpg"
          alt="Vista Solar Energy Logo"
          className="h-32 object-contain"
        />
      </div>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold">SOLAR SYSTEM PROPOSAL</h3>
      </div>
      <div className="mb-6 flex justify-center">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <img
              src="/image1.jpg"
              alt="Huawei"
              className="h-8 mx-auto object-contain"
            />
            <span>HUAWEI</span>
          </div>
          <div className="text-center">
            <img
              src="/image1.jpg"
              alt="Deye"
              className="h-8 mx-auto object-contain"
            />
            <span>Deye</span>
          </div>
          <div className="text-center">
            <img
              src="/image1.jpg"
              alt="Growatt"
              className="h-8 mx-auto object-contain"
            />
            <span>Growatt</span>
          </div>
        </div>
      </div>
      <div className="text-center mb-6">
        <p className="font-semibold">VISTA SOLAR ENERGY (PVT) LTD.</p>
        <p>Sustainable Energy Authority Reg No: S01009</p>
        <p>No. 121, 1st Floor, St. Joseph Street Negombo, Sri Lanka</p>
        <p>www.agrovista.online</p>
      </div>
      <div className="form-group">
        <label className="block text-gray-700 mb-2">Company Website</label>
        <input
          type="text"
          {...register('companyWebsite', { required: true })}
          defaultValue="www.agrovista.online"
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        {errors.companyWebsite && (
          <span className="text-red-500 text-sm">This field is required</span>
        )}
      </div>
    </div>
  );
}