# PersonalWebsite

**Target audience:** wide; general visitors and potential employers;

**User goals:** familiarize themselves with the website owner's personal and professional background, review their achievements, access relevant external resources and establish contact.

**Project scope:** A small, lightweight personal website to be hosted on InfinityFree with modular content sections, interactive navigation, external resource and contact links, and restricted information accessible through authentication with predefined credentials; no public registration or administrative content management interface.



**FR-01 (Authentication):** The system shall allow users to log in using predefined credentials without providing public account registration functionality.

**FR-02 (Auth error handling):** The system shall reject invalid login credentials and inform the user of an unsuccessful authentication attempt.

**FR-03 (Restricted information access):** The system shall only grant access to designated restricted information to authenticated users.

**FR-04 (Logout):** The system shall allow authenticated users to terminate their session, thereby revoking their access to restricted information.

**FR-05 (External resource access):** The system shall allow users to directly access the website owner's GitHub profile and resume through dedicated links.

**FR-06 (Prefilled email):** The system shall allow visitors to initiate email composition through Gmail or Outlook with the website owner's email address prefilled.

**FR-07 (Section navigation):** The system shall allow users to switch between content sections through a navigation menu without reloading the webpage.

**FR-08 (Persistent summary):** The system shall retain a brief personal summary and contact links across all primary content sections, regardless of the currently selected section.

**FR-09 (Language selection):** The system shall allow users to switch between supported languages, updating the displayed content accordingly.

**FR-10 (Language detection):** The system shall automatically set the website's language to the user's preferred browser language if it is among the supported languages, or to English otherwise.



**NFR-01 (Responsiveness):** The website shall adapt its layout to desktop and mobile displays, retaining its functionality and readability without unintended horizontal scrolling.

**NFR-02 (Compatibility):** The website shall retain its core functionality and intended layout in the latest stable versions of Google Chrome, Microsoft Edge, Opera, Mozilla Firefox and Safari available at the time of project testing.

**NFR-03 (Accessibility):** All navigation, authentication, and contact controls shall be accessible using both mouse (touchpad) and keyboard. Keyboard navigation shall follow a logical order and provide visible focus indicators.

**NFR-04 (Security):** Authentication credentials shall not be exposed to the client. Passwords shall be stored as secure hashes, authentication shall be conducted over HTTPS, and restricted information shall be protected through server-side session-based authorization.

**NFR-05 (Maintainability):** The website's content sections shall be implemented as separate components that can be modified independently.

**NFR-06 (Consistency):** The source code shall follow consistent naming conventions and a logical file structure with component and function names reflecting their purpose and contributing to clarity and intuitive understanding of their functions by an outside observer.

**NFR-07 (Performance):** The website's initial public page shall load within three seconds under defined normal network conditions.

**NFR-08 (Usability):** The website shall provide a minimalistic interface with clearly identifiable navigation, readable content and unobtrusive animations.

**NFR-09 (Resource efficiency):** The website shall avoid unnecessary dependencies, oversized media assets and redundant network requests.



**US-01 (Introduction):** As a visitor, I want to see a brief summary of the website owner's occupation and main achievements so that I can quickly familiarize myself with their professional profile.

**US-02 (Content selection):** As a visitor, I want to be able to choose between the website owner's biography, interests, professional and other achievements so that I can easily find information relevant to me.

**US-03 (Professional review):** As a potential employer, I want to be able to access the website owner's GitHub and resume in one click so that I can assess their qualification and experience summarized in one place.

**US-04 (Contacting):** As an individual interested in contacting the website owner, I want to be able to initiate email composition through GMail our Outlook in one click so that I can contact them without manually entering their contact information..

**US-05 (View pleasantness):** As a visitor, I want the CSS to be minimalistic and mildly expressive, with smooth content shifting animations and minimum distractions so that nothing averts my attention from the website's core contents.

**US-06 (Restricted information protection):** As the website owner, I want the information I set as restricted to only be accessible to authorized owners, so that I can control its disclosure.

**US-07 (Content maintenance):** As the website owner, I want to be able to modify individual content sections independently so that I can keep the website up to date without rewriting unrelated parts of the application.
