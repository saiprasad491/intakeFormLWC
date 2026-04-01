import { LightningElement, track, wire } from 'lwc';
import logo from '@salesforce/resourceUrl/americanLogo';
import addAgencyInfo from '@salesforce/apex/AgencyInfoController.addAgencyInfo';
import addProducer from '@salesforce/apex/AgencyInfoController.addProducer';
import addStaff from '@salesforce/apex/AgencyInfoController.addStaff';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import { getObjectInfo, getPicklistValues } from 'lightning/uiObjectInfoApi';
import AGENCY_OBJECT from '@salesforce/schema/Agency_Info__c';
import AGENCY_INFO_FIELD from '@salesforce/schema/Agency_Info__c.Agency__c';
// import MARKETING_PLAN_CHOICES_FIELD from '@salesforce/schema/Agency_Info__c.Have_Marketting_Plan__c';
// import APPOINTED_WITH_AI_INSURANCE_GROUP_CHOICES_FIELD from '@salesforce/schema/Agency_Info__c.;Appointed_With_AI_Insurance_Group__c';


export default class IntakeForm extends LightningElement {
  imgSrc = logo;
  isExplain = false;  //component visibility
  priorAmerican = false;  //component visibility


  auditObj = {
    agencyName: '',
    dbaName: '',
    federalId: '',
    agencyType: '',
    yearOfEstablished: '',
    haveMarketingPlan: '',
    explainMarketingPlan: '',
    irsCorporateName: '',
    aiInsuranceGroup: '',
    priorAmericanIntegrityAgentCode: '',
    phone: '',
    fax: '',
    email: '',
    website: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    primaryLocation: '',
    billingAddressStreet: '',
    billingAddressCity: '',
    billingAddressState: '',
    billingAddressZip: '',
    billingAddressCountry: '',
    mailingAddressStreet: '',
    mailingAddressCity: '',
    mailingAddressState: '',
    mailingAddressZip: '',
    mailingAddressCountry: '',
    comment: '',
    ownBookOfBusiness: '',
    totalEmployee: '',
    otherLanguages: '',
    noOfLocations: '',
    otherAgencyLocations: '',
    primaryCountries: '',
    businessInOTherStates: '',
    changeInOwnership: '',
    changeDateOfOwnership: '',
    changeInAgencyName: '',
    changeDateOfAgency: '',
    purchaseAgency: '',
    purchaseAgencyDate: '',
    yesComment: '',
    agencyNameUsed: '',
    additionalBusiness: '',
    additionalBusinessComment: '',
    hasAnyCompanyTerminatedAgency: '',
    hasAnyCompanyTerminatedAgencyTerminationDate: '',
    hasAnyCompanyTerminatedAgencyComment: '',
    useDownloadServices: '',
    useDownloadServicesDate: '',
    useDownloadServicesDateComment: ''
  };

  resetForm() {
    this.auditObj = {
      agencyName: '',
      dbaName: '',
      federalId: '',
      agencyType: '',
      yearOfEstablished: '',
      haveMarketingPlan: '',
      explainMarketingPlan: '',
      irsCorporateName: '',
      aiInsuranceGroup: '',
      priorAmericanIntegrityAgentCode: '',
      phone: '',
      fax: '',
      email: '',
      website: '',
      street: '',
      city: '',
      state: '',
      zip: '',
      country: '',
      primaryLocation: '',
      billingAddressStreet: '',
      billingAddressCity: '',
      billingAddressState: '',
      billingAddressZip: '',
      billingAddressCountry: '',
      mailingAddressStreet: '',
      mailingAddressCity: '',
      mailingAddressState: '',
      mailingAddressZip: '',
      mailingAddressCountry: '',
      comment: '',
      ownBookOfBusiness: '',
      totalEmployee: '',
      otherLanguages: '',
      noOfLocations: '',
      otherAgencyLocations: '',
      primaryCountries: '',
      businessInOTherStates: '',
      changeInOwnership: '',
      changeDateOfOwnership: '',
      changeInAgencyName: '',
      changeDateOfAgency: '',
      purchaseAgency: '',
      purchaseAgencyDate: '',
      yesComment: '',
      agencyNameUsed: '',
      additionalBusiness: '',
      additionalBusinessComment: '',
      hasAnyCompanyTerminatedAgency: '',
      hasAnyCompanyTerminatedAgencyTerminationDate: '',
      hasAnyCompanyTerminatedAgencyComment: '',
      useDownloadServices: '',
      useDownloadServicesDate: '',
      useDownloadServicesDateComment: ''
    }
    this.isExplain = false;
    this.priorAmerican = false;
  }

  value = '';
  value1 = '';

