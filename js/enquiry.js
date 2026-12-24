(function () {
  'use strict';

  var productionHosts = ['qbattersby.com', 'www.qbattersby.com'];
  var isProduction = productionHosts.indexOf(window.location.hostname.toLowerCase()) !== -1;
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
      var request = window.fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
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
    if (isProduction && (!window.fetch || !window.FormData)) return;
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

    // Counts people who start the form, so the ones who give up can be seen.
    var started = false;
    form.addEventListener('input', function () {
      if (started || !isProduction) return;
      started = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'contact_intent', contact_method: 'form_started', enquiry_context: enquiryContext });
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (pending || confirmed) return;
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
        var payload = Object.fromEntries(new window.FormData(form));
        // Web3Forms redirects belong to the non-JavaScript fallback only.
        delete payload.redirect;
        payload.enquiry_page = window.location.pathname;
        payload.enquiry_context = submittedContext;
        // How this visitor found the site and what they looked at (js/visitor.js).
        if (window.QBVisitor) Object.assign(payload, window.QBVisitor.details());
        payload.subject = 'New enquiry from ' + payload.name + (payload.project_type ? ': ' + payload.project_type : '');
        await sendEnquiry(payload);
        confirmed = true;
      } catch (error) {
        showStatus('I couldn’t confirm that your message was sent. Your details are still here. Please try again, or email quinn@battersby.ca.', 'error');
      } finally {
        if (!confirmed) {
          pending = false;
          setPending(false);
        }
      }

      if (confirmed) {
        showStatus('Thanks. Your message has been sent.', 'success');
        if (submit) submit.textContent = 'Message sent';
        // No names, email addresses, notes or other form fields enter analytics, only a reference code.
        if (window.QBVisitor) window.QBVisitor.sent();
        confirmLead(submittedContext);
      }
    });
  }

  bindForms();
  // Pages are swapped without a reload, so each new form is set up as it arrives.
  document.addEventListener('page:enter', bindForms);
}());
