import React, { useState } from 'react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    educationLevel: '',
    major: '',
    gpa: '',
    englishProficiency: '',
    preferredCountry: '',
    financialNeed: 'No'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete(formData);
  };

  const steps = [
    {
      title: "Academic Background",
      fields: (
        <>
          <div className="form-group">
            <label>Current Education Level</label>
            <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} required>
              <option value="">Select Level</option>
              <option value="High School">High School</option>
              <option value="Bachelor's">Bachelor's</option>
              <option value="Master's">Master's</option>
              <option value="PhD">PhD</option>
            </select>
          </div>
          <div className="form-group">
            <label>Target Major</label>
            <input type="text" name="major" placeholder="e.g. Computer Science" value={formData.major} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>GPA (Scale 4.0)</label>
            <input type="number" step="0.01" name="gpa" placeholder="e.g. 3.8" value={formData.gpa} onChange={handleChange} required />
          </div>
        </>
      )
    },
    {
      title: "Requirements & Preferences",
      fields: (
        <>
          <div className="form-group">
            <label>English Proficiency (IELTS/TOEFL) - Type "None" if not applicable</label>
            <input type="text" name="englishProficiency" placeholder="e.g. IELTS 7.5, or None" value={formData.englishProficiency} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Preferred Countries</label>
            <input type="text" name="preferredCountry" placeholder="e.g. UK, USA, Germany" value={formData.preferredCountry} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Applying for Financial Aid?</label>
            <select name="financialNeed" value={formData.financialNeed} onChange={handleChange}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </>
      )
    }
  ];

  return (
    <div className="onboarding-container">
      <div className="onboarding-card glass">
        <div className="progress-bar">
          <div className="progress" style={{ width: `${(step / steps.length) * 100}%` }}></div>
        </div>

        <form onSubmit={step === steps.length ? handleSubmit : (e) => e.preventDefault()}>
          <h2 className="h2">{steps[step - 1].title}</h2>
          <p className="text-lg">Step {step} of {steps.length}</p>

          <div className="fields-container">
            {steps[step - 1].fields}
          </div>

          <div className="button-group">
            {step > 1 && <button type="button" onClick={prevStep} className="btn-secondary">Back</button>}
            {step < steps.length ? (
              <button type="button" onClick={nextStep} className="btn-primary">Continue</button>
            ) : (
              <button type="submit" className="btn-primary">Find Scholarships</button>
            )}
          </div>
        </form>
      </div>

      <style jsx>{`
        .onboarding-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 80vh;
          padding: 20px;
        }
        .onboarding-card {
          width: 100%;
          max-width: 500px;
          padding: 40px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }
        .progress-bar {
          height: 6px;
          background: var(--border);
          border-radius: 3px;
          margin-bottom: 30px;
          overflow: hidden;
        }
        .progress {
          height: 100%;
          background: var(--accent);
          transition: width 0.3s ease;
        }
        .form-group {
          margin-bottom: 20px;
        }
        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: var(--primary);
        }
        input, select {
          width: 100%;
          padding: 12px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          outline: none;
        }
        input:focus { border-color: var(--accent); }
        .button-group {
          display: flex;
          gap: 12px;
          margin-top: 30px;
        }
        .btn-primary {
          flex: 1;
          background: var(--primary);
          color: white;
          padding: 12px;
          border-radius: var(--radius-md);
          font-weight: 600;
        }
        .btn-primary:hover { background: var(--primary-light); }
        .btn-secondary {
          padding: 12px 24px;
          background: white;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default Onboarding;