  agencyNames = [
    { label: 'AMS 360', value: 'AMS 360' },
    { label: 'Hawksoft', value: 'Hawksoft' },
    { label: 'Applied Epic', value: 'Applied Epic' },
    { label: 'Other', value: 'Other' }
  ]

  options = [
    /*
    { label: 'Corporation', value: 'Corporation' },
    { label: 'LLC', value: 'LLC' },
    { label: 'Partnership', value: 'Partnership' },
    { label: 'Individual', value: 'Individual' },
    { label: 'Other', value: 'Other' }
     */
  ];
  @wire(getObjectInfo, { objectApiName: AGENCY_OBJECT })
  objectInfo;

  @wire(getPicklistValues, {
    recordTypeId: '$objectInfo.data.defaultRecordTypeId',
    fieldApiName: AGENCY_INFO_FIELD
  })
  picklistHandler({ data, error }) {
    if (data) {
      this.options = data.values;
    } else if (error) {
      console.error(error);
    }
  }


  optionYN = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' }
  ]
  optionYNNA = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' },
    { label: 'N/A', value: 'N/A' }
  ]
  countries = [
    { label: 'United States', value: 'United States' },
    { label: 'Canada', value: 'Canada' }
  ]



  states = [
    { label: 'Florida', value: 'Florida' },
    { label: 'Georgia', value: 'Georgia' },
    { label: 'Alabama', value: 'Alabama' },
    { label: 'South Carolina', value: 'South Carolina' }
  ]

  primaryLocations = [
    { label: 'Retail Store Front', value: 'Retail Store Front' },
    { label: 'Office Building', value: 'Office Building' },
    { label: 'Home Office', value: 'Home Office' },
    { label: 'Other', value: 'Other' }
  ]



  months = [
    { label: 'January', value: 'January' },
    { label: 'February', value: 'February' },
    { label: 'March', value: 'March' },
    { label: 'April', value: 'April' },
    { label: 'May', value: 'May' },
    { label: 'June', value: 'June' },
    { label: 'July', value: 'July' },
    { label: 'August', value: 'August' },
    { label: 'September', value: 'September' },
    { label: 'October', value: 'October' },
    { label: 'November', value: 'November' },
    { label: 'December', value: 'December' },
  ];

  producer = {
    fName: '',
    lName: '',
    email: '',
    dob: '',
    agentType: '',
    licensedState: ''
  }
  handleProducerChange(event) {
    const { name, value } = event.target;

    this.producer = {
      ...this.producer,
      [name]: value
    };
  }
  newRecord = {
    firstName: '',
    lastName: '',
    email: '',
    month: '',
    agentType: '',
    states: ''
  };
  handleSaveProducerClick() {

    console.log('Producer save clicked');
    const inputs = this.template.querySelectorAll('.producerField');
    let isValid = this.validateForm(inputs);

    if (isValid) {

      this.newRecord = {   //  store in component scope
        id: this.producers.length + 1,
        firstName: this.producer.fName,
        lastName: this.producer.lName,
        email: this.producer.email,
        month: this.producer.dob,
        agentType: this.producer.agentType,
        states: this.producer.licensedState
      };

      console.log(JSON.stringify(this.newRecord, null, 2)); //  correct usage

      // push into list
      this.producers = [...this.producers, this.newRecord];

      // optional reset
      this.producer = {
        fName: '',
        lName: '',
        email: '',
        dob: '',
        agentType: '',
        licensedState: ''
      };

      this.closeProducerModal();
    }
  }
  @track producers = [
    // {
    //   id: 1,
    //   firstName: 'John',
    //   lastName: 'Doe',
    //   email: 'john.doe@agency.com',
    //   month: 'January',
    //   agentType: 'Principal',
    //   states: 'FL, GA'
    // },
    // {
    //   id: 2,
    //   firstName: 'Jane',
    //   lastName: 'Smith',
    //   email: 'jane.smith@agency.com',
    //   month: 'March',
    //   agentType: 'Producer',
    //   states: 'FL'
    // }
  ];
  // producer modal start
  isProducerModalOpen = false;

  openProducerModal() {
    this.isProducerModalOpen = true;
  }

  closeProducerModal() {
    this.isProducerModalOpen = false;
  }
  // producer modal end

  //staff modal start
  isStaffModalOpen = false;

  openStaffModal() {
    this.isStaffModalOpen = true;
  }

  closeStaffModal() {
    this.isStaffModalOpen = false;
  }
  //staff modal end

  @track producersStaff = [
    // {
    //   id: 1,
    //   firstName: 'Mike',
    //   lastName: 'Ross',
    //   email: 'mike@agency.com',
    //   month: 'August',
    //   agentType: 'Primary Contact'
    // },
    // {
    //   id: 2,
    //   firstName: 'Rachle',
    //   lastName: 'Jane',
    //   email: 'rachle@agency.com',
    //   month: 'June',
    //   agentType: 'CSR'
    // }
  ];

  staff = {
    fName: '',
    lName: '',
    email: '',
    dob: '',
    agentType: ''
  };

  handleStaffChange(event) {
    const { name, value } = event.target;

    this.staff = {
      ...this.staff,
      [name]: value
    };
  }
  handleSaveStaffClick() {
    console.log('Staff save clicked');
    const inputs = this.template.querySelectorAll('lightning-input, lightning-combobox');
    let isValid = this.validateForm(inputs);

    if (isValid) {
      const newStaff = {
        id: this.producersStaff.length + 1,
        firstName: this.staff.fName,
        lastName: this.staff.lName,
        email: this.staff.email,
        month: this.staff.dob,
        agentType: this.staff.agentType
      };

      this.producersStaff = [...this.producersStaff, newStaff];

      this.closeStaffModal();
    }
  }

  @track fields = [
    { name: 'HO3', value: 0 },
    { name: 'NewConstruction', value: 0 },
    { name: 'HO4', value: 0 },
    { name: 'HO6', value: 0 },
    { name: 'Vacant', value: 0 },
    { name: 'DP1', value: 0 },
    { name: 'DP3', value: 0 },
    { name: 'ShortTerm', value: 0 },
    { name: 'MH', value: 0 },
    { name: 'Umbrella', value: 0 },
    { name: 'HighValue', value: 0 },
    { name: 'Boat', value: 0 },
    { name: 'Golf', value: 0 },
    { name: 'Flood', value: 0 }
  ];

  @track companyRepresentedByAgency = [
    // {
    //   id: 1,
    //   residentalProperty: 'State Farm',
    //   lossRatio: '45',
    //   totalPremium: '500,000',
    //   state: 'FL'
    // },
    // {
    //   id: 2,
    //   residentalProperty: 'Progressive',
    //   lossRatio: '38',
    //   totalPremium: '320,000',
    //   state: 'GA'
    // }

  ];


  handleEdit(event) {
    const index = event.currentTarget.dataset.index;
    console.log('Edit:', this.producers[index]);
  }

  handleDelete(event) {
    const index = parseInt(event.currentTarget.dataset.index, 10);
    const action = event.currentTarget.dataset.action;

    if (action === "producerDelete") {
      this.producers = this.producers.filter((_, i) => i !== index);
    }
  }


  handleStaffDelete(event) {
    const index = parseInt(event.currentTarget.dataset.index, 10);
    const action = event.currentTarget.dataset.action;

    if (action === "staffDelete") {
      alert(action);
      this.producersStaff = this.producersStaff.filter((_, i) => i !== index);
    }
  }

  handleChange(event) {
    const field = event.target.name;
    const value = event.detail?.value ?? event.target.value;

    this.auditObj = {
      ...this.auditObj,
      [field]: value
    };

    if (field === 'haveMarketingPlan') {
      this.isExplain = value === 'Yes';
    }

    if (field === 'aiInsuranceGroup') {
      this.priorAmerican = value === 'Yes';
    }
  }

  
  validateForm(inputs) {
    // const inputs = this.template.querySelectorAll('lightning-input, lightning-combobox');
    console.log(inputs);

    inputs.forEach(input => {

      //  1. Required validation (FIRST)
      if (input.required && !input.value) {
        input.setCustomValidity(`Enter ${input.name} value here`);
        input.reportValidity();
        return false;
      }

      // 2. Federal ID validation
      if (input.name === 'federalId') {
        if (!/^[0-9]{9}$/.test(input.value)) {
          input.setCustomValidity('Enter exactly 9 digits');
          input.reportValidity();
          return false;
        }
      }

      // 3. Email validation
      if (input.type === 'email') {
        if (!emailRegex.test(input.value)) {
          input.setCustomValidity('Invalid email');
          input.reportValidity();
          return false;
        }
      }

      // 4. Phone validation
      if (input.type === 'tel') {
        if (!phoneRegex.test(input.value)) {
          input.setCustomValidity('Invalid phone');
          input.reportValidity();
          return false;
        }
      }

      // Clear error if everything is valid
      input.setCustomValidity('');
      input.reportValidity();
    })
  }

  // validateForm(inputs) {
  //   let isValid = true;

  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   const phoneRegex = /^[0-9]{10}$/;

  //   inputs.forEach(input => {
  //     if (input.required && !input.value) {
  //       input.setCustomValidity('Enter value here');
  //       isValid = false;
  //     }
  //     else if (input.name === 'federalId' && input.value) {
  //       if (!/^[0-9]{9}$/.test(input.value)) {
  //         input.setCustomValidity('Enter exactly 9 digits');
  //         isValid = false;
  //       } else {
  //         input.setCustomValidity('');
  //       }
  //     }
  //     else if (input.type === 'email' && input.value) {
  //       if (!emailRegex.test(input.value)) {
  //         input.setCustomValidity('Invalid email');
  //         isValid = false;
  //       } else {
  //         input.setCustomValidity('');
  //       }
  //     }
  //     else if (input.type === 'tel' && input.value) {
  //       if (!phoneRegex.test(input.value)) {
  //         input.setCustomValidity('Invalid phone');
  //         isValid = false;
  //       } else {
  //         input.setCustomValidity('');
  //       }
  //     }
  //     else {
  //       input.setCustomValidity('');
  //     }
  //     input.reportValidity();
  //   });

  //   return isValid;
  // }


  

  handleSubmit() {
    console.log('Submit clicked');
    const inputs = this.template.querySelectorAll('lightning-input, lightning-combobox');
    // alert(inputs);
    // console.log(inputs);
    var isValid = this.validateForm(inputs);

    if (isValid) {

      addAgencyInfo({
        name: this.auditObj.agencyName,
        dbaName: this.auditObj.dbaName,
        appointedWithAIInsuranceGroup: this.auditObj.aiInsuranceGroup,
        agency: this.auditObj.agencyType,
        explainMarkettingPlan: this.auditObj.explainMarketingPlan,
        federalId: this.auditObj.federalId
          ? parseInt(this.auditObj.federalId)
          : null,
        havingMarkettingPlan: this.auditObj.haveMarketingPlan,
        irsCorporateName: this.auditObj.irsCorporateName,
        priorAgentCode: this.auditObj.priorAmericanIntegrityAgentCode,
        yearOfEstablishment: this.auditObj.yearOfEstablished
          ? parseInt(this.auditObj.yearOfEstablished)
          : null
      })
        .then((res) => {
          console.log('SUCCESS:', res);
          const producerList = this.producers.map(item => ({
            First_Name__c: item.firstName,
            Last_Name__c: item.lastName,
            Producer_Email__c: item.email,
            Agent_Type__c: item.agentType,
            Agency_Info__c: res
          }));

          addProducer({ producerList: producerList })
            .then(result => {
              console.log('Producer Id:', result);
              this.showToast(
                "Producer Record Submitted",
                "Successful Producer Record Insertion",
                "success"
              );
            })
            .catch(error => {
              console.error(JSON.stringify(error, null, 2));
              this.showToast(
                "Producer Record submission failed",
                error.body?.message || "Error occurred",
                "error"
              );
            });


          const staffList = this.producersStaff.map(item => ({
            Staff_First_Name__c: item.firstName,
            Staff_Last_Name__c: item.lastName,
            Staff_Email__c: item.email,
            //Staff_Birthday_Month__c: new Date(item.month).toLocaleString('en-US', { month: 'long' }),
            Staff_Agent_Type__c: item.agentType,
            Staff_Birthday_Month__c: 'November',
            Agency_Info__c: res
          }));

          addStaff({ staffList })
            .then(result => {
              console.log('Staff Id:', result);
              this.showToast(
                "Record Submitted",
                "Successful Staff Record Insertion",
                "success"
              );
            })
            .catch(error => {
              console.error(JSON.stringify(error, null, 2));
              this.showToast(
                "Staff Record submission failed",
                error.body?.message || "Error occurred",
                "failure"
              );
            });

          const inputs = this.template.querySelectorAll(
            'lightning-input, lightning-combobox'
          );

          inputs.forEach(field => {
            field.value = null;
          });

          this.showToast(
            "Record Submitted",
            "Successful Record Insertion",
            "success"
          );
        })
        .catch(error => {
          console.log('ERROR:', error);
          this.resetForm();
          this.showToast(
            'Error',
            error.body?.message || 'Insert failed',
            'error'
          );
        });
    }
  }

  handleChoices(event) {
    const field = event.target.name;


    // UI Logic
    if (field == 'haveMarketingPlan') {
      const value = event.detail.value || event.target.value;

      // Update JSON object
      this.auditObj = {
        ...this.auditObj,
        [field]: value
      };
      this.isExplain = value === 'Yes';
    }
    else if (field == 'aiInsuranceGroup') {
      const value1 = event.detail.value || event.target.value;

      // Update JSON object
      this.auditObj = {
        ...this.auditObj,
        [field]: value1
      };
      this.priorAmerican = value1 === 'Yes';
    }
  }

  choices = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' },
    { label: 'N/A', value: 'N/A' }
  ]

  //showToast function
  showToast(title, message, variant) {
    const event = new ShowToastEvent({
      title: title,
      message: message,
      variant: variant
    });
    this.dispatchEvent(event);
  }

}