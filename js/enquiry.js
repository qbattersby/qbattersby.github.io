(function () {
  'use strict';

  var isProduction = ['https://qbattersby.com', 'https://www.qbattersby.com'].indexOf(window.location.origin) !== -1;
  var allowedContexts = [
    'generic',
    'business-website',
    'agency-development',
    'wordpress-support',
    'figma-development',
    'kitchener-waterloo',
    'norfolk-county',
    'custom-software'
  ];
  var enquiryContext = 'generic';
  // The service a page or button is about. The visitor can still change it.
  var contextServices = {
    'business-website': 'A new website or redesign',
    'agency-development': 'Agency development',
    'wordpress-support': 'WordPress fixes or maintenance',
    'figma-development': 'Agency development',
    'custom-software': 'Custom software or a business tool'
  };

  function showPriceNote(form) {
    var select = form.querySelector('[name="project_type"]');
    var note = form.querySelector('[data-price-note]');
    if (select && note) note.hidden = select.value !== contextServices['business-website'];
  }

  function preselectService(context) {
    document.querySelectorAll('[data-enquiry-form]').forEach(function (form) {
      var select = form.querySelector('[name="project_type"]');
      if (!select || select.dataset.chosen) return;
      select.value = contextServices[context] || '';
      showPriceNote(form);
    });
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest && event.target.closest('[data-open="contactForm"], [data-enquiry-context]');
    if (!trigger) return;
    var context = trigger.getAttribute('data-enquiry-context');
    if (context === 'generic') {
      var currentForm = document.querySelectorAll('[data-enquiry-form]')[0];
      if (currentForm && currentForm.dataset.context) context = currentForm.dataset.context;
    }
    enquiryContext = allowedContexts.indexOf(context) !== -1 ? context : 'generic';
    preselectService(enquiryContext);
  }, true);

  function confirmLead(context) {
    var navigating = false;
    var fallback;
    var finish = function () {
      if (navigating) return;
      navigating = true;
      window.clearTimeout(fallback);
      if (window.QBVisit) window.QBVisit('/thank-you.html');
      else window.location.assign('/thank-you.html');
    };

    // Let an existing GTM tag finish, while still navigating if it is absent or blocked.
    fallback = window.setTimeout(finish, 1500);
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'generate_lead',
        contact_method: 'form',
        enquiry_context: context,
        eventCallback: finish,
        eventTimeout: 1500
      });
    } catch (error) {
      finish();
    }
  }

  async function sendEnquiry(payload) {
    var controller = window.AbortController ? new window.AbortController() : null;
    var timeout;
    try {
      var deadline = new Promise(function (resolve, reject) {
        timeout = window.setTimeout(function () {
          reject(new Error('Submission timed out'));
          if (controller) controller.abort();
        }, 15000);
      });
      // URLSearchParams uses the same encoding as the native form.
      var request = window.fetch('https://tools.battersby.ca/api/enquiry', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
        credentials: 'omit',
        referrerPolicy: 'strict-origin',
        redirect: 'error',
        signal: controller ? controller.signal : undefined
      }).then(async function (response) {
        var result = await response.json();
        if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
      });
      // Bound both the request and response body; a late result cannot confirm a lead.
      await Promise.race([request, deadline]);
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function bindForms() {
    enquiryContext = 'generic';
    document.querySelectorAll('[data-enquiry-form]').forEach(bindForm);
  }

  function bindForm(form) {
    if (form.dataset.enquiryBound) return;
    // Older production browsers retain the regular HTML submission as a fallback.
    if (isProduction && (!window.fetch || !window.FormData || !window.URLSearchParams)) return;
    form.dataset.enquiryBound = 'true';

    var status = form.querySelector('[data-enquiry-status]');
    var submit = form.querySelector('[type="submit"]');
    var originalLabel = submit ? submit.textContent : '';
    var pending = false;
    var confirmed = false;
    var service = form.querySelector('[name="project_type"]');

    // Forms that sit on the page carry their own context instead of taking it from a button.
    if (form.dataset.context && allowedContexts.indexOf(form.dataset.context) !== -1) {
      enquiryContext = form.dataset.context;
      preselectService(enquiryContext);
    }
    if (service) {
      service.addEventListener('change', function () {
        service.dataset.chosen = 'true';
        showPriceNote(form);
      });
    }

    function showStatus(message, state) {
      if (!status) return;
      status.textContent = message;
      status.dataset.state = state;
    }

    function setPending(value) {
      form.setAttribute('aria-busy', String(value));
      if (submit) {
        submit.disabled = value;
        submit.textContent = value ? 'Sending…' : originalLabel;
      }
    }

    // Required fields must contain more than spaces. Clear the message as
    // soon as someone edits the field so the next attempt can go through.
    function requireText(selector, message) {
      var field = form.querySelector(selector);
      if (!field) return;
      field.addEventListener('input', function () {
        field.setCustomValidity(field.value && !field.value.trim() ? message : '');
      });
    }
    requireText('[name="name"]', 'Enter your name.');
    requireText('[name="message"]', 'Tell me what you need.');

    // Counts people who start the form, so the ones who give up can be seen.
    var started = false;
    form.addEventListener('input', function () {
      if (started || !isProduction) return;
      started = true;
      try {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'contact_intent', contact_method: 'form_started', enquiry_context: enquiryContext });
      } catch (error) { /* Tracking is optional. */ }
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (pending || confirmed) return;
      var botcheck = form.querySelector('[name="botcheck"]');
      if (botcheck && botcheck.checked) return;
      if (!form.reportValidity()) return;

      // Local previews must never send an email or record a lead.
      if (!isProduction) {
        showStatus('This is the local preview. Your message has not been sent.', 'preview');
        return;
      }

      pending = true;
      setPending(true);
      showStatus('Sending your message…', 'pending');
      var submittedContext = enquiryContext;

      try {
        var fields = new window.FormData(form);
        var payload = new window.URLSearchParams();
        // Older cached markup may still include settings for the previous provider.
        ['name', 'email', 'message', 'project_type', 'budget_range', 'current_website'].forEach(function (key) {
          var value = fields.get(key);
          if (typeof value === 'string') payload.set(key, value.trim());
        });
        payload.set('enquiry_page', fields.get('enquiry_page') || 'https://qbattersby.com' + window.location.pathname);
        payload.set('enquiry_context', submittedContext);
        // A storage or tracking failure must never stop a message.
        try {
          if (window.QBVisitor) {
            var details = window.QBVisitor.details();
            Object.keys(details).forEach(function (key) {
              if (details[key] != null) payload.set(key, details[key]);
            });
          }
        } catch (error) { /* Submit without visit history. */ }
        await sendEnquiry(payload);
        confirmed = true;
      } catch (error) {
        showStatus('I couldn’t confirm delivery. Your message is still here. Please try again or email ', 'error');
        if (status) {
          var email = document.createElement('a');
          email.href = 'mailto:quinn@battersby.ca';
          email.textContent = 'quinn@battersby.ca';
          status.append(email, '.');
        }
      } finally {
        if (!confirmed) {
          pending = false;
          setPending(false);
        }
      }

      if (confirmed) {
        form.setAttribute('aria-busy', 'false');
        showStatus('Thanks. Your message has been sent.', 'success');
        if (submit) submit.textContent = 'Message sent';
        // No names, email addresses, notes or other form fields enter analytics, only a reference code.
        try {
          if (window.QBVisitor) window.QBVisitor.sent();
        } catch (error) { /* Still show the receipt. */ }
        confirmLead(submittedContext);
      }
    });
  }

  bindForms();
  // Pages are swapped without a reload, so each new form is set up as it arrives.
  document.addEventListener('page:enter', bindForms);
}());
