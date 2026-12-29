/**
 * Contact form mailer for https://rahul-rocket.github.io (both apps).
 *
 * GitHub Pages cannot run code, so the forms POST here: a Google Apps Script web
 * app that emails the message to its owner with the owner's own Google account.
 * There is no SMTP password anywhere. Setup and updating: ./README.md.
 *
 * THIS REPOSITORY IS THE SOURCE OF TRUTH, BUT NOTHING DEPLOYS IT. Editing this
 * file changes nothing until it is pasted into script.google.com and a new
 * version is deployed.
 *
 * The URL is public, so treat every request as hostile. The recipient is fixed
 * (this can never mail anyone else), the body is plain text, and DAILY_LIMIT
 * caps what a flood can do. Apps Script does not expose the sender's IP, so a
 * per-visitor limit is not possible here.
 */

const RECIPIENT = 'rahulrathore576@gmail.com'

/** Below the 100 recipients/day Google allows a free account, which is shared
 *  with every other script that account runs. */
const DAILY_LIMIT = 50

const MAX_LENGTH = { name: 100, email: 254, message: 5000 }

/** Opening the web app URL in a browser shows this: a quick "is it deployed?". */
function doGet() {
  return ContentService.createTextOutput('The contact form mailer is running.')
}

/**
 * Fields arrive form-encoded, never as JSON: a JSON content type makes the
 * browser send a CORS preflight, which Apps Script cannot answer.
 *
 * `?format=json` is how a script asks for JSON. Without it the caller is a plain
 * HTML form submission (JavaScript disabled), and a person reads the reply.
 */
function doPost(e) {
  const params = (e && e.parameter) || {}
  const result = handleSubmission(params)
  return params.format === 'json' ? jsonReply(result) : pageReply(result)
}

/** Run once from the editor to grant permission and confirm delivery. */
function sendTestEmail() {
  const result = handleSubmission({
    name: 'Contact form setup',
    email: RECIPIENT,
    message: 'If you can read this, the contact form mailer can send email.',
  })
  if (!result.success) throw new Error(result.message)
}

/** @returns {{success: boolean, message?: string, reason?: string, errors?: Object}} */
function handleSubmission(params) {
  // Honeypot: hidden from people, so only a bot fills it in. It is told the
  // message was sent, because saying otherwise teaches it to try again.
  if (params._honey) return { success: true }

  const fields = {
    // One line only: the name goes into the subject.
    name: String(params.name || '').replace(/\s+/g, ' ').trim(),
    email: String(params.email || '').trim(),
    message: String(params.message || '').trim(),
  }
  const errors = validate(fields)
  if (Object.keys(errors).length > 0) {
    return { success: false, reason: 'invalid', message: 'Please check the form.', errors: errors }
  }

  // Serialised, so simultaneous submissions cannot both read the same count.
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(10000)) {
    return { success: false, reason: 'busy', message: 'The mailer is busy. Please try again.' }
  }
  try {
    const properties = PropertiesService.getScriptProperties()
    const today = new Date().toISOString().slice(0, 10)
    const sentToday =
      properties.getProperty('day') === today ? Number(properties.getProperty('count')) : 0

    if (sentToday >= DAILY_LIMIT || MailApp.getRemainingDailyQuota() < 1) {
      return { success: false, reason: 'rate-limited', message: 'Daily message limit reached.' }
    }

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: fields.email,
      name: 'Portfolio contact form',
      subject: 'Portfolio message from ' + fields.name,
      body: fields.message + '\n\n--\n' + fields.name + '\n' + fields.email,
    })
    properties.setProperties({ day: today, count: String(sentToday + 1) })
    return { success: true }
  } catch (error) {
    // The error only, never the visitor's message. See Executions in the editor.
    console.error('Contact email failed: ' + error)
    return { success: false, reason: 'failed', message: 'The message could not be sent.' }
  } finally {
    lock.releaseLock()
  }
}

function validate(fields) {
  const errors = {}
  if (fields.name.length < 2) errors.name = 'Name must be at least 2 characters'
  // Excludes separators and brackets as well as spaces: this becomes the
  // Reply-To, where "a@x.com,b@y.com" would be two addresses.
  if (!/^[^\s@,;:<>"()[\]\\]+@[^\s@,;:<>"()[\]\\]+\.[^\s@,;:<>"()[\]\\]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address'
  }
  if (fields.message.length < 10) errors.message = 'Message must be at least 10 characters'

  Object.keys(MAX_LENGTH).forEach(function (field) {
    if (fields[field].length > MAX_LENGTH[field]) {
      errors[field] = 'Please keep this under ' + MAX_LENGTH[field] + ' characters'
    }
  })
  return errors
}

function jsonReply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  )
}

/** Fixed text only. Nothing the visitor typed is echoed into this HTML. */
function pageReply(result) {
  const text = result.success
    ? 'Thank you. Your message has been sent.'
    : 'Your message was not sent. Please go back and check the form, or write to ' + RECIPIENT + '.'
  return HtmlService.createHtmlOutput(
    '<p style="font:18px/1.5 system-ui,sans-serif;max-width:36em;margin:15vh auto;padding:0 1em">' +
      text +
      '<br><br><a target="_top" href="https://rahul-rocket.github.io/">Back to the site</a></p>'
  ).setTitle(result.success ? 'Message sent' : 'Message not sent')
}
