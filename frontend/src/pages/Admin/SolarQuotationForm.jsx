import React, { useState } from "react";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { SaveIcon } from "lucide-react";
import design from '../../assets/design.webp'; // Company logo
import  deye from '../../assets/deye.webp'; // Deye logo
import  growatt from '../../assets/growatt.webp';
import  huawei from '../../assets/huawei.webp';
import './SolarQuotationForm.css' // Fixed CSS file name to match component

const SolarProposalForm = () => {
  const [formData, setFormData] = useState({
    // Company and quotation info
    quotationNo: "196/10-2025",
    quotationDate: "2025-10-13", // Updated to current date: October 13, 2025
    // Customer info
    customerName: "Mr. Manoj Sumudu",
    customerAddress: "No D 132 5 Magammana, Dehioowita.",
    // System details
    acType: "ECO",
    connectionType: "DOMESTIC/COMMERCIAL",
    solarPVPlantCapacity: "41",
    solarModuleCapacity: "615",
    solarModuleQuantity: "66",
    solarInverterCapacity: "40",
    solarInverterQuantity: "1",
    monthlyGeneration: "6000-5200",
    // Pricing - line items quantities only, prices included
    inverterQty: 1,
    panelQty: 66,
    bosQty: 1,
    installationQty: 1,
    cebQty: 1,
    monitoringQty: 1,
    // Line item amounts status
    inverterAmount: "Included",
    panelAmount: "Included",
    bosAmount: "Included",
    installationAmount: "Included",
    cebAmount: "Clearance",
    monitoringAmount: "Included",
    // Summary pricing
    systemPrice: "5250000.00",
    structurePrice: "700000.00",
    totalPrice: "5950000.00",
    systemQty: 1,
    structureQty: 1,
    // Brands (initialized for controlled selects and dynamic pricing)
    pvModuleBrand: "Jinko Solar",
    inverterBrand: "Goodwe",
    dcCableBrand: "Lapp/KBE",
    acCableBrand: "ACL",
    acSurgeBrand: "Schneider",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      // Sync component quantities to system description fields
      if (name === "panelQty") {
        updated.solarModuleQuantity = value;
      }
      if (name === "inverterQty") {
        updated.solarInverterQuantity = value;
      }

      // Recalculate total price whenever relevant fields change
      if (["systemPrice", "structurePrice", "systemQty", "structureQty"].includes(name)) {
        const systemPrice = parseFloat(updated.systemPrice) || 0;
        const structurePrice = parseFloat(updated.structurePrice) || 0;
        const systemQty = parseFloat(updated.systemQty) || 1;
        const structureQty = parseFloat(updated.structureQty) || 1;
        updated.totalPrice = (systemPrice * systemQty + structurePrice * structureQty).toFixed(2);
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Define sections by their IDs (excluding form-actions)
    const sectionSelectors = [
      '#header-section',
      '#why-solar-section',
      '#quotation-section',
      '#products-section',
      '#terms-section'
    ];

    let isFirstSection = true;
    let errors = [];

    for (const selector of sectionSelectors) {
      const section = document.querySelector(selector);
      if (!section) {
        errors.push(`Section ${selector} not found`);
        continue;
      }

      try {
        // Step 1: Temporarily replace form controls with static text to ensure values show in PDF
        const controls = section.querySelectorAll('input, select, textarea');
        const replacements = [];

        controls.forEach((control) => {
          const parent = control.parentNode;
          const value = control.value || control.textContent || ''; // For selects, use selected option text
          const staticElement = document.createElement('span');
          staticElement.textContent = value;
          staticElement.style.cssText = `
            font-family: inherit;
            font-size: inherit;
            color: inherit;
            background: transparent;
            border: none;
            padding: inherit;
            margin: inherit;
            display: inline-block;
            min-width: 100%;
          `;

          // Store for restoration
          replacements.push({
            parent,
            original: control,
            replacement: staticElement,
            nextSibling: control.nextSibling
          });

          // Replace in DOM
          parent.replaceChild(staticElement, control);
        });

        // Step 2: Capture the section now with static values
        const canvas = await html2canvas(section, { 
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          scrollX: 0,
          scrollY: 0,
          logging: false // Reduce noise
        });

        // Step 3: Restore original controls
        replacements.forEach(({ parent, original, replacement, nextSibling }) => {
          parent.replaceChild(original, replacement);
        });

        const imgData = canvas.toDataURL("image/png");
        
        // Calculate dimensions maintaining aspect ratio, fitting to page width first
        let imgWidth = pdfWidth;
        let imgHeight = (canvas.height * imgWidth) / canvas.width;

        // Scale down if too tall for the page
        if (imgHeight > pdfHeight) {
          const scale = pdfHeight / imgHeight;
          imgWidth *= scale;
          imgHeight = pdfHeight;
        }

        // Add a new page before each section except the first
        if (!isFirstSection) {
          pdf.addPage();
        }
        isFirstSection = false;

        // Position: center horizontally and vertically (or top if full height)
        const xPosition = (pdfWidth - imgWidth) / 2;
        const yPosition = imgHeight < pdfHeight ? (pdfHeight - imgHeight) / 2 : 0;
        
        pdf.addImage(imgData, "PNG", xPosition, yPosition, imgWidth, imgHeight);

      } catch (error) {
        console.error(`Failed to capture section ${selector}:`, error);
        errors.push(`Failed to capture ${selector}`);
      }
    }

    // Fallback filename if customerName is missing
    const customerName = formData?.customerName || `Proposal_${new Date().toISOString().split('T')[0]}`;
    pdf.save(`SolarProposal_${customerName}.pdf`);

    if (errors.length > 0) {
      alert(`⚠️ PDF downloaded, but errors occurred:\n${errors.join('\n')}`);
    } else {
      alert("✅ Proposal PDF downloaded successfully!");
    }
  };

  return (
    <div className="solar-proposal-form-container">
      <form onSubmit={handleSubmit} className="solar-proposal-form">
        {/* Header Section */}
        <div id="header-section" className="form-header">
          {/* Company Logo */}
          <div className="company-logo">
            <img 
              src={design} 
              alt="Vista Solar Energy Logo" 
              className="logo-image"
            />
          </div>

          {/* Main Title */}
          <div className="main-title">
            <h2>SOLAR SYSTEM PROPOSAL</h2>
          </div>
{/* Partner Logos */}
<div className="partner-logos">
  <img 
    className="partner-logo huawei-logo" 
    src={huawei}
    alt="Huawei"
    style={{
      width: '120px',
      height: '60px'
    }}
  />
  <img 
    className="partner-logo deye-logo" 
    src={deye}
    alt="Deye"
    style={{
      width: '120px',
      height: '60px'
    }}
  />
  <img 
    className="partner-logo growatt-logo" 
    src={growatt}
    alt="Growatt"
    style={{
      width: '120px',
      height: '60px'
    }}
  />
</div>

          {/* Company Branding */}
          <div className="company-branding">
            <h3>VISTA SOLAR ENERGY (PVT) LTD.</h3>
            <p>GROW WITH NATURE</p>
          </div>

          {/* Contact Information */}
          <div className="contact-info">
            <p>Sustainable Energy Authority Reg No: S01009</p>
            <p>No. 121, 1st Floor, St. Joseph Street, Negombo, Sri Lanka</p>
            <p>www.agrovista.online</p>
          </div>
        </div>
        {/* Header Section End */} 

        {/* Why Go Solar Section */}
        <div id="why-solar-section" className="form-section">
          <h2>Why Go Solar?</h2>
          <div className="benefits-container">
            <div className="benefit-item">
              <div className="benefit-icon money-icon">$</div>
              <div className="benefit-content">
                <h4>Save Money</h4>
                <p>Solar energy is cheaper than fossil fuels. You will save on your electricity bill immediately by going solar.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon environment-icon">🌿</div>
              <div className="benefit-content">
                <h4>Help the Environment</h4>
                <p>Solar creates 91% less CO2 than natural gas and 96% less CO2 than coal.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon control-icon">⚙️</div>
              <div className="benefit-content">
                <h4>Control Energy Costs</h4>
                <p>With solar you can secure predictable electricity costs for years to come.</p>
              </div>
            </div>
          </div>
          <h2>Why VISTA SOLAR?</h2>
          <div className="benefits-container">
            <div className="benefit-item">
              <div className="benefit-icon warranty-icon">25</div>
              <div className="benefit-content">
                <h4>Best Warranty Ever</h4>
                <p>We offer the best warranty and performance guarantee—up to 25 years, or your money back.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon installation-icon">🔧</div>
              <div className="benefit-content">
                <h4>Hassle Free Installation</h4>
                <p>We handle everything from inspection to installation, so you can simply watch your savings grow.</p>
              </div>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon monitoring-icon">📊</div>
              <div className="benefit-content">
                <h4>Energy Monitoring</h4>
                <p>You can track exactly how much energy you produce every day with our online app.</p>
              </div>
            </div>
          </div>
        </div>
        {/* End of Why Go Solar Section */}

        {/* Quotation Section */}
        <div id="quotation-section" className="quotation-section">
          {/* Quotation Info */}
          <div className="quotation-info">
            <div className="quotation-header">
              <div className="customer-info">
                <div className="customer-avatar">
                  <img 
                    src={design}
                    alt="Vista Solar Energy Logo" 
                    className="logo-image"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="customerName">Customer Name</label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="customerAddress">Customer Address</label>
                  <textarea
                    id="customerAddress"
                    name="customerAddress"
                    value={formData.customerAddress}
                    onChange={handleChange}
                    rows="4"
                    style={{ wordWrap: 'break-word', whiteSpace: 'pre-wrap', overflowWrap: 'break-word' }}
                    required
                  />
                </div>
              </div>
              <div className="quotation-details">
                <div className="form-group">
                  <label htmlFor="quotationNo">Quotation No</label>
                  <input
                    type="text"
                    id="quotationNo"
                    name="quotationNo"
                    value={formData.quotationNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="quotationDate">Date</label>
                  <input
                    type="date"
                    id="quotationDate"
                    name="quotationDate"
                    value={formData.quotationDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="acType">AC Type</label>
                  <select
                    id="acType"
                    name="acType"
                    value={formData.acType}
                    onChange={handleChange}
                    required
                  >
                    <option value="ECO">ECO</option>
                    <option value="STANDARD">STANDARD</option>
                    <option value="PREMIUM">PREMIUM</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="connectionType">Connection Type</label>
                  <select
                    id="connectionType"
                    name="connectionType"
                    value={formData.connectionType}
                    onChange={handleChange}
                    required
                  >
                    <option value="DOMESTIC/COMMERCIAL">DOMESTIC/COMMERCIAL</option>
                    <option value="INDUSTRIAL">INDUSTRIAL</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Solar System Description */}
          <div className="system-description">
            <h2>QUOTATION</h2>
            <h2>DESIGN, SUPPLY & INSTALL OF GRID-TIE SOLAR PV SYSTEM</h2>
            <h3>Solar PV System Description</h3>
            <div className="package-includes">
              <h4>Package includes</h4>
              <div className="system-specs">
                <div className="form-group">
                  <label htmlFor="solarPVPlantCapacity">Solar PV Plant Capacity (kW)</label>
                  <input
                    type="number"
                    id="solarPVPlantCapacity"
                    name="solarPVPlantCapacity"
                    value={formData.solarPVPlantCapacity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="solarModuleCapacity">Solar Module Capacity (Wp)</label>
                  <input
                    type="number"
                    id="solarModuleCapacity"
                    name="solarModuleCapacity"
                    value={formData.solarModuleCapacity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="solarModuleQuantity">Solar Module Quantity</label>
                  <input
                    type="number"
                    id="solarModuleQuantity"
                    name="solarModuleQuantity"
                    value={formData.solarModuleQuantity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="solarInverterCapacity">Solar Inverter Capacity (kW)</label>
                  <input
                    type="number"
                    id="solarInverterCapacity"
                    name="solarInverterCapacity"
                    value={formData.solarInverterCapacity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="solarInverterQuantity">Solar Inverter Quantity</label>
                  <input
                    type="number"
                    id="solarInverterQuantity"
                    name="solarInverterQuantity"
                    value={formData.solarInverterQuantity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="monthlyGeneration">Monthly Generation (Average kWh)</label>
                  <input
                    type="text"
                    id="monthlyGeneration"
                    name="monthlyGeneration"
                    value={formData.monthlyGeneration}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="pricing-section">
            <h3>Solar On-grid System {formData.solarPVPlantCapacity}kW</h3>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>DESCRIPTION</th>
                  <th>QTY</th>
                  <th>AMOUNT (LKR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>Inverter {formData.inverterBrand} {formData.solarInverterCapacity}kW</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="inverterQty"
                        value={formData.inverterQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="inverterAmount" 
                      value={formData.inverterAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>Solar panels {formData.pvModuleBrand}</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="panelQty"
                        value={formData.panelQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="panelAmount" 
                      value={formData.panelAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>Balance of system</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="bosQty"
                        value={formData.bosQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="bosAmount" 
                      value={formData.bosAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>Installation and testing</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="installationQty"
                        value={formData.installationQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="installationAmount" 
                      value={formData.installationAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>CEB Charges</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="cebQty"
                        value={formData.cebQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="cebAmount" 
                      value={formData.cebAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>Web Monitoring</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="monitoringQty"
                        value={formData.monitoringQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <select 
                      name="monitoringAmount" 
                      value={formData.monitoringAmount} 
                      onChange={handleChange}
                      className="amount-select"
                    >
                      <option value="Included">Included</option>
                      <option value="Excluded">Excluded</option>
                      <option value="Clearance">Clearance</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>The Price for the {formData.solarPVPlantCapacity}KW Solar System</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="systemQty"
                        value={formData.systemQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <div className="price-input">
                      <input
                        type="text"
                        name="systemPrice"
                        value={formData.systemPrice}
                        onChange={handleChange}
                        required
                      />
                      <span className="currency-symbol">LKR</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ wordWrap: 'break-word', maxWidth: '200px' }}>The Price for the structure</td>
                  <td>
                    <div className="qty-input">
                      <input
                        type="number"
                        name="structureQty"
                        value={formData.structureQty}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                  </td>
                  <td>
                    <div className="price-input">
                      <input
                        type="text"
                        name="structurePrice"
                        value={formData.structurePrice}
                        onChange={handleChange}
                        required
                      />
                      <span className="currency-symbol">LKR</span>
                    </div>
                  </td>
                </tr>
                <tr className="total-row">
                  <td>Total Price</td>
                  <td></td>
                  <td>
                    <div className="price-input">
                      <input
                        type="text"
                        name="totalPrice"
                        value={formData.totalPrice}
                        readOnly
                      />
                      <span className="currency-symbol">LKR</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="validity-notice" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
              <p>Validity: Due to current exchange rate fluctuations, This Commercial Offer shall be valid for a period of 14 days from the date of this document and thereafter the same shall be subject to reconfirmation by Vista Solar Energy (Pvt) Ltd.</p>
            </div>
          </div>
        </div>
        {/* End of Quotation Section */}

        {/* Products and Origin */}
        <div id="products-section" className="form-section">
          <h2>Products & Origin</h2>
          <table className="products-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Brand</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Solar PV Module</td>
                <td>
                  <select name="pvModuleBrand" value={formData.pvModuleBrand} onChange={handleChange} required>
                    <option value="Jinko Solar">Jinko Solar</option>
                    <option value="JA Solar">JA Solar</option>
                    <option value="Trina Solar">Trina Solar</option>
                  </select>
                  <div 
                    className="brand-image" 
                    style={{
                      width: '120px',
                      height: '80px',
                      backgroundColor: '#4CAF50',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '5px',
                      lineHeight: '1.2',
                      fontWeight: 'bold'
                    }}
                  >
                    {formData.pvModuleBrand}
                  </div>
                </td>
                <td>
                  <div className="brand-details">
                    <div>Country of Origin: China</div>
                    <div>World No 1 Tier One Panel</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Inverter</td>
                <td>
                  <select name="inverterBrand" value={formData.inverterBrand} onChange={handleChange} required>
                    <option value="Goodwe">Goodwe</option>
                    <option value="Huawei">Huawei</option>
                    <option value="Growatt">Growatt</option>
                  </select>
                  <div 
                    className="brand-image" 
                    style={{
                      width: '120px',
                      height: '80px',
                      backgroundColor: '#2196F3',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '5px',
                      lineHeight: '1.2',
                      fontWeight: 'bold'
                    }}
                  >
                    {formData.inverterBrand}
                  </div>
                </td>
                <td>
                  <div className="brand-details">
                    <div>Country of Origin: China</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>DC Cable</td>
                <td>
                  <select name="dcCableBrand" value={formData.dcCableBrand} onChange={handleChange} required>
                    <option value="Lapp/KBE">Lapp/KBE</option>
                    <option value="Other">Other</option>
                  </select>
                  <div 
                    className="brand-image" 
                    style={{
                      width: '120px',
                      height: '80px',
                      backgroundColor: '#FF9800',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '5px',
                      lineHeight: '1.2',
                      fontWeight: 'bold'
                    }}
                  >
                    {formData.dcCableBrand}
                  </div>
                </td>
                <td>
                  <div className="brand-details">
                    <div>Country of Origin: Germany</div>
                    <div>The Worry-Free Cable Experience</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>AC Cable</td>
                <td>
                  <select name="acCableBrand" value={formData.acCableBrand} onChange={handleChange} required>
                    <option value="ACL">ACL</option>
                    <option value="Other">Other</option>
                  </select>
                  <div 
                    className="brand-image" 
                    style={{
                      width: '120px',
                      height: '80px',
                      backgroundColor: '#9C27B0',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '5px',
                      lineHeight: '1.2',
                      fontWeight: 'bold'
                    }}
                  >
                    {formData.acCableBrand}
                  </div>
                </td>
                <td>
                  <div className="brand-details">
                    <div>Country of Origin: Sri Lanka</div>
                    <div>Leading Cable Manufacturer in Sri Lanka</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>AC Surge Protection Device</td>
                <td>
                  <select name="acSurgeBrand" value={formData.acSurgeBrand} onChange={handleChange} required>
                    <option value="Schneider">Schneider</option>
                    <option value="Other">Other</option>
                  </select>
                  <div 
                    className="brand-image" 
                    style={{
                      width: '120px',
                      height: '80px',
                      backgroundColor: '#F44336',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      textAlign: 'center',
                      padding: '5px',
                      lineHeight: '1.2',
                      fontWeight: 'bold'
                    }}
                  >
                    {formData.acSurgeBrand}
                  </div>
                </td>
                <td>
                  <div className="brand-details">
                    <div>Country of Origin: France</div>
                    <div>World No 1 Switchgears</div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* End of Products Section */}
        {/* Terms & Conditions */}
        <div id="terms-section" className="form-section">
          <h2>Terms & Conditions</h2>
          <h3>Warranty Terms</h3>
          <table className="warranty-table">
            <tbody>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>PV Module</td>
                <td>12 Years (Product), 25 years (Performance)</td>
              </tr>
              <tr>
                <td colSpan={2} style={{ wordWrap: 'break-word', maxWidth: '100%' }}>
                  <p>PV Module performance Warranty degradation as follow,</p>
                  <ul>
                    <li>1st year degradation - 2.5%</li>
                    <li>2-25 years degradation -0.5-0.7% per year</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Inverter</td>
                <td>10 Years</td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Service</td>
                <td>1 Service Free</td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Insurance</td>
                <td>1 Year Free Insurance</td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Aluminum components</td>
                <td>5 Years</td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Switchgears</td>
                <td>1 year against manufacturing defects</td>
              </tr>
              <tr>
                <td style={{ wordWrap: 'break-word', maxWidth: '150px' }}>Wiring</td>
                <td>5 Years</td>
              </tr>
            </tbody>
          </table>
          <div className="disclaimer" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
            <h3>Disclaimer</h3>
            <p>This warranty includes all defect of design, Components and manufacturing. Excluded from warranty are damages due to:</p>
            <ul>
              <li>Breaking the product Seal (Opening the casing) without proper approval.</li>
              <li>Unauthorized Modifications, changes or attempted repairs.</li>
              <li>Incorrect use or inappropriate operation.</li>
              <li>Force majeure (e.g., lightening, Thunder, overvoltage, storm, Fire)</li>
            </ul>
          </div>
          <div className="delivery-info" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
            <h3>Delivery & Installation Period</h3>
            <p>1 Week require to complete the installation</p>
          </div>
        </div>
        {/* End of Terms Section */}

        {/* Submit Button */}
        <div className="form-actions">
          <button type="submit" className="submit-btn">
            <SaveIcon size={20} />
            Save Proposal
          </button>
        </div>
      </form>
    </div>
  );
};

export default SolarProposalForm;