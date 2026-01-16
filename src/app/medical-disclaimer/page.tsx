import React from "react";

const MedicalDisclaimer = () => {
  return (
    <section className="service py-10">
      <div className="container mx-auto px-4">
        <div className="space-y-8">
          <h1 className="text-3xl font-bold text-gray-800">Medical Disclaimer</h1>
          <h2 className="text-2xl font-semibold text-gray-700">Heros Health, Inc.</h2>
          <p className="text-gray-600"><strong>Effective Date: January 1, 2024</strong></p>
          <h3 className="text-xl font-medium text-red-600">🚨 Emergency Medical Situations</h3>
          <p className="text-gray-600"><strong>This service is NOT intended for medical emergencies.</strong> If you are experiencing a medical emergency, call 911 immediately or go to your nearest emergency room. Do not use our telehealth services for urgent or life-threatening conditions.</p>
          <h2 className="text-2xl font-semibold text-gray-700">1. General Medical Disclaimer</h2>
          <p className="text-gray-600">The information and services provided by Heros Health, Inc. (&quot;Heros Health,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) through our website at heroshealth.com and related telehealth platform (collectively, the &quot;Service&quot;) are for informational and educational purposes only and are not intended to be a substitute for professional medical advice, diagnosis, or treatment.</p>
          <h3 className="text-xl font-medium text-yellow-600">⚠️ Important Notice</h3>
          <p className="text-gray-600">Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on our website or received through our services.</p>
          <h2 className="text-2xl font-semibold text-gray-700">2. Telehealth Service Limitations</h2>
          <h3 className="text-xl font-medium text-gray-800">Scope of Services</h3>
          <p className="text-gray-600">Our telehealth services are limited to:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Consultations for specific conditions as determined by our licensed healthcare providers</li>
            <li>Prescription services for appropriate medications</li>
            <li>Follow-up care and medication management</li>
            <li>Health education and lifestyle counseling</li>
          </ul>
          <h3 className="text-xl font-medium text-gray-800">What We Cannot Treat</h3>
          <p className="text-gray-600">Our telehealth services are NOT appropriate for:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Emergency medical conditions</li>
            <li>Urgent care situations requiring immediate attention</li>
            <li>Conditions requiring physical examination or diagnostic testing</li>
            <li>Mental health crises or suicidal thoughts</li>
            <li>Substance abuse or addiction treatment</li>
            <li>Complex medical conditions requiring specialist care</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">3. Licensed Healthcare Provider Relationship</h2>
          <p className="text-gray-600">All medical consultations and prescriptions through our platform are provided by licensed healthcare providers who are:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Licensed to practice medicine in your state of residence</li>
            <li>Acting independently in their professional medical judgment</li>
            <li>Responsible for all medical decisions and prescriptions</li>
            <li>Available for follow-up care and questions</li>
          </ul>
          <p className="text-gray-600"><strong>Professional Independence:</strong> Heros Health does not practice medicine or make medical decisions. All medical care is provided by independent licensed healthcare providers who use our platform to deliver services.</p>
          <h2 className="text-2xl font-semibold text-gray-700">4. Prescription and Medication Disclaimer</h2>
          <h3 className="text-xl font-medium text-gray-800">Prescription Limitations</h3>
          <ul className="list-disc list-inside text-gray-600">
            <li>Not all conditions can be treated through telehealth</li>
            <li>Prescriptions are subject to provider discretion and medical appropriateness</li>
            <li>Controlled substances may not be prescribed via telehealth in certain states</li>
            <li>Some medications require in-person evaluation</li>
          </ul>
          <h3 className="text-xl font-medium text-gray-800">Medication Safety</h3>
          <p className="text-gray-600">You are responsible for:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Providing accurate medical history and current medications</li>
            <li>Disclosing all allergies and adverse reactions</li>
            <li>Following prescription instructions exactly as provided</li>
            <li>Reporting any side effects or concerns immediately</li>
            <li>Obtaining regular monitoring as recommended</li>
          </ul>
          <h3 className="text-xl font-medium text-gray-800">Compounded Medications</h3>
          <p className="text-gray-600">Compounded medications are prepared by state-licensed pharmacies when clinically appropriate. Compounded drugs are not FDA-approved, and the FDA does not verify their safety, effectiveness, or quality. Our healthcare providers will discuss with you whether compounded medications are appropriate for your specific condition and needs.</p>
          <h3 className="text-xl font-medium text-yellow-600">⚠️ Medication Warning</h3>
          <p className="text-gray-600">All medications carry potential risks and side effects. Read all provided medication information carefully and contact your healthcare provider immediately if you experience any concerning symptoms.</p>
          <h2 className="text-2xl font-semibold text-gray-700">5. Technology and Communication Limitations</h2>
          <h3 className="text-xl font-medium text-gray-800">Technical Requirements</h3>
          <p className="text-gray-600">Effective telehealth consultations require:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Stable internet connection</li>
            <li>Compatible device with camera and microphone</li>
            <li>Quiet, private environment</li>
            <li>Adequate lighting for visual assessment</li>
          </ul>
          <h3 className="text-xl font-medium text-gray-800">Communication Risks</h3>
          <p className="text-gray-600">Telehealth services may be limited by:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Audio or video quality issues</li>
            <li>Internet connectivity problems</li>
            <li>Inability to perform physical examination</li>
            <li>Technical difficulties affecting consultation quality</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">6. State Licensing and Geographic Limitations</h2>
          <p className="text-gray-600">Our healthcare providers are licensed to practice in specific states. Services are only available to patients located in states where we have licensed providers. You must:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Be physically located in a state where we are licensed to provide services</li>
            <li>Provide accurate location information during consultations</li>
            <li>Understand that prescriptions may not be valid outside of the prescribing state</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">7. Privacy and Security Disclaimer</h2>
          <p className="text-gray-600">While we implement robust security measures to protect your health information:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>No electronic communication is 100% secure</li>
            <li>You assume certain risks when using electronic communications</li>
            <li>You should use secure networks and devices when possible</li>
            <li>Immediately report any suspected security breaches</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">8. Age and Capacity Requirements</h2>
          <p className="text-gray-600">Our services are intended for:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Adults 18 years of age and older</li>
            <li>Individuals with capacity to make medical decisions</li>
            <li>Patients who can provide informed consent</li>
          </ul>
          <p className="text-gray-600">Minors may only use our services with appropriate parental consent and in accordance with state laws.</p>
          <h2 className="text-2xl font-semibold text-gray-700">9. Insurance and Billing Disclaimer</h2>
          <p className="text-gray-600">Regarding insurance coverage:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Not all insurance plans cover telehealth services</li>
            <li>Coverage may vary by state and service type</li>
            <li>You are responsible for understanding your insurance benefits</li>
            <li>Payment may be required regardless of insurance coverage</li>
            <li>We will provide necessary documentation for insurance claims</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">10. Continuity of Care</h2>
          <p className="text-gray-600">Our telehealth services supplement but do not replace:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Regular primary care physician relationships</li>
            <li>Ongoing specialist care</li>
            <li>Emergency medical services</li>
            <li>In-person medical evaluations when necessary</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-700">11. Limitation of Liability</h2>
          <p className="text-gray-600">To the fullest extent permitted by law:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Heros Health is not liable for medical decisions made by healthcare providers</li>
            <li>We do not guarantee specific medical outcomes</li>
            <li>Technology failures or communication issues may affect service quality</li>
            <li>Users assume certain risks inherent in telehealth services</li>
          </ul>
          <p className="text-gray-600"><strong>Professional Responsibility:</strong> All medical care decisions and liability rest with the licensed healthcare providers using our platform, not with Heros Health as a technology platform.</p>
          <h2 className="text-2xl font-semibold text-gray-700">12. Changes to Medical Disclaimer</h2>
          <p className="text-gray-600">We may update this Medical Disclaimer to reflect changes in:</p>
          <ul className="list-disc list-inside text-gray-600">
            <li>Medical practice standards</li>
            <li>Regulatory requirements</li>
            <li>Technology capabilities</li>
            <li>Service offerings</li>
          </ul>
          <p className="text-gray-600">Material changes will be communicated through email notification and website posting.</p>
          <h2 className="text-2xl font-semibold text-gray-700">Contact Information</h2>
          <p className="text-gray-600"><strong>For Medical Questions:</strong><br />Contact your healthcare provider through the platform or call our medical support line.</p>
          <p className="text-gray-600"><strong>For Technical Support:</strong><br />Email: support@heroshealth.com<br />Phone: +1 702763-HERO</p>
          <p className="text-gray-600"><strong>Emergency Situations:</strong><br />Call 911 or go to your nearest emergency room<br />National Suicide Prevention Lifeline: 988<br />Poison Control: 1-800-222-1222</p>
          <p className="text-gray-600"><strong>Company Address:</strong><br />Heros Health, Inc.<br />1708 Spring Green Blvd Suite 120-343<br />Katy, TX, 77494<br />Email: support@heroshealth.com</p>
        </div>
      </div>
    </section>
  );
};

export default MedicalDisclaimer;