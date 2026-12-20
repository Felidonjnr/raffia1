/**
 * Creates the Raffia Enterprise Incubation & Training Programme application form.
 *
 * Run createRaffiaIncubatorApplicationForm() once from script.google.com
 * using the Google account that should own the form and response spreadsheet.
 *
 * The script creates one Google Form with three conditional funding pathways
 * and a linked response spreadsheet. It stores the created URLs in Script
 * Properties so an accidental second run does not create duplicate forms.
 */

function createRaffiaIncubatorApplicationForm() {
  const properties = PropertiesService.getScriptProperties();
  const existingFormUrl = properties.getProperty('RAFFIA_INCUBATOR_FORM_URL');

  if (existingFormUrl) {
    Logger.log('The form has already been created: ' + existingFormUrl);
    Logger.log('Edit URL: ' + properties.getProperty('RAFFIA_INCUBATOR_FORM_EDIT_URL'));
    Logger.log('Response spreadsheet: ' + properties.getProperty('RAFFIA_INCUBATOR_RESPONSE_SHEET_URL'));
    return;
  }

  const form = FormApp.create('Raffia Enterprise Incubation & Training Programme — Application Form');
  form.setDescription(
    'Thank you for your interest in the Raffia Enterprise Incubation & Training Programme.\n\n' +
    'The programme is intended for business owners, aspiring entrepreneurs, artisans, designers, innovators and service providers who want to develop products, services or business opportunities around raffia.\n\n' +
    'Applications are processed in the order received, subject to eligibility and available places. Submitting an application does not guarantee acceptance or funding.\n\n' +
    'The programme fee and the exact scope of full or partial funding are still being finalised. Confirmed information will be communicated before any payment is requested. Do not send money or payment details with this application.'
  );
  form.setConfirmationMessage(
    'Thank you — your application has been received. Applications are reviewed in the order they are received, subject to eligibility and available places. The programme team will contact you using the details supplied. Programme fees and the scope of any approved funding will be communicated before any payment is requested. Submitting this form does not automatically confirm a place or guarantee sponsorship.'
  );
  form.setProgressBar(true);
  form.setShuffleQuestions(false);

  // Create and connect the response spreadsheet.
  const spreadsheet = SpreadsheetApp.create('Raffia Incubator — Applications & Review');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());

  // SECTION 1 — Applicant details.
  form.addTextItem().setTitle('Full name').setRequired(true);
  form.addTextItem().setTitle('Email address').setRequired(true);
  form.addTextItem().setTitle('Phone / WhatsApp number').setRequired(true);
  form.addTextItem().setTitle('City or town of residence').setRequired(true);
  form.addTextItem().setTitle('State / region').setRequired(true);
  form.addTextItem().setTitle('Country').setRequired(true);

  // SECTION 2 — Business, idea or project.
  const applicantType = form.addMultipleChoiceItem()
    .setTitle('Which best describes you?')
    .setRequired(true);
  applicantType.setChoiceValues([
    'Existing business owner',
    'Aspiring entrepreneur / individual with an idea',
    'Artisan or craft practitioner',
    'Designer or creative professional',
    'Startup / innovation team',
    'Service provider',
    'Other'
  ]);

  form.addTextItem()
    .setTitle('Business, organisation or project name')
    .setHelpText('Optional if you are applying with an idea and do not yet have a business name.')
    .setRequired(false);

  const stage = form.addMultipleChoiceItem()
    .setTitle('What stage is your idea or business currently at?')
    .setRequired(true);
  stage.setChoiceValues([
    'Idea stage — I have an idea but have not started developing it.',
    'Prototype stage — I am testing or making an early version.',
    'Early business — I have started offering or selling something.',
    'Existing business — I want to add or grow a raffia-based product or service.'
  ]);

  form.addParagraphTextItem()
    .setTitle('What product, service or business idea do you want to develop using raffia?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('What need, problem or opportunity do you want this idea to address?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Who do you believe would use or buy what you want to develop?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('What relevant skills, experience, resources or existing work do you bring?')
    .setRequired(false);
  form.addParagraphTextItem()
    .setTitle('What do you hope to achieve by participating in this programme?')
    .setRequired(true);

  // The branching question sends applicants to one of the three funding sections.
  const pathway = form.addMultipleChoiceItem()
    .setTitle('Which participation pathway are you applying for?')
    .setHelpText('Choose one pathway. Your answers in the next section will depend on this choice.')
    .setRequired(true);

  // SECTION 3A — Fully funded.
  const fullFundingSection = form.addPageBreakItem()
    .setTitle('Pathway 1 — Fully Funded')
    .setHelpText('For applicants requesting full financial support to participate.');
  form.addParagraphTextItem()
    .setTitle('Why are you requesting full funding to participate?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('How would access to this programme help you develop your idea or business?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Is there any additional context you would like the selection team to consider?')
    .setRequired(false);

  // This page break marks the end of the fully funded section and routes to the final section.
  const fullFundingEnd = form.addPageBreakItem().setTitle('Continue to final declaration');

  // SECTION 3B — Partially funded.
  const partialFundingSection = form.addPageBreakItem()
    .setTitle('Pathway 2 — Partially Funded')
    .setHelpText('For applicants who can contribute towards the cost but need additional support.');
  const contribution = form.addMultipleChoiceItem()
    .setTitle('What portion of the eventual programme fee do you believe you could contribute?')
    .setRequired(true);
  contribution.setChoiceValues([
    'Up to 25%',
    '26–50%',
    '51–75%',
    '76–99%',
    'I am not sure yet'
  ]);
  form.addParagraphTextItem()
    .setTitle('Why would partial support make participation possible for you?')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Is there any additional context you would like the selection team to consider?')
    .setRequired(false);
  const partialFundingEnd = form.addPageBreakItem().setTitle('Continue to final declaration');

  // SECTION 3C — Self-funded.
  const selfFundedSection = form.addPageBreakItem()
    .setTitle('Pathway 3 — Self-Funded')
    .setHelpText('For applicants planning to cover their own participation cost.');
  const readyToPay = form.addMultipleChoiceItem()
    .setTitle('If your application is accepted, are you prepared to cover the confirmed programme fee once it is communicated?')
    .setRequired(true);
  readyToPay.setChoiceValues([
    'Yes',
    'I would like to review the confirmed fee before making a final commitment'
  ]);
  const applicantMode = form.addMultipleChoiceItem()
    .setTitle('Will you be applying as an individual or through a business / organisation?')
    .setRequired(true);
  applicantMode.setChoiceValues(['Individual', 'Business / organisation']);
  const selfFundedEnd = form.addPageBreakItem().setTitle('Continue to final declaration');

  // SECTION 4 — Final declaration.
  const finalSection = form.addPageBreakItem()
    .setTitle('Final declaration and consent')
    .setHelpText('Review your answers before submitting your application.');

  fullFundingEnd.setGoToPage(finalSection);
  partialFundingEnd.setGoToPage(finalSection);
  selfFundedEnd.setGoToPage(finalSection);

  pathway.setChoices([
    pathway.createChoice('Fully Funded — I am requesting full financial support to participate.', fullFundingSection),
    pathway.createChoice('Partially Funded — I can contribute towards the cost but need additional support.', partialFundingSection),
    pathway.createChoice('Self-Funded — I plan to cover the confirmed programme fee myself or through my business.', selfFundedSection)
  ]);

  const declaration = form.addCheckboxItem()
    .setTitle('Applicant declaration')
    .setRequired(true);
  declaration.setChoiceValues([
    'I confirm that the information provided is accurate to the best of my knowledge.'
  ]);

  const consent = form.addCheckboxItem()
    .setTitle('Application and contact consent')
    .setHelpText('Your details will be used by the programme team to assess and administer this application.')
    .setRequired(true);
  consent.setChoiceValues([
    'I agree that the Raffia Legacy programme team may contact me about this application and use the information provided to assess and administer my application.'
  ]);

  const referral = form.addMultipleChoiceItem()
    .setTitle('How did you hear about the programme?')
    .setRequired(false);
  referral.setChoiceValues([
    'Raffia Legacy website',
    'Instagram / Facebook / social media',
    'Referral',
    'Event or community contact',
    'Other'
  ]);

  // Internal tracking tab. Keep the original Google Forms response timestamp unchanged.
  const reviewSheet = spreadsheet.insertSheet('Internal Review');
  reviewSheet.appendRow([
    'Form response timestamp',
    'Applicant name',
    'Eligibility status',
    'Application status',
    'Funding decision',
    'Date contacted',
    'Follow-up notes',
    'Final confirmation date'
  ]);
  reviewSheet.setFrozenRows(1);
  reviewSheet.getRange(1, 1, 1, 8).setFontWeight('bold');
  reviewSheet.setColumnWidths(1, 8, 180);

  properties.setProperty('RAFFIA_INCUBATOR_FORM_ID', form.getId());
  properties.setProperty('RAFFIA_INCUBATOR_FORM_URL', form.getPublishedUrl());
  properties.setProperty('RAFFIA_INCUBATOR_FORM_EDIT_URL', form.getEditUrl());
  properties.setProperty('RAFFIA_INCUBATOR_RESPONSE_SHEET_URL', spreadsheet.getUrl());

  Logger.log('RESPONDER FORM URL: ' + form.getPublishedUrl());
  Logger.log('FORM EDIT URL: ' + form.getEditUrl());
  Logger.log('RESPONSE SPREADSHEET: ' + spreadsheet.getUrl());
}

