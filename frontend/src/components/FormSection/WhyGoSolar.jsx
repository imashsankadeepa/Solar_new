import React from 'react';

export function WhyGoSolar({ register, errors }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Solar Proposal</h2>
      <div className="mb-4">
        <input
          type="text"
          {...register('solarProposalSubtitle')}
          defaultValue="SYSTEM SIZE IS DETERMINED BASED ON ENERGY CONSUMPTION AND PUC AGREEMENT"
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
        />
      </div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Why Go Solar?</h3>
        <div className="mb-4 flex items-start">
          <div className="bg-red-500 text-white p-3 mr-4 rounded">
            <span className="text-xl">$</span>
          </div>
          <div>
            <input
              type="text"
              {...register('saveMoneyTitle')}
              defaultValue="Save Money"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('saveMoneyDescription')}
              defaultValue="Solar energy is cheaper than fossil fuels. You will save on your electricity bill immediately by going solar."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
        <div className="mb-4 flex items-start">
          <div className="bg-teal-500 text-white p-3 mr-4 rounded">
            <span className="text-xl">🌿</span>
          </div>
          <div>
            <input
              type="text"
              {...register('helpEnvironmentTitle')}
              defaultValue="Help the Environment"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('helpEnvironmentDescription')}
              defaultValue="Solar creates 91% less CO2 than natural gas and 96% less CO2 than coal."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
        <div className="mb-4 flex items-start">
          <div className="bg-green-500 text-white p-3 mr-4 rounded">
            <span className="text-xl">⚙️</span>
          </div>
          <div>
            <input
              type="text"
              {...register('controlCostsTitle')}
              defaultValue="Control Energy Costs"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('controlCostsDescription')}
              defaultValue="With solar you can secure predictable electricity costs for years to come."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Why VISTA SOLAR?</h3>
        <div className="mb-4 flex items-start">
          <div className="bg-teal-500 text-white p-3 mr-4 rounded">
            <span className="text-sm">
              25
              <br />
              YEARS
            </span>
          </div>
          <div>
            <input
              type="text"
              {...register('bestWarrantyTitle')}
              defaultValue="Best Warranty Ever"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('bestWarrantyDescription')}
              defaultValue="We offer the best warranty and performance guarantee—up to 25 years, or your money back."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
        <div className="mb-4 flex items-start">
          <div className="bg-purple-500 text-white p-3 mr-4 rounded">
            <span className="text-xl">🔧</span>
          </div>
          <div>
            <input
              type="text"
              {...register('installationTitle')}
              defaultValue="Hassle Free Installation"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('installationDescription')}
              defaultValue="We handle everything from inspection to installation, so you can simply watch your savings grow."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
        <div className="mb-4 flex items-start">
          <div className="bg-amber-500 text-white p-3 mr-4 rounded">
            <span className="text-xl">📊</span>
          </div>
          <div>
            <input
              type="text"
              {...register('monitoringTitle')}
              defaultValue="Energy Monitoring"
              className="w-full px-3 py-2 border border-gray-300 rounded mb-1 font-semibold"
            />
            <textarea
              {...register('monitoringDescription')}
              defaultValue="You can track exactly how much energy you produce every day with our online app."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              rows={2}
            ></textarea>
          </div>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm">
          For more information, please visit our website:
          <input
            type="text"
            {...register('websiteUrl')}
            defaultValue="www.agrovista.online"
            className="ml-2 px-3 py-1 border border-gray-300 rounded"
          />
        </p>
      </div>
    </div>
  );
}