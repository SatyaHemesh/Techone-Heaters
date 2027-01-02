import test from 'node:test';
import assert from 'node:assert/strict';
import { deliverForm, submitReview } from '../lib/review-delivery.js';

const review = { name: 'Test', rating: 5, review: 'Example feedback' };

test('missing keys and spam never send feedback', async () => {
  let calls = 0;
  const record = () => { calls++; };
  assert.equal(await submitReview(review, '', record), 'preview');
  assert.equal(await submitReview({...review, website: 'spam'}, 'test', record), 'invalid');
  assert.equal(await deliverForm('', {}, record), 'denied');
  assert.equal(calls, 0);
});

test('only explicit acceptance counts as success', async () => {
  for (const [status, success, result] of [
    [200,true,'accepted'], [200,false,'rejected'], [403,false,'denied'],
    [429,false,'limited'], [500,false,'unavailable'],
  ]) {
    const request = async () => Response.json({success}, {status});
    assert.equal(await deliverForm('test', {}, request), result);
  }
  const offline = async () => { throw new Error('offline'); };
  assert.equal(await deliverForm('test', {}, offline), 'network');
});
