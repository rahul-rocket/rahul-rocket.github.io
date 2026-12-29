import { describe, expect, it } from 'vitest'
import { relayAccepted } from './relay'

describe('relayAccepted', () => {
	it('accepts an explicit success', () => {
		expect(relayAccepted(true, { success: true })).toBe(true)
	})

	it('rejects a 200 whose body says it was not delivered', () => {
		expect(
			relayAccepted(true, { success: false, reason: 'rate-limited' }),
		).toBe(false)
		expect(relayAccepted(true, {})).toBe(false)
	})

	it('rejects a non-2xx or an unreadable body', () => {
		expect(relayAccepted(false, { success: true })).toBe(false)
		expect(relayAccepted(true, null)).toBe(false)
		expect(relayAccepted(true, 'ok')).toBe(false)
	})
})
