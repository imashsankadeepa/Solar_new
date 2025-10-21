// src/pages/Admin/ProposalForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { CoverPage } from '../../components/FormSection/CoverPage';
import { ProductsOrigin } from '../../components/FormSection/ProductsOrigin';
import { Quotation } from '../../components/FormSection/Quotation';
import { TermsConditions } from '../../components/FormSection/TermsConditions';
import { WhyGoSolar } from '../../components/FormSection/WhyGoSolar';

function ProposalForm({ onSubmit }) {
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      companyWebsite: 'www.agrovista.online',
      solarPVModuleBrand: 'Jinko Solar',
      // ... other default values
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6">
      <CoverPage register={register} errors={errors} />
      <ProductsOrigin register={register} errors={errors} />
      <Quotation register={register} control={control} errors={errors} />
      <TermsConditions register={register} errors={errors} />
      <WhyGoSolar register={register} errors={errors} />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Generate PDF
      </button>
    </form>
  );
}

export default ProposalForm;