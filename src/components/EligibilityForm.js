import React, { useState, useEffect } from 'react';
import { parentsData, eligibilityGuidelines } from '../data/dummyData';
import './EligibilityForm.css';

const EligibilityForm = () => {
  const [parentID, setParentID] = useState('');
  const [parentInfo, setParentInfo] = useState(null);
  const [snapCase, setSnapCase] = useState('');
  const [familySize, setFamilySize] = useState('');
  const [incomeWeekly, setIncomeWeekly] = useState('');
  const [incomeBiweekly, setIncomeBiweekly] = useState('');
  const [incomeTwicePerMonth, setIncomeTwicePerMonth] = useState('');
  const [incomeMonthly, setIncomeMonthly] = useState('');
  const [incomeAnnual, setIncomeAnnual] = useState('');
  const [calculatedAnnual, setCalculatedAnnual] = useState(0);
  const [limit, setLimit] = useState(0);
  const [eligible, setEligible] = useState(null);

  // Lookup parent information when Parent ID changes
  useEffect(() => {
    if (parentID) {
      const parent = parentsData.find(p => p.parentID === parseInt(parentID));
      if (parent) {
        setParentInfo(parent);
        setSnapCase(parent.snap || '');
      } else {
        setParentInfo(null);
      }
    } else {
      setParentInfo(null);
    }
  }, [parentID]);

  // Calculate annual income whenever income fields change
  useEffect(() => {
    const weekly = parseFloat(incomeWeekly) || 0;
    const biweekly = parseFloat(incomeBiweekly) || 0;
    const twicePerMonth = parseFloat(incomeTwicePerMonth) || 0;
    const monthly = parseFloat(incomeMonthly) || 0;
    const annual = parseFloat(incomeAnnual) || 0;

    const total = (weekly * 52) + (biweekly * 26) + (twicePerMonth * 24) + (monthly * 12) + annual;
    setCalculatedAnnual(total);
  }, [incomeWeekly, incomeBiweekly, incomeTwicePerMonth, incomeMonthly, incomeAnnual]);

  // Get income limit based on family size
  useEffect(() => {
    if (familySize) {
      const guideline = eligibilityGuidelines.find(g => g.householdSize === parseInt(familySize));
      if (guideline) {
        setLimit(guideline.annualIncome);
      } else {
        // For household size > 10, estimate based on pattern
        const lastGuideline = eligibilityGuidelines[eligibilityGuidelines.length - 1];
        const increment = 10760; // Approximate increment per person
        setLimit(lastGuideline.annualIncome + (parseInt(familySize) - lastGuideline.householdSize) * increment);
      }
    } else {
      setLimit(0);
    }
  }, [familySize]);

  // Determine eligibility
  useEffect(() => {
    if (familySize && (snapCase || calculatedAnnual > 0)) {
      // Eligible if has SNAP case number (more than 2 characters) OR income is below limit
      if (snapCase && snapCase.length > 2) {
        setEligible(true);
      } else if (limit > 0 && calculatedAnnual <= limit) {
        setEligible(true);
      } else {
        setEligible(false);
      }
    } else {
      setEligible(null);
    }
  }, [snapCase, familySize, calculatedAnnual, limit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you would make an API call to save to SQL Server
    const data = {
      parentID: parseInt(parentID),
      donorID: parentInfo?.donorID,
      snapCase,
      familySize: parseInt(familySize),
      incomeWeekly: parseFloat(incomeWeekly) || 0,
      incomeBiweekly: parseFloat(incomeBiweekly) || 0,
      incomeTwicePerMonth: parseFloat(incomeTwicePerMonth) || 0,
      incomeMonthly: parseFloat(incomeMonthly) || 0,
      incomeAnnual: parseFloat(incomeAnnual) || 0,
      calculatedAnnual,
      limit,
      eligible
    };

    console.log('Form Data:', data);
    alert(`Application ${eligible ? 'APPROVED' : 'DENIED'}!\\n\\nParent: ${parentInfo?.firstName} ${parentInfo?.lastName}\\nEligible: ${eligible ? 'Yes' : 'No'}\\nTotal Annual Income: $${calculatedAnnual.toFixed(2)}\\nIncome Limit: $${limit.toFixed(2)}`);
  };

  const handleReset = () => {
    setParentID('');
    setParentInfo(null);
    setSnapCase('');
    setFamilySize('');
    setIncomeWeekly('');
    setIncomeBiweekly('');
    setIncomeTwicePerMonth('');
    setIncomeMonthly('');
    setIncomeAnnual('');
    setCalculatedAnnual(0);
    setLimit(0);
    setEligible(null);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h1>Summer Camp Scholarship Eligibility Form</h1>
        <p>Please enter parent information to determine scholarship eligibility</p>
      </div>

      <form onSubmit={handleSubmit} className="eligibility-form">
        {/* Parent ID Lookup */}
        <div className="form-section">
          <h2>Parent Information</h2>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="parentID">Parent ID <span className="required">*</span></label>
              <input
                type="number"
                id="parentID"
                value={parentID}
                onChange={(e) => setParentID(e.target.value)}
                placeholder="Enter Parent ID"
                required
              />
            </div>
          </div>

          {/* Display parent information if found */}
          {parentInfo && (
            <div className="parent-info">
              <div className="info-card">
                <h3>{parentInfo.firstName} {parentInfo.lastName}</h3>
                <p><strong>Address:</strong> {parentInfo.address}, {parentInfo.city}, {parentInfo.state} {parentInfo.zip}</p>
                <p><strong>Email:</strong> {parentInfo.email}</p>
                <p><strong>Phone (Home):</strong> {parentInfo.phoneHome}</p>
                <p><strong>Phone (Mobile):</strong> {parentInfo.phoneMobile}</p>
                {parentInfo.phoneSpouse && <p><strong>Phone (Spouse):</strong> {parentInfo.phoneSpouse}</p>}
              </div>
            </div>
          )}

          {parentID && !parentInfo && (
            <div className="error-message">
              Parent ID {parentID} not found in database
            </div>
          )}
        </div>

        {/* SNAP and Family Size */}
        {parentInfo && (
          <>
            <div className="form-section">
              <h2>Household Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="snapCase">SNAP Case Number</label>
                  <input
                    type="text"
                    id="snapCase"
                    value={snapCase}
                    onChange={(e) => setSnapCase(e.target.value)}
                    placeholder="Enter SNAP case number (if applicable)"
                  />
                  <small>If you have a SNAP case number, you automatically qualify</small>
                </div>
                <div className="form-group">
                  <label htmlFor="familySize">Family Size <span className="required">*</span></label>
                  <input
                    type="number"
                    id="familySize"
                    value={familySize}
                    onChange={(e) => setFamilySize(e.target.value)}
                    placeholder="Number of people in household"
                    min="1"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Income Information */}
            <div className="form-section">
              <h2>Income Information</h2>
              <p className="section-description">Enter income from all sources. Leave blank if not applicable.</p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="incomeWeekly">Weekly Income</label>
                  <div className="input-group">
                    <span className="input-prefix">$</span>
                    <input
                      type="number"
                      id="incomeWeekly"
                      value={incomeWeekly}
                      onChange={(e) => setIncomeWeekly(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="incomeBiweekly">Bi-Weekly Income (Every 2 weeks)</label>
                  <div className="input-group">
                    <span className="input-prefix">$</span>
                    <input
                      type="number"
                      id="incomeBiweekly"
                      value={incomeBiweekly}
                      onChange={(e) => setIncomeBiweekly(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="incomeTwicePerMonth">Twice Per Month Income</label>
                  <div className="input-group">
                    <span className="input-prefix">$</span>
                    <input
                      type="number"
                      id="incomeTwicePerMonth"
                      value={incomeTwicePerMonth}
                      onChange={(e) => setIncomeTwicePerMonth(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="incomeMonthly">Monthly Income</label>
                  <div className="input-group">
                    <span className="input-prefix">$</span>
                    <input
                      type="number"
                      id="incomeMonthly"
                      value={incomeMonthly}
                      onChange={(e) => setIncomeMonthly(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="incomeAnnual">Annual Income</label>
                  <div className="input-group">
                    <span className="input-prefix">$</span>
                    <input
                      type="number"
                      id="incomeAnnual"
                      value={incomeAnnual}
                      onChange={(e) => setIncomeAnnual(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Results */}
            <div className="form-section results-section">
              <h2>Eligibility Results</h2>
              <div className="results-grid">
                <div className="result-item">
                  <label>Calculated Annual Income:</label>
                  <div className="result-value">${calculatedAnnual.toFixed(2)}</div>
                </div>
                <div className="result-item">
                  <label>Income Limit (Family of {familySize || '?'}):</label>
                  <div className="result-value">${limit.toFixed(2)}</div>
                </div>
                {eligible !== null && (
                  <div className={`result-item eligibility-status ${eligible ? 'eligible' : 'not-eligible'}`}>
                    <label>Eligibility Status:</label>
                    <div className="result-value status-badge">
                      {eligible ? '✓ ELIGIBLE' : '✗ NOT ELIGIBLE'}
                    </div>
                    {snapCase && snapCase.length > 2 && (
                      <small className="eligibility-reason">Qualified via SNAP program</small>
                    )}
                    {!snapCase && eligible && (
                      <small className="eligibility-reason">Income below threshold</small>
                    )}
                    {!eligible && (
                      <small className="eligibility-reason">Income exceeds threshold</small>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button type="button" onClick={handleReset} className="btn-secondary">
                Clear Form
              </button>
              <button type="submit" className="btn-primary" disabled={eligible === null}>
                Submit Application
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default EligibilityForm;
