/*
 * Runs Code.gs exactly as it is pasted into Apps Script, against stubs of the
 * Google services it calls. Usage: pnpm contact-mailer:test
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'

const source = readFileSync(new URL('./Code.gs', import.meta.url), 'utf8')
const VALID = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Hello, a real message.' }

function load({ quota = 100, stored = {}, locked = false, sendError } = {}) {
  const sent = []
  const state = { released: 0 }
  const output = (content) => ({
    content,
    setMimeType() { return this },
    setTitle(title) { this.title = title; return this },
  })
  const context = vm.createContext({
    console: { error() {} },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: output },
    HtmlService: { createHtmlOutput: output },
    LockService: {
      getScriptLock: () => ({ tryLock: () => !locked, releaseLock: () => { state.released++ } }),
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) => stored[key] ?? null,
        setProperties: (values) => Object.assign(stored, values),
      }),
    },
    MailApp: {
      getRemainingDailyQuota: () => quota,
      sendEmail(mail) {
        if (sendError) throw sendError
        sent.push(mail)
      },
    },
  })
  vm.runInContext(source, context)
  const post = (params) =>
    JSON.parse(context.doPost({ parameter: { format: 'json', ...params } }).content)
  return { context, post, sent, stored, state }
}

const today = () => new Date().toISOString().slice(0, 10)

test('emails a valid message to the owner, with replies going to the visitor', () => {
  const { post, sent, stored, state } = load()
  assert.deepEqual(post(VALID), { success: true })
  assert.equal(sent.length, 1)
  assert.equal(sent[0].to, 'rahulrathore576@gmail.com')
  assert.equal(sent[0].replyTo, VALID.email)
  assert.match(sent[0].body, /Hello, a real message\./)
  assert.equal(sent[0].htmlBody, undefined)
  assert.equal(stored.count, '1')
  assert.equal(state.released, 1)
})

test('a request cannot choose the recipient', () => {
  const { post, sent } = load()
  post({ ...VALID, to: 'victim@example.com', cc: 'victim@example.com', bcc: 'v@example.com' })
  assert.equal(sent[0].to, 'rahulrathore576@gmail.com')
  assert.equal(sent[0].cc, undefined)
  assert.equal(sent[0].bcc, undefined)
})

test('line breaks in the name cannot reach the subject', () => {
  const { post, sent } = load()
  post({ ...VALID, name: 'Ada\r\nBcc: victim@example.com' })
  assert.doesNotMatch(sent[0].subject, /[\r\n]/)
})

test('reports each invalid field and sends nothing', () => {
  const { post, sent } = load()
  const reply = post({ name: 'A', email: 'nope', message: 'short' })
  assert.equal(reply.success, false)
  assert.deepEqual(Object.keys(reply.errors).sort(), ['email', 'message', 'name'])
  assert.equal(post({ ...VALID, email: 'a@example.com,b@example.com' }).success, false)
  assert.equal(post({ ...VALID, message: 'x'.repeat(5001) }).success, false)
  assert.equal(post({}).success, false)
  assert.equal(sent.length, 0)
})

test('a filled honeypot looks successful but sends nothing', () => {
  const { post, sent } = load()
  assert.equal(post({ ...VALID, _honey: 'x' }).success, true)
  assert.equal(sent.length, 0)
})

test('stops at the daily limit, and starts again the next day', () => {
  const capped = load({ stored: { day: today(), count: '50' } })
  assert.equal(capped.post(VALID).reason, 'rate-limited')
  assert.equal(capped.sent.length, 0)

  const nextDay = load({ stored: { day: '2000-01-01', count: '50' } })
  assert.equal(nextDay.post(VALID).success, true)
  assert.equal(nextDay.stored.count, '1')

  assert.equal(load({ quota: 0 }).post(VALID).reason, 'rate-limited')
})

test('never claims success when nothing was sent', () => {
  const failing = load({ sendError: new Error('Service unavailable') })
  assert.equal(failing.post(VALID).success, false)
  assert.equal(failing.stored.count, undefined)
  assert.equal(failing.state.released, 1)
  assert.equal(load({ locked: true }).post(VALID).success, false)
})

test('answers a no-JavaScript submission with a page that echoes no input', () => {
  const { context } = load()
  const page = context.doPost({ parameter: { ...VALID, name: '<script>alert(1)</script>' } })
  assert.equal(page.title, 'Message sent')
  assert.doesNotMatch(page.content, /<script|alert/)
})

test('sendTestEmail surfaces a failure instead of finishing quietly', () => {
  const { context, sent } = load()
  context.sendTestEmail()
  assert.equal(sent.length, 1)
  assert.throws(() => load({ quota: 0 }).context.sendTestEmail(), /limit/)
})
