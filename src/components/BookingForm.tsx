import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Building2, Briefcase, CheckCircle, ArrowRight, CornerUpLeft, Phone } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface BookingFormData {
  fullName: string;
  businessName: string;
  email: string;
  contactDetails: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  email?: string;
  contactDetails?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    businessName: '',
    email: '',
    contactDetails: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business Name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format (e.g., mail@example.com).';
    }

    if (!formData.contactDetails.trim()) {
      newErrors.contactDetails = 'Contact details are required.';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a service type.';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please specify a preferred date.';
    } else {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.preferredDate = 'Appointment date cannot be in the past.';
      }
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = 'Please specify a preferred time window.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear singular error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (validateForm()) {
      setIsSubmitting(true);
      
      const newLeadId = 'local-' + Date.now();
      const localBackupLead = {
        id: newLeadId,
        customer_name: formData.fullName,
        shop_name: formData.businessName,
        customer_email: formData.email,
        contact_details: formData.contactDetails,
        service: formData.service,
        preferred_date: formData.preferredDate || null,
        preferred_time: formData.preferredTime || null,
        created_at: new Date().toISOString(),
        source: 'Local Storage Backup'
      };

      // Save to local storage first as a secure fallback
      try {
        const stored = localStorage.getItem('local_leads');
        const list = stored ? JSON.parse(stored) : [];
        list.unshift(localBackupLead);
        localStorage.setItem('local_leads', JSON.stringify(list));
      } catch (err) {
        console.error('Error saving local backup:', err);
      }

      try {
        const { error } = await supabase
          .from('leads')
          .insert([
            {
              customer_name: formData.fullName,
              shop_name: formData.businessName,
              customer_email: formData.email,
              contact_details: formData.contactDetails,
              service: formData.service,
              preferred_date: formData.preferredDate || null,
              preferred_time: formData.preferredTime || null,
            }
          ]);

        if (error) {
          throw error;
        }

        setIsSubmitted(true);
      } catch (err: any) {
        console.error('Error submitting to Supabase:', err);
        // We still consider it submitted due to the local storage fallback, but warn about Supabase sync
        setIsSubmitted(true);
        setSubmitError(err?.message || 'Database sync deferred. Client saved locally.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      businessName: '',
      email: '',
      contactDetails: '',
      service: '',
      preferredDate: '',
      preferredTime: '',
    });
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  // Human-friendly format for service key selection
  const serviceLabels: Record<string, string> = {
    new: 'New Website Design',
    redesign: 'Website Redesign',
    ecommerce: 'E-commerce Flagship Store',
  };

  return (
    <section className="booking-section" id="booking">
      <div className="booking-bg-grid"></div>
      <div className="container">
        
        <div className="booking-layout">
          
          <div className="booking-info" id="booking-left-info">
            <span className="booking-badge" id="booking-mini-badge">
              Book Consultation
            </span>
            <h2 id="booking-heading-title">Step Into the Professional Pixel Tier</h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.1rem', lineHeight: '1.7' }} id="booking-sub-label">
              Let's evaluate your existing web presence, map target milestones, and outline a complete visual blueprint. Book your 30-minute discovery session with our technical leads today.
            </p>

            <div className="booking-steps" id="booking-steps-overview">
              <div className="step-card" id="step-one">
                <div className="step-number">1</div>
                <div className="step-body">
                  <span className="step-title">Specify Project Needs</span>
                  <p className="step-desc">Fill out business data, contact info and select which setup you require.</p>
                </div>
              </div>
              
              <div className="step-card" id="step-two">
                <div className="step-number">2</div>
                <div className="step-body">
                  <span className="step-title font-semibold">Select Date & Time</span>
                  <p className="step-desc">Choose a schedule window that aligns with your leadership calendar.</p>
                </div>
              </div>

              <div className="step-card" id="step-three">
                <div className="step-number">3</div>
                <div className="step-body">
                  <span className="step-title font-semibold">Discovery Confirmation</span>
                  <p className="step-desc">Our engineers will review your existing domain and email a meet link directly.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="booking-form-box" id="booking-right-block">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} noValidate id="consultation-booking-form">
                <fieldset className="booking-fieldset" disabled={isSubmitting}>
                  
                  {/* Name field */}
                  <div className="form-group" id="grp-fullname">
                    <label className="form-label" htmlFor="fullName">
                      <User size={16} className="form-label-icon" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g., Sarah Jenkins"
                      className="form-input"
                      required
                    />
                    {errors.fullName && <span className="form-error" id="err-fullName">{errors.fullName}</span>}
                  </div>

                  {/* Business Name field */}
                  <div className="form-group" id="grp-business">
                    <label className="form-label" htmlFor="businessName">
                      <Building2 size={16} className="form-label-icon" />
                      Business Name
                    </label>
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      placeholder="e.g., Summit Legal LLC"
                      className="form-input"
                      required
                    />
                    {errors.businessName && <span className="form-error" id="err-businessName">{errors.businessName}</span>}
                  </div>

                  {/* Email field */}
                  <div className="form-group" id="grp-email">
                    <label className="form-label" htmlFor="email">
                      <Mail size={16} className="form-label-icon" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="sarah@summitlegal.com"
                      className="form-input"
                      required
                    />
                    {errors.email && <span className="form-error" id="err-email">{errors.email}</span>}
                  </div>

                  {/* Contact Details field */}
                  <div className="form-group" id="grp-contact-details">
                    <label className="form-label" htmlFor="contactDetails">
                      <Phone size={16} className="form-label-icon" />
                      Contact Details (Phone / WhatsApp)
                    </label>
                    <input
                      type="text"
                      id="contactDetails"
                      name="contactDetails"
                      value={formData.contactDetails}
                      onChange={handleInputChange}
                      placeholder="e.g., +91 98765 43210"
                      className="form-input"
                      required
                    />
                    {errors.contactDetails && <span className="form-error" id="err-contactDetails">{errors.contactDetails}</span>}
                  </div>

                  {/* Service dropdown field */}
                  <div className="form-group" id="grp-service">
                    <label className="form-label" htmlFor="service">
                      <Briefcase size={16} className="form-label-icon" />
                      Select Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="">-- Choose what we are building --</option>
                      <option value="new">New Website</option>
                      <option value="redesign">Website Redesign</option>
                      <option value="ecommerce">E-commerce Store</option>
                    </select>
                    {errors.service && <span className="form-error" id="err-service">{errors.service}</span>}
                  </div>

                  {/* Date & Time fields */}
                  <div className="form-row" id="row-datetime">
                    
                    <div className="form-group" id="grp-date">
                      <label className="form-label" htmlFor="preferredDate">
                        <Calendar size={16} className="form-label-icon" />
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="form-input"
                        required
                      />
                      {errors.preferredDate && <span className="form-error" id="err-preferredDate">{errors.preferredDate}</span>}
                    </div>

                    <div className="form-group" id="grp-time">
                      <label className="form-label" htmlFor="preferredTime">
                        <Clock size={16} className="form-label-icon" />
                        Preferred Time
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="form-select"
                        required
                      >
                        <option value="">-- Choose Slot --</option>
                        <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                        <option value="midday">Midday (12:00 PM - 3:00 PM)</option>
                        <option value="afternoon">Afternoon (3:00 PM - 6:00 PM)</option>
                      </select>
                      {errors.preferredTime && <span className="form-error" id="err-preferredTime">{errors.preferredTime}</span>}
                    </div>

                  </div>

                  {submitError && (
                    <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'left' }}>
                      {submitError}
                    </div>
                  )}

                  {/* Submit CTA */}
                  <button type="submit" className="submit-btn" id="btn-submit-booking">
                    {isSubmitting ? 'Requesting Appointment...' : 'Submit Consultation Request'}
                    {!isSubmitting && <ArrowRight size={18} />}
                  </button>

                </fieldset>
              </form>
            ) : (
              <div className="success-card" id="booking-success-container">
                <div className="success-icon-container" id="booking-success-badge">
                  <CheckCircle size={44} />
                </div>
                
                <h3 className="success-title" id="booking-success-title">
                  Request Received!
                </h3>
                
                <p className="success-message" id="booking-success-message">
                  Success! Your appointment is requested. We will email you confirmation shortly.
                </p>

                <div className="success-summary" id="booking-receipt">
                  <h4 className="summary-title">Appointment Details:</h4>
                  <div className="summary-grid">
                    <span className="summary-label">Contact:</span>
                    <span className="summary-value" id="receipt-name">{formData.fullName}</span>
                    
                    <span className="summary-label">Business:</span>
                    <span className="summary-value" id="receipt-biz">{formData.businessName}</span>
                    
                    <span className="summary-label">Email:</span>
                    <span className="summary-value" id="receipt-email">{formData.email}</span>

                    <span className="summary-label">Contact Info:</span>
                    <span className="summary-value" id="receipt-contact">{formData.contactDetails}</span>
                    
                    <span className="summary-label">Target Service:</span>
                    <span className="summary-value" id="receipt-service">{serviceLabels[formData.service] || formData.service}</span>
                    
                    <span className="summary-label">Select Date:</span>
                    <span className="summary-value" id="receipt-date">{formData.preferredDate}</span>
                    
                    <span className="summary-label">Select Session:</span>
                    <span className="summary-value" id="receipt-time" style={{ textTransform: 'capitalize' }}>
                      {formData.preferredTime}
                    </span>
                  </div>
                </div>

                <button onClick={resetForm} className="btn-inline" id="btn-rebook-consultation">
                  <CornerUpLeft size={16} /> Book another session
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
