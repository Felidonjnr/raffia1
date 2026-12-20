# Raffia Enterprise Incubation & Training Programme — Google Form Blueprint

This is the proposed structure for one Google Form with conditional sections. Use the same form for all three participation pathways so every applicant is captured in one response sheet.

## Form title

**Raffia Enterprise Incubation & Training Programme — Application Form**

## Form description

Thank you for your interest in the Raffia Enterprise Incubation & Training Programme.

The programme is intended for business owners, aspiring entrepreneurs, artisans, designers, innovators and service providers who want to develop products, services or business opportunities around raffia.

Complete this form carefully. Applications are processed in the order received, subject to eligibility and available places. Submitting an application does not guarantee acceptance or funding.

The programme fee and the exact scope of full or partial funding are still being finalised. Confirmed information will be communicated before any payment is requested. Do not send money or payment details with this application.

## Recommended Google Forms configuration

- Use a **single form** with sections and branching.
- Turn on the response timestamp (Google Forms records this automatically).
- Collect email addresses using the responder-input option, if available.
- Do not restrict responses to one organisation or require a school/work account unless the organisers specifically want that restriction.
- Do not request bank details, passwords, identity numbers or payment.
- Do not use file-upload questions at this stage; they can require applicants to sign in to Google.
- Link responses to a Google Sheet so the team can review them in submission order.
- Make the key applicant, idea and pathway questions required.
- Add a short privacy statement explaining that applicant information will be used to assess and administer this programme.

## Section 1 — Applicant details

1. **Full name** — Short answer — Required.
2. **Email address** — Short answer with email validation — Required.
3. **Phone / WhatsApp number** — Short answer — Required.
4. **City or town of residence** — Short answer — Required.
5. **State / region** — Short answer or dropdown — Required.
6. **Country** — Short answer — Required.

## Section 2 — Business, idea or project

7. **Which best describes you?** — Multiple choice — Required:
   - Existing business owner
   - Aspiring entrepreneur / individual with an idea
   - Artisan or craft practitioner
   - Designer or creative professional
   - Startup / innovation team
   - Service provider
   - Other

8. **Business, organisation or project name** — Short answer — Optional if the applicant is at idea stage.
9. **What stage is your idea or business currently at?** — Multiple choice — Required:
   - Idea stage — I have an idea but have not started developing it.
   - Prototype stage — I am testing or making an early version.
   - Early business — I have started offering or selling something.
   - Existing business — I want to add or grow a raffia-based product or service.

10. **What product, service or business idea do you want to develop using raffia?** — Paragraph — Required.
11. **What need, problem or opportunity do you want this idea to address?** — Paragraph — Required.
12. **Who do you believe would use or buy what you want to develop?** — Paragraph — Required.
13. **What relevant skills, experience, resources or existing work do you bring?** — Paragraph — Optional.
14. **What do you hope to achieve by participating in this programme?** — Paragraph — Required.

## Section 3 — Participation pathway (branching question)

15. **Which participation pathway are you applying for?** — Multiple choice — Required.

- Fully Funded — I am requesting full financial support to participate.
- Partially Funded — I can contribute towards the cost but need additional support.
- Self-Funded — I plan to cover the confirmed programme fee myself or through my business.

Enable **Go to section based on answer**:
- Fully Funded → Section 4A — Full funding request.
- Partially Funded → Section 4B — Partial funding request.
- Self-Funded → Section 4C — Self-funded participation.

## Section 4A — Full funding request

16. **Why are you requesting full funding to participate?** — Paragraph — Required.
17. **How would access to this programme help you develop your idea or business?** — Paragraph — Required.
18. **Is there any additional context you would like the selection team to consider?** — Paragraph — Optional.

At the end of this section, continue to Section 5 — Final declaration.

## Section 4B — Partial funding request

16. **What portion of the eventual programme fee do you believe you could contribute?** — Multiple choice — Required:
   - Up to 25%
   - 26–50%
   - 51–75%
   - 76–99%
   - I am not sure yet

17. **Why would partial support make participation possible for you?** — Paragraph — Required.
18. **Is there any additional context you would like the selection team to consider?** — Paragraph — Optional.

At the end of this section, continue to Section 5 — Final declaration.

## Section 4C — Self-funded participation

16. **If your application is accepted, are you prepared to cover the confirmed programme fee once it is communicated?** — Multiple choice — Required:
   - Yes
   - I would like to review the confirmed fee before making a final commitment

17. **Will you be applying as an individual or through a business / organisation?** — Multiple choice — Required:
   - Individual
   - Business / organisation

At the end of this section, continue to Section 5 — Final declaration.

## Section 5 — Final declaration and consent

19. **Applicant declaration** — Checkbox — Required:
   - I confirm that the information provided is accurate to the best of my knowledge.

20. **Application and contact consent** — Checkbox — Required:
   - I agree that the Raffia Legacy programme team may contact me about this application and use the information provided to assess and administer my application.

21. **How did you hear about the programme?** — Multiple choice — Optional:
   - Raffia Legacy website
   - Instagram / Facebook / social media
   - Referral
   - Event or community contact
   - Other

## Confirmation message

**Thank you — your application has been received.**

Applications are reviewed in the order they are received, subject to eligibility and available places. The programme team will contact you using the details supplied. Programme fees and the scope of any approved funding will be communicated before any payment is requested.

Submitting this form does not automatically confirm a place or guarantee sponsorship.

## Response Sheet review columns

In the linked Google Sheet, add internal review columns (not visible to applicants):
- Application status: New / Eligibility check / Contacted / Offered place / Waitlist / Not eligible
- Eligibility outcome
- Date contacted
- Follow-up notes
- Funding decision: Pending / Full support / Partial support / Self-funded
- Final confirmation date

Keep the original Google Forms timestamp intact. Process each application in timestamp order. Apply the published eligibility criteria consistently and record any reason for moving an application out of sequence.

## Before publishing

The organisers must still confirm:
1. The programme fee and whether there are different fee categories.
2. What full and partial support actually cover.
3. Eligibility requirements and any age or geographic restrictions.
4. Programme schedule, location and delivery format.
5. The privacy notice / data-retention approach and a team contact for applicant questions.

Do not publish wording that promises a funded place. State that applications are processed in order received and that both places and funding remain subject to eligibility and availability.


## Generate the Google Form automatically

The repository includes `scripts/create-raffia-incubator-google-form.gs`.

1. Open [Google Apps Script](https://script.google.com/) while signed in to the Google account that should own the form.
2. Create a new project, replace the starter code with the contents of that script, and run `createRaffiaIncubatorApplicationForm`.
3. Approve Google's requested permissions. The script creates the form and a linked response spreadsheet with an internal review tab.
4. Open the execution log and copy the **RESPONDER FORM URL**. Keep the **FORM EDIT URL** private for the organisers.
5. Add the responder URL to Vercel as the environment variable `VITE_RAFFIA_INCUBATOR_GOOGLE_FORM_URL`, then redeploy the site.

The script stores the created form and spreadsheet URLs in Script Properties. Running it again after a successful first run logs the existing URLs instead of creating duplicate forms.

The Google Form and spreadsheet are created in the Google account that runs the script. The script has not been executed from this repository, so no live form URL exists until an authorised owner runs it.
